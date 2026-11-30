# Media studio wrapper (first reversible slice)
Expose independent media engines inside the existing operator Studio under Buffer Blaster branding. No source trees, database, credentials or runtime merged.
## Acceptance
- Desktop/mobile Media nav inherits OperatorGate.
- Configurable clean HTTPS or local loopback links; missing links show setup required; configured links do not claim health.
- Existing creative/publishing approval controls remain unchanged.
- URL unit tests, frontend build, browser proof, independent review and rollback before merge.
- No production claim until authorized source produces playable captioned clip and transcript edit.
## Rollback
Remove the three frontend env variables to disable links, or revert the squash commit to remove the route and navigation. Existing engines and data stay separate. Rehearse rollback before merge.
