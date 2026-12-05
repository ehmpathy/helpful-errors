# F1: actor files ride the rhachet bump in the pr, not reset as box drift

## .the fork

- **a. reset.** treat `hooks.dispatch.manifest` and `settings.of.repo.json` under `.agent/.actors/actor.via.repo=ambient/brain/.claude/` as box drift, as the director's order labels them
- **b. ride.** land them in the `fix(practs)` pr beside the rhachet bump that produces them

## .taken

b. the evidence says these files are build output, not a box choice:

- rhachet's brief `define.brain-dir-repo-vs-actor` says `settings.of.repo.json` derives one way: the hook sync writes every ambient role's hooks into the repo actor's file
- every role whose hooks the manifest adds (achiever, learner, telepath) sits in the tracked `prepare:rhachet` role list, which the tree does not change. `rhachet-roles-bhrain` stays at 0.45.0, so the new hook entries come from the rhachet 1.55.1 sync, not a role bump
- the new `claudeMdExcludes` (`**/.claude/AGENTS.md`, `**/.claude/CLAUDE.md`, `**/CLAUDE.local.md`, `**/.claude/rules/**`) matches rhachet's own committed value on its main
- the installed rhachet is 1.55.1, the bumped version

so a reset alongside the bump leaves the repo inconsistent: the next `prepare` on any box regenerates the same diff, and every tree drifts again.

## .rework

clean: drop two files from the pr, or revert them in one follow-up commit.

## .confidence

80%. i did not regenerate the files from a clean tree to prove it byte for byte, since no paved reset or restore exists here (`git.crew.reset` is not in any installed role).

## .where

`.agent/.actors/actor.via.repo=ambient/brain/.claude/hooks.dispatch.manifest` · `.agent/.actors/actor.via.repo=ambient/brain/.claude/settings.of.repo.json`

## .verdict

settled by the director, 2026-12-05: b, ride. the evidence was judged sound.
