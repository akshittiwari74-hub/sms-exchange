// SMS length and segment rules (3GPP TS 23.038 / 23.040).
// GSM-7: 160 septets in one message, 153 per part when concatenated (UDH takes 7).
// Extension-table characters cost 2 septets (escape + char) and are never split.
// UCS-2: 70 characters in one message, 67 per part. Characters outside the BMP
// (most emoji) take two UTF-16 units and are never split.

const GSM_BASIC =
  "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?" +
  "¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà";
const GSM_EXTENSION = "^{}\\[~]|€\f";

const basic = new Set(GSM_BASIC);
const extension = new Set(GSM_EXTENSION);

export const isGsmChar = (ch) => basic.has(ch) || extension.has(ch);

function split(units, single, multi) {
  const total = units.reduce((s, u) => s + u.size, 0);
  if (total === 0) return { total, parts: 0, perPart: single, partSizes: [] };
  if (total <= single) return { total, parts: 1, perPart: single, partSizes: [total] };
  const partSizes = [];
  let current = 0;
  for (const u of units) {
    if (current + u.size > multi) { partSizes.push(current); current = 0; }
    current += u.size;
  }
  partSizes.push(current);
  return { total, parts: partSizes.length, perPart: multi, partSizes };
}

export function analyseSms(text) {
  const chars = Array.from(text);
  const nonGsm = [...new Set(chars.filter((c) => !isGsmChar(c)))];
  if (nonGsm.length === 0) {
    const units = chars.map((c) => ({ ch: c, size: extension.has(c) ? 2 : 1 }));
    const r = split(units, 160, 153);
    return {
      encoding: "GSM-7",
      characters: chars.length,
      extensionChars: chars.filter((c) => extension.has(c)).length,
      nonGsm,
      unitName: "septets",
      ...r,
      remaining: r.parts <= 1 ? 160 - r.total : r.parts * 153 - r.total,
    };
  }
  const units = chars.map((c) => ({ ch: c, size: c.length })); // UTF-16 units
  const r = split(units, 70, 67);
  return {
    encoding: "UCS-2",
    characters: chars.length,
    extensionChars: 0,
    nonGsm,
    unitName: "UTF-16 units",
    ...r,
    remaining: r.parts <= 1 ? 70 - r.total : r.parts * 67 - r.total,
  };
}

// Common look-alikes that silently switch a message to UCS-2, with GSM replacements.
export const SMART_REPLACEMENTS = {
  "‘": "'", "’": "'", "“": '"', "”": '"', "–": "-", "—": "-",
  "…": "...", " ": " ", "•": "-", "´": "'", "`": "'",
};

export function gsmSafe(text) {
  return Array.from(text).map((c) => (isGsmChar(c) ? c : SMART_REPLACEMENTS[c] ?? c)).join("");
}
