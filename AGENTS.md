# A-01 Repository Guide for AI Coding Agents

## Canonical project
- Repository: `mrnoobsky-del/a01-eva-sphere`
- Primary branch: `main`
- Project: A-01 / EVA SPHERE — Energy, Intelligence, Life.
- Public project statement: the Sphere is a developing concept and digital-twin project; do not describe the physical facility as built or operational.

## Current primary digital twin
- Primary HTML: `digital-twin/eva-sphere-a01-v4113-eva-welcome-guided-experience.html`
- Baseline: A-01 v4.11.3, Three.js r185.
- Preserve the current primary scene, camera, object interaction, welcome flow and responsive panels unless a task explicitly requires a reviewed change.
- Do not replace the engine or rewrite the primary scene merely to add a public-facing interface.
- Historical builds are preserved; do not overwrite archived release snapshots.

## EVA Public Experience v4.12.0
- Companion UI: `digital-twin/eva-sphere-public-experience-v0.1.html`
- It is a public entry layer, not a replacement for the engineering Explorer.
- Supported interface locales: `ru`, `en`, `zh` (Simplified Chinese).
- Agent message contract: `schemas/eva-agent-message-v0.1.schema.json`.
- Protocol identifier: `eva-agent/0.1`.
- The tasks, activity feed and memory panel are examples until backed by verified server data.
- Never claim a task is running or complete unless the backend confirms it.

## Cloudflare Worker boundary
- Eva's deployed Worker is maintained outside this repository in Cloudflare.
- Do not invent its endpoint path, request fields, response fields, authentication or CORS policy.
- Review the actual deployed Worker source before enabling the public client.
- Keep API tokens, credentials, KV secrets and private configuration out of HTML, JSON, docs and commits.
- Prefer Worker-side compatibility adapters when the deployed API differs from the versioned public contract.
- The browser must not receive privileged credentials.

## AI / machine-readable integration
- Use the JSON Schema for validation; do not treat natural-language translations as an API contract.
- Keep protocol versions explicit and backward compatibility deliberate.
- Use typed task/activity events, explicit statuses and timestamps.
- Any action affecting finance, publication, critical infrastructure, safety or user rights requires human approval.

## Localization
- Keep RU, EN and Simplified Chinese feature documentation aligned.
- UI language is independent of the agent protocol; pass the selected locale explicitly.
- Do not silently omit or machine-translate safety, status or consent wording.

## Release and validation
- GitHub commits do not automatically deploy Wix or uCoz.
- Distinguish source checks from browser/WebGL/device acceptance.
- Do not claim FPS, reliability, physical availability or operational status without measurements/evidence.
- Never commit secrets, personal data or private messages.
