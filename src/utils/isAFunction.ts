/**
 * .what = checks whether the value is a function
 * .why = inlined so helpful-errors has no runtime dependency on type-fns (which depends on helpful-errors)
 */
export const isAFunction = (
  obj: unknown,
): obj is (...args: never[]) => unknown => typeof obj === 'function';
