import { given, then, when } from 'test-fns';

import { isAFunction } from './isAFunction';
import { isAPromise } from './isAPromise';
import { isPresent } from './isPresent';
import { omit } from './omit';

const CASES_IS_A_FUNCTION = [
  { value: () => 1, expect: true },
  { value: async () => 1, expect: true },
  { value: class Example {}, expect: true },
  { value: {}, expect: false },
  { value: null, expect: false },
  { value: 'fn', expect: false },
];

const CASES_IS_A_PROMISE = [
  {
    description: 'native promise',
    value: new Promise((ok) => ok(1)),
    expect: true,
  },
  // biome-ignore lint/suspicious/noThenProperty: a thenable that is not a native promise is the boundary case
  { description: 'thenable', value: { then: () => 1 }, expect: false },
  { description: 'function', value: async () => 1, expect: false },
  { description: 'undefined', value: undefined, expect: false },
];

const CASES_IS_PRESENT = [
  { value: null, expect: false },
  { value: undefined, expect: false },
  { value: 0, expect: true },
  { value: '', expect: true },
  { value: false, expect: true },
  { value: {}, expect: true },
];

describe('checks inlined from type-fns', () => {
  given('isAFunction', () => {
    CASES_IS_A_FUNCTION.forEach((thisCase) => {
      when(`value = ${String(thisCase.value)}`, () => {
        then(`returns ${thisCase.expect}`, () => {
          expect(isAFunction(thisCase.value)).toEqual(thisCase.expect);
        });
      });
    });
  });

  given('isAPromise', () => {
    CASES_IS_A_PROMISE.forEach((thisCase) => {
      when(`value = ${thisCase.description}`, () => {
        then(`returns ${thisCase.expect}`, () => {
          expect(isAPromise(thisCase.value)).toEqual(thisCase.expect);
        });
      });
    });
  });

  given('isPresent', () => {
    CASES_IS_PRESENT.forEach((thisCase) => {
      when(`value = ${JSON.stringify(thisCase.value) ?? 'undefined'}`, () => {
        then(`returns ${thisCase.expect}`, () => {
          expect(isPresent(thisCase.value)).toEqual(thisCase.expect);
        });
      });
    });

    when('used as a filter', () => {
      then('drops only null and undefined', () => {
        expect([0, null, 'a', undefined, false].filter(isPresent)).toEqual([
          0,
          'a',
          false,
        ]);
      });
    });
  });

  given('omit', () => {
    const cause = new Error('root');
    const input = { cause, code: { slug: 'X' }, userUuid: 'u1', count: 0 };

    when('keys are omitted', () => {
      const output = omit(input, ['cause', 'code']);

      then('returns the other keys, in order', () => {
        expect(output).toEqual({ userUuid: 'u1', count: 0 });
        expect(Object.keys(output)).toEqual(['userUuid', 'count']);
      });

      then('leaves the input untouched', () => {
        expect(Object.keys(input)).toEqual([
          'cause',
          'code',
          'userUuid',
          'count',
        ]);
      });
    });

    when('no key matches', () => {
      then('returns a copy with every key', () => {
        const output = omit(input, []);
        expect(output).toEqual(input);
        expect(output).not.toBe(input);
      });
    });
  });
});
