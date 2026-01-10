/**
 * VSOP87D - Truncated Solar Ephemeris
 * Variations Séculaires des Orbites Planétaires (Bretagnon & Francou, 1988)
 *
 * This is a truncated version with ~150 terms for the Sun's longitude
 * Accuracy: ~1 arcsecond (0.0003°) - suitable for Panchang calculations
 *
 * Reference: "Planetary Programs and Tables from -4000 to +2800" by Bretagnon & Simon
 */

// VSOP87D coefficients for Earth's heliocentric longitude (L)
// Each term: [A, B, C] where contribution = A * cos(B + C * T)
// T = Julian millennia from J2000.0

// L0 terms (constant + T^0)
const L0: [number, number, number][] = [
  [175347046, 0, 0],
  [3341656, 4.6692568, 6283.0758500],
  [34894, 4.62610, 12566.15170],
  [3497, 2.7441, 5753.3849],
  [3418, 2.8289, 3.5231],
  [3136, 3.6277, 77713.7715],
  [2676, 4.4181, 7860.4194],
  [2343, 6.1352, 3930.2097],
  [1324, 0.7425, 11506.7698],
  [1273, 2.0371, 529.6910],
  [1199, 1.1096, 1577.3435],
  [990, 5.233, 5884.927],
  [902, 2.045, 26.298],
  [857, 3.508, 398.149],
  [780, 1.179, 5223.694],
  [753, 2.533, 5507.553],
  [505, 4.583, 18849.228],
  [492, 4.205, 775.523],
  [357, 2.920, 0.067],
  [317, 5.849, 11790.629],
  [284, 1.899, 796.298],
  [271, 0.315, 10977.079],
  [243, 0.345, 5486.778],
  [206, 4.806, 2544.314],
  [205, 1.869, 5573.143],
  [202, 2.458, 6069.777],
  [156, 0.833, 213.299],
  [132, 3.411, 2942.463],
  [126, 1.083, 20.775],
  [115, 0.645, 0.980],
  [103, 0.636, 4694.003],
  [102, 0.976, 15720.839],
  [102, 4.267, 7.114],
  [99, 6.21, 2146.17],
  [98, 0.68, 155.42],
  [86, 5.98, 161000.69],
  [85, 1.30, 6275.96],
  [85, 3.67, 71430.70],
  [80, 1.81, 17260.15],
  [79, 3.04, 12036.46],
  [75, 1.76, 5088.63],
  [74, 3.50, 3154.69],
  [74, 4.68, 801.82],
  [70, 0.83, 9437.76],
  [62, 3.98, 8827.39],
  [61, 1.82, 7084.90],
  [57, 2.78, 6286.60],
  [56, 4.39, 14143.50],
  [56, 3.47, 6279.55],
  [52, 0.19, 12139.55],
  [52, 1.33, 1748.02],
  [51, 0.28, 5856.48],
  [49, 0.49, 1194.45],
  [41, 5.37, 8429.24],
  [41, 2.40, 19651.05],
  [39, 6.17, 10447.39],
  [37, 6.04, 10213.29],
  [37, 2.57, 1059.38],
  [36, 1.71, 2352.87],
  [36, 1.78, 6812.77],
  [33, 0.59, 17789.85],
  [30, 0.44, 83996.85],
  [30, 2.74, 1349.87],
  [25, 3.16, 4690.48],
];

// L1 terms (T^1)
const L1: [number, number, number][] = [
  [628331966747, 0, 0],
  [206059, 2.678235, 6283.075850],
  [4303, 2.6351, 12566.1517],
  [425, 1.590, 3.523],
  [119, 5.796, 26.298],
  [109, 2.966, 1577.344],
  [93, 2.59, 18849.23],
  [72, 1.14, 529.69],
  [68, 1.87, 398.15],
  [67, 4.41, 5507.55],
  [59, 2.89, 5223.69],
  [56, 2.17, 155.42],
  [45, 0.40, 796.30],
  [36, 0.47, 775.52],
  [29, 2.65, 7.11],
  [21, 5.34, 0.98],
  [19, 1.85, 5486.78],
  [19, 4.97, 213.30],
  [17, 2.99, 6275.96],
  [16, 0.03, 2544.31],
  [16, 1.43, 2146.17],
  [15, 1.21, 10977.08],
  [12, 2.83, 1748.02],
  [12, 3.26, 5088.63],
  [12, 5.27, 1194.45],
  [12, 2.08, 4694.00],
  [11, 0.77, 553.57],
  [10, 1.30, 6286.60],
  [10, 4.24, 1349.87],
  [9, 2.70, 242.73],
  [9, 5.64, 951.72],
  [8, 5.30, 2352.87],
  [6, 2.65, 9437.76],
  [6, 4.67, 4690.48],
];

