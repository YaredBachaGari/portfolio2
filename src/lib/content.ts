/**
 * True when a content field has a real value worth showing on the site:
 * not empty and not still a `TODO` placeholder.
 */
export function isFilled(value: string | undefined | null): value is string {
  return !!value && value.trim() !== "" && !/TODO/i.test(value);
}
