# F3: r1 classed as a practice bug in provision-github, not a tool quirk

## .the fork

- **a. practice bug.** `provision-github` sets `squashMergeCommitTitle: 'COMMIT_OR_PR_TITLE'` while it requires `pullreq-title`; fix the practice to `PR_TITLE`
- **b. tool quirk.** `git.commit.set` derives the level from the branch name and refuses `fix` on a `feat` branch; fix the tool so the commit level can follow the pr
- **c. repo quirk.** the branch was misnamed `feat-…` for a patch; no fix owed upstream

## .taken

a. the practice gates the pr title, then lets a single-commit pr skip it. that contradiction sits in one practice file, and it bites any repo and any commit tool, a human's `git commit` included. b only covers commits made through one tool. c blames a name, while the practice still leaves the release level unchecked.

## .rework

clean: a reclass edits one entry of `3.4.reflect.cicd.defects.yield.md` and retargets one dream. no code depends on it.

## .confidence

85%. a maintainer may want the commit title to rule on purpose, for repos that merge a single curated commit. i found no record of that intent: no issue, no comment beside line 90.

## .where

`3.4.reflect.cicd.defects.yield.md` · `.dream/2026_12_02.reseed-declapract-provision-github-squash-title-bypasses-pullreq-title.dream.md`

## .verdict

awaits human review.
