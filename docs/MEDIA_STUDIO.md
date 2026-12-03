# Media Studio: operator setup
This PR supplies the Buffer Blaster entry point, not a media runtime. External apps retain independent authentication. These URLs are non-secret; never embed tokens or private client paths.
## Candidate inventory (not installed or verified)
| Module | Source | Boundary |
|---|---|---|
| Clipping | https://github.com/mutonby/openshorts/tree/f71ce30e2e76e6cd7d209aa8dc45828bcfdbd18f | MIT core, separate commercial cloud directory; inspect deployment contents |
| Transcript editing | https://github.com/executiveusa/OpenChatCut | AGPL; upstream v0.2.17 candidate, review fork diff and applicable Remotion terms |
| Advanced video | https://github.com/executiveusa/pauli-montage-video-agent | Independent existing studio |
| Motion graphics | https://github.com/executiveusa/pauli-hyparframe-video | Apache-2.0 engine; existing renderer/CLI |
| Publishing | https://github.com/executiveusa/postiz-flywheel | Separate service, canonical approval workflow |
Do not remove copyright/license notices. Brand the operator interface, not upstream attribution.
## Bring up clipping privately
1. On authorized host inspect CPU, RAM, disk, Docker, existing ports and backup/rollback state. Do not use existing production compose project or database.
2. Review pinned Dockerfile, compose, dependency locks, cloud imports/license, model terms and source rights. Upstream compose binds ports 8000, 5175 and 3100 to all interfaces by default; do not deploy this publicly.
3. Clone into separate directory and check out exact revision above. Use supported self-host core only; obtain permission or remove restricted components before commercial use.
4. Configure CPU/int8 transcription, one job at a time, reviewed OpenAI-compatible endpoint and model from runtime secret store. No billing, paid generation, third-party publishing or cloud uploads. Verify outbound destinations, private persistent storage and access controls.
5. Review separate compose override replacing published ports with unused loopback bindings or private authenticated network; verify effective compose config. Build only after review and resource approval.
6. Use authorized sample to prove transcription, clipping, export and playback. Record elapsed time, costs, rights, render result and rollback.
## Frontend configuration
Set the following non-secret runtime variables only after obtaining independently authenticated workspace URLs:
- BLASTER_MEDIA_CLIP_URL
- BLASTER_MEDIA_TRANSCRIPT_URL
- BLASTER_MEDIA_EDITOR_URL
HTTPS for remote services; HTTP localhost for operator-local tools only. Blank means setup required. Never put API tokens in URLs or assume login propagates.
## Agent workflow and release
Use existing Paperclip queue and upstream tools, no new orchestrator. Pass authorized asset references and timestamps; store evidence via existing scoped procedures. Enforce existing spend/publishing approval gates.
Run node --test scripts/media-links.test.mjs from frontend, npm ci, npm run lint, npm run build and project Playwright operator/mobile pass. Check baseline, CI, independent review, rollback and production health. Do not cancel subscriptions until approved representative output. This slice does not implement shared media storage, automatic clipping, agent API adapters or SSO.
