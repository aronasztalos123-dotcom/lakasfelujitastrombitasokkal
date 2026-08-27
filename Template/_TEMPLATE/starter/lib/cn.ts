import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes, later ones winning conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 1234567 -> "1 234 567 Ft" — Hungarian thousands separator is a space. */
export function ft(n: number): string {
  return `${Math.round(n).toLocaleString("hu-HU").replace(/ /g, " ")} Ft`;
}
