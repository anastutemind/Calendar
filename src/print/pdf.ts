import { PROFILE } from './inks';

/** Where the finished file goes, piece by piece. */
export interface Sink { write(bytes: Uint8Array): void | Promise<void> }
/** A picture on a page, `top` and `height` as parts of the page from its upper edge. */
export interface Laid { jpeg: Uint8Array[]; photo: boolean; width: number; height: number; top: number; tall: number }
export interface Size { /** Millimetres. */ width: number; height: number; bleed: number }

const POINT = 72 / 25.4, n = (v: number) => (Math.round(v * 1000) / 1000).toString();

/** A PDF of full-page CMYK pictures at their true printed size, marked with the press condition their colours were made for. */
export class CmykPdf {
  private at = 0;
  private places: number[] = [];
  private pages: number[] = [];
  private sink: Sink;
  private size: Size;
  private title: string;

  constructor(sink: Sink, size: Size, title: string) { this.sink = sink; this.size = size; this.title = title; }

  private async write(x: string | Uint8Array): Promise<void> {
    const bytes = typeof x === 'string' ? Uint8Array.from(x, (c) => c.charCodeAt(0) & 255) : x;
    this.at += bytes.length;
    await this.sink.write(bytes);
  }
  /** Objects 1 to 4 are the catalogue, the page list, the press condition and the description, written last. */
  private async object(body: string, stream?: Uint8Array[], id = this.places.length + 5): Promise<number> {
    if (id > 4) this.places.push(this.at); else this.fixed[id] = this.at;
    await this.write(`${id} 0 obj\n${body}\n`);
    if (stream) { await this.write('stream\n'); for (const s of stream) await this.write(s); await this.write('\nendstream\n'); }
    await this.write('endobj\n');
    return id;
  }
  private fixed: number[] = [];

  private profile = 0;
  async begin(): Promise<void> {
    await this.write('%PDF-1.6\n%\xe2\xe3\xcf\xd3\n');
    const icc = Uint8Array.from(atob(PROFILE), (c) => c.charCodeAt(0));
    this.profile = await this.object(`<< /N 4 /Alternate /DeviceCMYK /Length ${icc.length} >>`, [icc]);
  }

  async page(laid: Laid[]): Promise<void> {
    const { bleed } = this.size, w = (this.size.width + bleed * 2) * POINT, h = (this.size.height + bleed * 2) * POINT, images: number[] = [];
    for (const { jpeg, photo, width, height } of laid) images.push(await this.object(`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace [/ICCBased ${this.profile} 0 R] /BitsPerComponent 8 /Filter /DCTDecode /DecodeParms << /ColorTransform ${photo ? 1 : 0} >> /Length ${jpeg.reduce((a, b) => a + b.length, 0)} >>`, jpeg));
    const draw = Uint8Array.from(laid.map((l, i) => `q ${n(w)} 0 0 ${n(h * l.tall)} 0 ${n(h * (1 - l.top - l.tall))} cm /P${i} Do Q`).join('\n'), (c) => c.charCodeAt(0));
    const content = await this.object(`<< /Length ${draw.length} >>`, [draw]);
    const all = `[0 0 ${n(w)} ${n(h)}]`, trim = `[${n(bleed * POINT)} ${n(bleed * POINT)} ${n(w - bleed * POINT)} ${n(h - bleed * POINT)}]`;
    this.pages.push(await this.object(`<< /Type /Page /Parent 2 0 R /MediaBox ${all} /BleedBox ${all} /TrimBox ${trim} /Resources << /XObject << ${images.map((o, i) => `/P${i} ${o} 0 R`).join(' ')} >> >> /Contents ${content} 0 R >>`));
  }

  async end(): Promise<void> {
    await this.object('<< /Type /Catalog /Pages 2 0 R /OutputIntents [3 0 R] >>', undefined, 1);
    await this.object(`<< /Type /Pages /Count ${this.pages.length} /Kids [${this.pages.map((p) => `${p} 0 R`).join(' ')}] >>`, undefined, 2);
    await this.object('<< /Type /OutputIntent /S /GTS_PDFX /OutputConditionIdentifier (FOGRA39) /RegistryName (http://www.color.org) /Info (Offset printing on coated paper, ISO 12647-2) >>', undefined, 3);
    await this.object(`<< /Title (${this.title.replace(/[^\x20-\x7e]|[()\\]/g, '')}) /Producer (Celestial Calendar) /Trapped /False >>`, undefined, 4);
    const all = [...this.fixed.slice(1), ...this.places], start = this.at;
    await this.write(`xref\n0 ${all.length + 1}\n0000000000 65535 f \n${all.map((p) => `${String(p).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${all.length + 1} /Root 1 0 R /Info 4 0 R >>\nstartxref\n${start}\n%%EOF\n`);
  }
}
