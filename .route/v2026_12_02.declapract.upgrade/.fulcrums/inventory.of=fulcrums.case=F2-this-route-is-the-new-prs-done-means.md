# F2: this route is the new pr's done-means; driven on the cutover branch

## .the fork

- **a. bump only.** land the rhachet bump as is; done-means = ci green on the pr
- **b. drive this route.** bind `v2026_12_02.declapract.upgrade` to the cutover branch and drive it from `1.upgrade.invoke` (`rhx declapract.upgrade exec`); done-means = every stone passed, ci green, `@declapract:review` count 0

## .taken

b. the director asked for a `fix(practs)` pr with its own done-means, and this route was laid down on 2026-12-02 for exactly that pass. its stone 1 was never run: no `1.upgrade.invoke.yield.md`, and `declapract-typescript-ehmpathy` is unchanged in `package.json`. the rhachet bump alone is not a declapract pass.

## .rework

clean until stone 1 runs. after that, a revert of the exec's changes is one commit.

## .confidence

75%. the route may have been laid down by another session for a different tree.

## .where

`.route/v2026_12_02.declapract.upgrade/` · branch `beav/fix-declapract-upgrade`

## .verdict

settled by the director, 2026-12-05: b. this route is the done-means of the `fix(practs)` pr.