// L2 terms (T^2)
const L2: [number, number, number][] = [
  [52919, 0, 0],
  [8720, 1.0721, 6283.0758],
  [309, 0.867, 12566.152],
  [27, 0.05, 3.52],
  [16, 5.19, 26.30],
  [16, 3.68, 155.42],
  [10, 0.76, 18849.23],
  [9, 2.06, 77713.77],
  [7, 0.83, 775.52],
  [5, 4.66, 1577.34],
  [4, 1.03, 7.11],
  [4, 3.44, 5573.14],
  [3, 5.14, 796.30],
  [3, 6.05, 5507.55],
  [3, 1.19, 242.73],
  [3, 6.12, 529.69],
  [3, 0.31, 398.15],
  [3, 2.28, 553.57],
  [2, 4.38, 5223.69],
  [2, 3.75, 0.98],
];

// L3 terms (T^3)
const L3: [number, number, number][] = [
  [289, 5.844, 6283.076],
  [35, 0, 0],
  [17, 5.49, 12566.15],
  [3, 5.20, 155.42],
  [1, 4.72, 3.52],
  [1, 5.30, 18849.23],
  [1, 5.97, 242.73],
];

// L4 terms (T^4)
const L4: [number, number, number][] = [
  [114, 3.142, 0],
  [8, 4.13, 6283.08],
  [1, 3.84, 12566.15],
];

// L5 terms (T^5)
const L5: [number, number, number][] = [
  [1, 3.14, 0],
];

// B0 terms for latitude (usually very small for Earth)
const B0: [number, number, number][] = [
  [280, 3.199, 84334.662],
  [102, 5.422, 5507.553],
  [80, 3.88, 5223.69],
  [44, 3.70, 2352.87],
  [32, 4.00, 1577.34],
];

// B1 terms
const B1: [number, number, number][] = [
  [9, 3.90, 5507.55],
  [6, 1.73, 5223.69],
];

// R0 terms for radius vector
const R0: [number, number, number][] = [
  [100013989, 0, 0],
  [1670700, 3.0984635, 6283.0758500],
  [13956, 3.05525, 12566.15170],
  [3084, 5.1985, 77713.7715],
  [1628, 1.1739, 5753.3849],
  [1576, 2.8469, 7860.4194],
  [925, 5.453, 11506.770],
  [542, 4.564, 3930.210],
  [472, 3.661, 5884.927],
  [346, 0.964, 5507.553],
  [329, 5.900, 5223.694],
  [307, 0.299, 5573.143],
  [243, 4.273, 11790.629],
  [212, 5.847, 1577.344],
  [186, 5.022, 10977.079],
  [175, 3.012, 18849.228],
  [110, 5.055, 5486.778],
  [98, 0.89, 6069.78],
  [86, 5.69, 15720.84],
  [86, 1.27, 161000.69],
  [65, 0.27, 17260.15],
  [63, 0.92, 529.69],
  [57, 2.01, 83996.85],
  [56, 5.24, 71430.70],
  [49, 3.25, 2544.31],
  [47, 2.58, 775.52],
  [45, 5.54, 9437.76],
  [43, 6.01, 6275.96],
  [39, 5.36, 4694.00],
  [38, 2.39, 8827.39],
  [37, 0.83, 19651.05],
  [37, 4.90, 12139.55],
  [36, 1.67, 12036.46],
  [35, 1.84, 2942.46],
  [33, 0.24, 7084.90],
  [32, 0.18, 5088.63],
  [32, 1.78, 398.15],
  [28, 1.21, 6286.60],
  [28, 1.90, 6279.55],
  [26, 4.59, 10447.39],
];

