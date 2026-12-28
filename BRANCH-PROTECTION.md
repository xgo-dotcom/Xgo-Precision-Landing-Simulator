# Branch Protection — Xgo Precision Landing Simulator v1000.0

Recommended settings for the main branch when this project is hosted:

- Require a pull request before merging (no direct pushes).
- Require at least one approval, from moelzy (see `CODEOWNERS`).
- Require review from Code Owners.
- Dismiss stale approvals when new commits are pushed.
- Require `node test.js` checks to pass before merging.
- Require conversation resolution before merging.
- Block force pushes and branch deletion.
- moelzy merges; contributors do not merge their own pull requests.
- Ask-first rule applies before any coding begins (see `CONTRIBUTING.md`).

This file documents the intended protection. It does not by itself enable
hosting settings, and this local preview is not published.
