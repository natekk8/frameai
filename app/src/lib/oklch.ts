export interface OklchSwatch {
  raw: string;
  l: number;
  c: number;
  h: number;
  alpha?: number;
  hex: string;
}

const RE_OKLCH =
  /oklch\(\s*([0-9]*\.?[0-9]+%?)\s+([0-9]*\.?[0-9]+)\s+([0-9]*\.?[0-9]+)(?:deg)?(?:\s*\/\s*([0-9]*\.?[0-9]+%?))?\s*\)/gi;

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function linearToSrgb(c: number): number {
  const clamped = clamp01(c);
  if (clamped <= 0.0031308) {
    return 12.92 * clamped;
  }
  return 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
}

/**
 * Deterministic OKLCH -> Oklab -> linear sRGB -> #HEX conversion.
 */
export function oklchToHex(l: number, c: number, hDeg: number): string {
  const hRad = (hDeg * Math.PI) / 180;
  const a = c * Math.cos(hRad);
  const b = c * Math.sin(hRad);

  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;

  const l3 = l_ * l_ * l_;
  const m3 = m_ * m_ * m_;
  const s3 = s_ * s_ * s_;

  const rLin = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
  const gLin = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
  const bLin = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3;

  const r = Math.round(linearToSrgb(rLin) * 255);
  const g = Math.round(linearToSrgb(gLin) * 255);
  const bl = Math.round(linearToSrgb(bLin) * 255);

  const toHex = (n: number) => n.toString(16).padStart(2, "0").toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(bl)}`;
}

export function extractOklchSwatches(text: string): OklchSwatch[] {
  const seen = new Set<string>();
  const swatches: OklchSwatch[] = [];

  RE_OKLCH.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = RE_OKLCH.exec(text)) !== null) {
    const rawL = match[1];
    const l = rawL.endsWith("%") ? parseFloat(rawL) / 100 : parseFloat(rawL);
    const c = parseFloat(match[2]);
    const h = parseFloat(match[3]);
    const rawAlpha = match[4];
    const alpha = rawAlpha
      ? rawAlpha.endsWith("%")
        ? parseFloat(rawAlpha) / 100
        : parseFloat(rawAlpha)
      : undefined;

    if (Number.isNaN(l) || Number.isNaN(c) || Number.isNaN(h)) continue;

    const normalizedRaw = match[0].replace(/\s+/g, " ").trim();
    const key = `${l.toFixed(3)}-${c.toFixed(3)}-${Math.round(h)}`;
    if (seen.has(key)) continue;
    seen.add(key);

    swatches.push({
      raw: normalizedRaw,
      l,
      c,
      h,
      alpha,
      hex: oklchToHex(l, c, h),
    });
  }

  return swatches;
}
