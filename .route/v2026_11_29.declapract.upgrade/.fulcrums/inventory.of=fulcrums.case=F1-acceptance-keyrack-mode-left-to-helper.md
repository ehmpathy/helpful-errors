# F1: acceptance keyrack mode left to the useKeyrack helper

## .the fork

the acceptance prepare template sources keyrack `strict`. the merged keyrack (6 role manifests) requires `OPENROUTER_API_KEY` for `env.test`; no test here reads it. three ways out:

- (a) a human fills `OPENROUTER_API_KEY` into the ehmpath `test` keyrack, and into ci secrets
- (b) drop the `mode: 'strict'` override; `useKeyrack` then picks strict where the repo declares aws auth, lenient elsewhere
- (c) narrow `.agent/keyrack.yml` so role tool keys do not count as test keys

## .taken: (b)

- `useKeyrack` documents that policy as its own; the template override contradicts it
- `jest.integration.prepare.ts` already calls `useKeyrack` with no override
- (a) puts a paid credential into a library's test path for no test; (c) edits a manifest the rhachet init regenerates

## .rework: clean

one line in `jest.acceptance.prepare.ts`. to reverse, restore `mode: 'strict'` and fill the key per (a).

## .confidence: 85%

- why not higher: the template author may want strict for every repo on purpose (fail loud on any absent declared key), and the helper's doc may lag
- the next declapract upgrade may restore the override until the reseed dream lands

## .where

`jest.acceptance.prepare.ts`, the `useKeyrack` call. reseed: `.dream/2026_11_29.reseed-declapract-acceptance-prepare-overrides-keyrack-mode.dream.md`

## .verdict

awaits human review