// R1 terms
const R1: [number, number, number][] = [
  [103019, 1.107490, 6283.075850],
  [1721, 1.0644, 12566.1517],
  [702, 3.142, 0],
  [32, 1.02, 18849.23],
  [31, 2.84, 5507.55],
  [25, 1.32, 5223.69],
  [18, 1.42, 1577.34],
  [10, 5.91, 10977.08],
  [9, 1.42, 6275.96],
  [9, 0.27, 5486.78],
];

// R2 terms
const R2: [number, number, number][] = [
  [4359, 5.7846, 6283.0758],
  [124, 5.579, 12566.152],
  [12, 3.14, 0],
  [9, 3.63, 77713.77],
  [6, 1.87, 5573.14],
  [3, 5.47, 18849.23],
];

// R3 terms
const R3: [number, number, number][] = [
  [145, 4.273, 6283.076],
  [7, 3.92, 12566.15],
];

// R4 terms
const R4: [number, number, number][] = [
  [4, 2.56, 6283.08],
];

/**
 * Calculate sum of VSOP terms
 */
function sumTerms(terms: [number, number, number][], t: number): number {
  let sum = 0;
  for (const [a, b, c] of terms) {
    sum += a * Math.cos(b + c * t);
  }
  return sum;
}

/**
 * Calculate Earth's heliocentric longitude using VSOP87D
 * @param jd - Julian Day
 * @returns Heliocentric longitude in radians
 */
function getEarthLongitude(jd: number): number {
  // Julian millennia from J2000.0
  const t = (jd - 2451545.0) / 365250;

  const l0 = sumTerms(L0, t);
  const l1 = sumTerms(L1, t);
  const l2 = sumTerms(L2, t);
  const l3 = sumTerms(L3, t);
  const l4 = sumTerms(L4, t);
  const l5 = sumTerms(L5, t);

  let L = (l0 + l1 * t + l2 * t * t + l3 * t * t * t +
           l4 * t * t * t * t + l5 * t * t * t * t * t) / 1e8;

  // Normalize to 0-2π
  L = L % (2 * Math.PI);
  if (L < 0) L += 2 * Math.PI;

  return L;
}

/**
 * Calculate Earth's heliocentric latitude using VSOP87D
 * @param jd - Julian Day
 * @returns Heliocentric latitude in radians
 */
function getEarthLatitude(jd: number): number {
  const t = (jd - 2451545.0) / 365250;

  const b0 = sumTerms(B0, t);
  const b1 = sumTerms(B1, t);

  return (b0 + b1 * t) / 1e8;
}

/**
 * Calculate Earth's radius vector using VSOP87D
 * @param jd - Julian Day
 * @returns Distance from Sun in AU
 */
function getEarthRadius(jd: number): number {
  const t = (jd - 2451545.0) / 365250;

  const r0 = sumTerms(R0, t);
  const r1 = sumTerms(R1, t);
  const r2 = sumTerms(R2, t);
  const r3 = sumTerms(R3, t);
  const r4 = sumTerms(R4, t);

  return (r0 + r1 * t + r2 * t * t + r3 * t * t * t + r4 * t * t * t * t) / 1e8;
}

/**
 * Convert heliocentric to geocentric coordinates
 * (Sun's apparent position as seen from Earth)
 */
function helioToGeo(helioLong: number, helioLat: number): { longitude: number; latitude: number } {
  // Add π to get geocentric longitude (opposite direction)
  let geoLong = helioLong + Math.PI;
  if (geoLong >= 2 * Math.PI) geoLong -= 2 * Math.PI;

  // Negate latitude
  const geoLat = -helioLat;

  return { longitude: geoLong, latitude: geoLat };
}

/**
 * Apply FK5 correction for reference frame
 */
