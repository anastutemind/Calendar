/**
 * A baseline JPEG encoder for four inks, which no browser has. It takes the picture a band at a
 * time, so a wall calendar never has to be in memory as a whole.
 */
const ZIGZAG = [0, 1, 8, 16, 9, 2, 3, 10, 17, 24, 32, 25, 18, 11, 4, 5, 12, 19, 26, 33, 40, 48, 41, 34, 27, 20, 13, 6, 7, 14, 21, 28, 35, 42, 49, 56, 57, 50, 43, 36, 29, 22, 15, 23, 30, 37, 44, 51, 58, 59, 52, 45, 38, 31, 39, 46, 53, 60, 61, 54, 47, 55, 62, 63];
const LUMA = [16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55, 14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62, 18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92, 49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99];
const DC_COUNT = [0, 1, 5, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0], DC_VALUE = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const AC_COUNT = [0, 2, 1, 3, 3, 2, 4, 3, 5, 5, 4, 4, 0, 0, 1, 125];
const AC_VALUE = [
  1, 2, 3, 0, 4, 17, 5, 18, 33, 49, 65, 6, 19, 81, 97, 7, 34, 113, 20, 50, 129, 145, 161, 8, 35, 66, 177, 193, 21, 82, 209, 240, 36, 51, 98, 114, 130, 9, 10, 22, 23, 24, 25, 26, 37, 38, 39, 40, 41, 42, 52, 53, 54, 55, 56, 57, 58, 67, 68, 69, 70, 71, 72, 73, 74, 83, 84, 85, 86, 87, 88, 89, 90, 99, 100, 101, 102, 103, 104, 105, 106, 115, 116, 117, 118, 119, 120, 121, 122, 131, 132, 133, 134, 135, 136, 137, 138, 146, 147, 148, 149, 150, 151, 152, 153, 154, 162, 163, 164, 165, 166, 167, 168, 169, 170, 178, 179, 180, 181, 182, 183, 184, 185, 186, 194, 195, 196, 197, 198, 199, 200, 201, 202, 210, 211, 212, 213, 214, 215, 216, 217, 218, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250,
];
function codes(count: number[], value: number[]): { code: Uint16Array; size: Uint8Array } {
  const code = new Uint16Array(256), size = new Uint8Array(256);
  let c = 0, k = 0;
  for (let l = 1; l <= 16; l++) { for (let i = 0; i < count[l - 1]; i++) { code[value[k]] = c++; size[value[k++]] = l; } c <<= 1; }
  return { code, size };
}
const DC = codes(DC_COUNT, DC_VALUE), AC = codes(AC_COUNT, AC_VALUE);
const SCALE = [1, 1.387039845, 1.306562965, 1.175875602, 1, 0.785694958, 0.541196100, 0.275899379];

export class CmykJpeg {
  private parts: Uint8Array[] = [];
  private out = new Uint8Array(1 << 20);
  private at = 0;
  private bits = 0;
  private held = 0;
  private last = [0, 0, 0, 0];
  private divide = new Float32Array(64);
  private block = new Float32Array(64);
  private coded = new Int32Array(64);
  private width: number;

  constructor(width: number, height: number, quality: number) {
    this.width = width;
    const s = quality < 50 ? 5000 / quality : 200 - quality * 2, table = LUMA.map((v) => Math.min(255, Math.max(1, Math.floor((v * s + 50) / 100))));
    for (let i = 0; i < 64; i++) this.divide[i] = 1 / (table[i] * SCALE[i >> 3] * SCALE[i & 7] * 8);
    const huff = (kind: number, count: number[], value: number[]) => [0xff, 0xc4, 0, 19 + value.length, kind, ...count, ...value];
    const head = [0xff, 0xd8, 0xff, 0xee, 0, 14, 65, 100, 111, 98, 101, 0, 100, 0, 0, 0, 0, 0,
      0xff, 0xdb, 0, 67, 0, ...ZIGZAG.map((z) => table[z]),
      0xff, 0xc0, 0, 20, 8, height >> 8, height & 255, width >> 8, width & 255, 4, 1, 0x11, 0, 2, 0x11, 0, 3, 0x11, 0, 4, 0x11, 0,
      ...huff(0, DC_COUNT, DC_VALUE), ...huff(0x10, AC_COUNT, AC_VALUE), 0xff, 0xda, 0, 14, 4, 1, 0, 2, 0, 3, 0, 4, 0, 0, 63, 0];
    head.forEach((b) => { this.out[this.at++] = b; });
  }

