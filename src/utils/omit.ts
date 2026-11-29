/**
 * .what = returns a new object without the named keys
 * .why = inlined so helpful-errors has no runtime dependency on type-fns (which depends on helpful-errors)
 * .note = returns a plain record; each caller in this package reads the result as serializable metadata
 */
export const omit = <T extends Record<string, unknown>>(
  obj: T,
  keys: readonly (keyof T)[],
): Record<string, unknown> => {
  const keysOmitted: ReadonlySet<PropertyKey> = new Set(keys);
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => !keysOmitted.has(key)),
  );
};
