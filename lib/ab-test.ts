/**
 * Simple cookie-based A/B testing utility.
 * Each test assigns the user to a variant on first visit and persists in localStorage.
 */

export type Variant = "A" | "B";

export function getVariant(testName: string): Variant {
  if (typeof window === "undefined") return "A";

  const key = `ab_${testName}`;
  const stored = localStorage.getItem(key);
  if (stored === "A" || stored === "B") return stored;

  // 50/50 split
  const variant: Variant = Math.random() < 0.5 ? "A" : "B";
  localStorage.setItem(key, variant);
  return variant;
}