  /** `rows` lines of interleaved C, M, Y, K. Every band but the last must be a multiple of eight lines. */
  band(ink: Uint8Array, rows: number): void {
    const { width, block } = this, line = width * 4;
    for (let y = 0; y < rows; y += 8) {
      for (let x = 0; x < width; x += 8) {
        for (let c = 0; c < 4; c++) {
          for (let v = 0, i = 0; v < 8; v++) {
            const row = Math.min(y + v, rows - 1) * line + c;
            for (let u = 0; u < 8; u++, i++) block[i] = ink[row + Math.min(x + u, width - 1) * 4] - 128;
          }
          this.encode(c);
        }
      }
      if (this.at > this.out.length - 200_000) this.flush();
    }
  }

  finish(): Uint8Array[] {
    if (this.held) this.put(0x7f, 7);
    this.out[this.at++] = 0xff; this.out[this.at++] = 0xd9;
    this.flush();
    return this.parts;
  }

  private flush(): void {
    this.parts.push(this.out.slice(0, this.at)); this.at = 0;
    if (this.out.length < this.width * 40 + 400_000) this.out = new Uint8Array(this.width * 40 + 400_000);
  }

  private put(code: number, size: number): void {
    let { bits, held } = this;
    bits = (bits << size) | (code & ((1 << size) - 1)); held += size;
    while (held >= 8) {
      const b = (bits >> (held - 8)) & 255;
      this.out[this.at++] = b;
      if (b === 255) this.out[this.at++] = 0;
      held -= 8;
    }
    this.bits = bits & ((1 << held) - 1); this.held = held;
  }

  private encode(component: number): void {
    const { block, coded, divide } = this;
    for (let i = 0; i < 64; i += 8) dct(block, i, 1);
    for (let i = 0; i < 8; i++) dct(block, i, 8);
    for (let i = 0; i < 64; i++) { const z = ZIGZAG[i]; coded[i] = Math.round(block[z] * divide[z]); }
    const step = coded[0] - this.last[component];
    this.last[component] = coded[0];
    const n = 32 - Math.clz32(Math.abs(step));
    this.put(DC.code[n], DC.size[n]);
    if (n) this.put(step < 0 ? step - 1 : step, n);
    let end = 63;
    while (end > 0 && coded[end] === 0) end--;
    let run = 0;
    for (let i = 1; i <= end; i++) {
      const v = coded[i];
      if (v === 0) { run++; continue; }
      while (run > 15) { this.put(AC.code[240], AC.size[240]); run -= 16; }
      const m = 32 - Math.clz32(Math.abs(v)), k = (run << 4) | m;
      this.put(AC.code[k], AC.size[k]); this.put(v < 0 ? v - 1 : v, m);
      run = 0;
    }
    if (end < 63) this.put(AC.code[0], AC.size[0]);
  }
}

/** The fast cosine transform of Arai, Agui and Nakajima, on eight values `s` apart. */
function dct(d: Float32Array, o: number, s: number): void {
  const a = o + s, b = a + s, c = b + s, e = c + s, f = e + s, g = f + s, h = g + s;
  const t0 = d[o] + d[h], t7 = d[o] - d[h], t1 = d[a] + d[g], t6 = d[a] - d[g], t2 = d[b] + d[f], t5 = d[b] - d[f], t3 = d[c] + d[e], t4 = d[c] - d[e];
  const p0 = t0 + t3, p3 = t0 - t3, p1 = t1 + t2, p2 = t1 - t2, z1 = (p2 + p3) * 0.707106781;
  d[o] = p0 + p1; d[e] = p0 - p1; d[b] = p3 + z1; d[g] = p3 - z1;
  const q0 = t4 + t5, q1 = t5 + t6, q2 = t6 + t7, z5 = (q0 - q2) * 0.382683433, z2 = 0.541196100 * q0 + z5, z4 = 1.306562965 * q2 + z5, z3 = q1 * 0.707106781;
  const z11 = t7 + z3, z13 = t7 - z3;
  d[f] = z13 + z2; d[c] = z13 - z2; d[a] = z11 + z4; d[h] = z11 - z4;
}