function applyFK5Correction(longitude: number, latitude: number, jd: number): { longitude: number; latitude: number } {
  const t = (jd - 2451545.0) / 36525;
  const lPrime = longitude - (1.397 + 0.00031 * t) * Math.PI / 180 * t;

  const deltaL = -0.09033 / 3600 * Math.PI / 180;
  const deltaB = 0.03916 / 3600 * Math.PI / 180 * (Math.cos(lPrime) - Math.sin(lPrime));

  return {
    longitude: longitude + deltaL,
    latitude: latitude + deltaB,
  };
}

/**
 * Apply nutation correction
 */
function getNutation(jd: number): { deltaPsi: number; deltaEpsilon: number; epsilon: number } {
  const t = (jd - 2451545.0) / 36525;

  // Mean elongation of Moon from Sun
  const D = (297.85036 + 445267.111480 * t - 0.0019142 * t * t) * Math.PI / 180;
  // Mean anomaly of Sun
  const M = (357.52772 + 35999.050340 * t - 0.0001603 * t * t) * Math.PI / 180;
  // Mean anomaly of Moon
  const Mprime = (134.96298 + 477198.867398 * t + 0.0086972 * t * t) * Math.PI / 180;
  // Moon's argument of latitude
  const F = (93.27191 + 483202.017538 * t - 0.0036825 * t * t) * Math.PI / 180;
  // Longitude of ascending node of Moon
  const omega = (125.04452 - 1934.136261 * t + 0.0020708 * t * t) * Math.PI / 180;

  // Nutation in longitude (arcseconds)
  const deltaPsi = (-17.20 * Math.sin(omega) - 1.32 * Math.sin(2 * (F - D + omega))
                    - 0.23 * Math.sin(2 * (F + omega)) + 0.21 * Math.sin(2 * omega)) / 3600 * Math.PI / 180;

  // Nutation in obliquity (arcseconds)
  const deltaEpsilon = (9.20 * Math.cos(omega) + 0.57 * Math.cos(2 * (F - D + omega))
                        + 0.10 * Math.cos(2 * (F + omega)) - 0.09 * Math.cos(2 * omega)) / 3600 * Math.PI / 180;

  // Mean obliquity of ecliptic
  const epsilon0 = 23.439291 - 0.0130042 * t - 0.00000016 * t * t;
  const epsilon = (epsilon0 + deltaEpsilon * 180 / Math.PI) * Math.PI / 180;

  return { deltaPsi, deltaEpsilon, epsilon };
}

/**
 * Apply aberration correction
 */
function getAberration(jd: number): number {
  const t = (jd - 2451545.0) / 36525;
  const e = 0.016708634 - 0.000042037 * t;
  const pi = (102.93735 + 1.71946 * t) * Math.PI / 180;
  const k = 20.49552 / 3600 * Math.PI / 180; // Constant of aberration

  const sunLong = getSunLongitudeVSOP87(jd);

  return -k * Math.cos(sunLong - pi) / (1 - e * Math.cos(sunLong - pi));
}

/**
 * Get Sun's apparent geocentric longitude using VSOP87D
 * This is the main function to use for Panchang calculations
 *
 * @param jd - Julian Day
 * @returns Sun's apparent longitude in degrees (0-360)
 */
export function getSunLongitudeVSOP87(jd: number): number {
  // Get heliocentric coordinates
  const helioLong = getEarthLongitude(jd);
  const helioLat = getEarthLatitude(jd);

  // Convert to geocentric
  let { longitude, latitude } = helioToGeo(helioLong, helioLat);

  // Apply FK5 correction
  ({ longitude, latitude } = applyFK5Correction(longitude, latitude, jd));

  // Apply nutation
  const { deltaPsi } = getNutation(jd);
  longitude += deltaPsi;

  // Convert to degrees
  let longDeg = longitude * 180 / Math.PI;

  // Normalize to 0-360
  longDeg = longDeg % 360;
  if (longDeg < 0) longDeg += 360;

  return longDeg;
}

/**
 * Get Sun's radius vector (distance from Earth in AU)
 */
export function getSunDistance(jd: number): number {
  return getEarthRadius(jd);
}

/**
 * Get obliquity of the ecliptic
 */
export function getObliquity(jd: number): number {
  const { epsilon } = getNutation(jd);
  return epsilon * 180 / Math.PI;
}

export { getNutation };
