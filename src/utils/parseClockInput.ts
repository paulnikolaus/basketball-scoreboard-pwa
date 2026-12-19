/**
 * Convert separate minute and second inputs to total seconds.
 *
 * Rules:
 * - Each field accepts 1–2 digits
 * - An empty field counts as 0 (e.g. "5" + "" → 5:00)
 * - Seconds must be 0–59
 *
 * Returns null when the input is invalid.
 *
 * Examples:
 *   ("10", "00") → 600
 *   ("8", "30")  → 510
 *   ("", "45")   → 45
 *   ("5", "60")  → null
 */
export const parseClockInput = (
  minutes: string,
  seconds: string,
): number | null => {
  const m = minutes.trim() || "0";
  const s = seconds.trim() || "0";

  if (!/^\d{1,2}$/.test(m) || !/^\d{1,2}$/.test(s)) return null;

  const secondsValue = Number(s);
  if (secondsValue > 59) return null;

  return Number(m) * 60 + secondsValue;
};
