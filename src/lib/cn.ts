import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** يدمج أصناف Tailwind مع حلّ التعارضات بينها. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
