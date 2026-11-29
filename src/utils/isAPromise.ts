/**
 * .what = checks whether the value is a native promise
 * .why = inlined so helpful-errors has no runtime dependency on type-fns (which depends on helpful-errors)
 */
export const isAPromise = <T = unknown>(obj: unknown): obj is Promise<T> =>
  Promise.resolve(obj) === obj;
