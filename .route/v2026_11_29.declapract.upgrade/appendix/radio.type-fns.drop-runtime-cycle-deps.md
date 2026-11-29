## .what

type-fns lists `helpful-errors` and `domain-objects` in runtime `dependencies` (1.21.2 through 1.21.5).

## .why it matters

- helpful-errors depends on type-fns at runtime, so the package graph cycles: helpful-errors → type-fns → helpful-errors
- domain-objects also depends on helpful-errors, so a second path cycles through it
- every helpful-errors consumer installs a second copy of helpful-errors at a range (`^1.7.3`) that may skew from the copy they import

## .evidence

- `npm view type-fns@1.21.5 dependencies` → `{ "domain-objects": "0.31.10", "helpful-errors": "^1.7.3" }`
- helpful-errors imports only `type-fns/dist/checks/isPresent.assess`, `dist/checks/isAFunction`, `dist/checks/isAPromise`, `dist/companions/omit`; dpdm finds no module-level cycle, so the cycle sits in the manifest only

- `pnpm list --prod --depth 3` in helpful-errors@1.7.6:

  ```
  type-fns@1.21.4
  ├─ domain-objects@0.31.10
  │  ├─ helpful-errors@1.7.2 → type-fns@1.21.0
  │  ├─ type-fns@1.21.0      → helpful-errors@1.7.5
  │  └─ uuid-fns@1.1.3       → type-fns@1.21.0
  └─ helpful-errors@1.7.5    → type-fns@1.21.2 → domain-objects@0.31.10, helpful-errors@1.7.2
  ```

  a helpful-errors consumer installs two extra copies of helpful-errors and three of type-fns. domain-objects@0.31.10 (`helpful-errors: 1.7.2`, `type-fns: 1.21.0`) is a second loop owner

## .ask

drop `helpful-errors` and `domain-objects` from the type-fns runtime `dependencies` (move to dev, or restructure the modules that need them), so the leaf packages helpful-errors needs stay leaves.

found in the declapract upgrade of ehmpathy/helpful-errors.
