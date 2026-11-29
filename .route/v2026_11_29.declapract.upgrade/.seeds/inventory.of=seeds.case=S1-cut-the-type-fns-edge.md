# S1: cut the type-fns edge

## .said

an outcome added to this upgrade, a fire (ehmpathy/type-fns#52): the package cycle helpful-errors -> type-fns -> domain-objects -> helpful-errors is gone. this tree cuts the helpful-errors -> type-fns edge. helpful-errors takes only four trivial checks from type-fns (isPresent.assess, omit, isAFunction, isAPromise): inline them, then drop type-fns from dependencies. no consumer may break, so release it as a patch. make it the first change of this upgrade. the commander wants it rapid: reply with the hour the pr is ready for his review.

## .settled

- the four checks live in `src/utils/`; `type-fns` leaves `dependencies`
- semver: patch (`fix(deps)`)
- the cut lands before the rest of the upgrade

## .landed

| what | where |
|---|---|
| inlined checks + tests | `src/utils/{isAFunction,isAPromise,isPresent,omit}.ts`, `src/utils/checks.test.ts` |
| imports repointed | `src/getError.ts`, `src/HelpfulError.ts` |
| dep dropped | `package.json`, `pnpm-lock.yaml` |
