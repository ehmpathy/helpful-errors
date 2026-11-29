/**
 * .what = checks whether the value is neither null nor undefined
 * .why = inlined so helpful-errors has no runtime dependency on type-fns (which depends on helpful-errors)
 */
export const isPresent = <T>(value: T): value is NonNullable<T> =>
  value !== null && value !== undefined;
