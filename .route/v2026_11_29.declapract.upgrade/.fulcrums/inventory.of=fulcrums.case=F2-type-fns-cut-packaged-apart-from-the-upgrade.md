# F2: type-fns cut packaged apart from the upgrade

## .the fork

- **a. own pr off main.** the cut alone, `fix(deps)`, patch release; the upgrade rebases onto it
- **b. first commit of the upgrade pr.** the cut and the staged upgrade in one `fix(deps)` commit; squash merge makes one patch release

## .taken

b. this tree has no paved command to unstage, set aside, or open a second worktree, so a cut-only commit is out of reach. `git.commit.set` requires the first commit of a branch to be `fix` or `feat`; the cut is that commit, so it is the first change of the upgrade.

## .rework

clean: the cut is seven files under `src/`, plus the `type-fns` line in `package.json`; a split later reuses them as is.

## .confidence

70%. a fire released alone lands faster than one gated on upgrade ci.

## .where

`src/utils/*`, `src/getError.ts`, `src/HelpfulError.ts`, `package.json`, `pnpm-lock.yaml`

## .verdict

settled by the director: b. the cut's `package.json` edit sits on paths the upgrade owns, so a tree of its own would be refused. landed as `2f4b406` in ehmpathy/helpful-errors#50; the commit header is `feat(deps)` (inferred from the branch), the pr title `fix(deps)`, which the squash merge takes.
