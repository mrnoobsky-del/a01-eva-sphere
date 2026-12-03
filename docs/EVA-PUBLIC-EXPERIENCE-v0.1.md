# EVA Public Experience v0.1 — release specification

**Release:** A-01 v4.12.0 · **3D scene baseline:** A-01 v4.11.3 · **Status:** companion application; source is in the integration branch.

## Purpose

A public-facing entry layer for Eva and the A-01 project. It presents a familiar personal-assistant workspace: conversation, tasks, activity and a context area. The engineering 3D Explorer remains separate and is linked directly.

## Languages

- Русский (ru)
- English (en)
- 简体中文 (zh)

The language selector changes interface strings and the document lang attribute. User messages are not automatically translated in the browser. The selected response language is passed to the agent as locale.

## Machine-readable protocol

A “language for neural networks” is implemented as a versioned JSON contract, not another natural language. Clients and agents exchange explicit fields, types, constraints and statuses.

- Schema: `schemas/eva-agent-message-v0.1.schema.json`
- Protocol identifier: `eva-agent/0.1`
- Request: `protocol`, `source`, `locale`, `message`
- Response: `protocol`, `status`, `reply`; optional `conversation_id`, `request_id`, `events`
- Task events use typed statuses and timestamps.

JSON Schema validates structure; it does not guarantee that any model understands intent without suitable instructions and context.

## Cloudflare Worker

The public page contains no secrets. The Worker URL must only be configured after verifying the deployed route, CORS policy and request body against the actual Worker code. The endpoint is intentionally not enabled yet: the deployed Worker source and its real contract are not present in this repository, so no route is guessed.

Target request after Worker alignment:

```json
{
  "protocol": "eva-agent/0.1",
  "source": "eva-sphere-public",
  "locale": "en",
  "message": "Tell me about A-01"
}
```

Target response:

```json
{
  "protocol": "eva-agent/0.1",
  "status": "ok",
  "reply": "A-01 is a human-centred infrastructure project."
}
```

This is the target integration contract, not a claim about the current Worker API. The Cloudflare source must be reviewed and either aligned or supported through a compatible Worker-side adapter before enabling the client.

## Truthful state reporting

- Tasks and activity in the current HTML are interface examples.
- Memory is not persisted or synchronized by this HTML.
- Real tasks, memory and events require server-side implementation.
- The interface must not claim work is running unless the server confirms it.
- Actions affecting publication, finance, infrastructure or user rights require explicit approval.

## A-01 preservation

The primary Three.js r185 v4.11.3 scene is not replaced by this companion interface. The public workspace links to the existing primary build. A GitHub commit does not automatically deploy Wix or uCoz.

## Acceptance gates before enabling the Worker

- [ ] Review the Cloudflare Worker source and actual URL/route.
- [ ] Restrict CORS to trusted origins.
- [ ] Verify body-size limits, timeout, rate limiting and error handling.
- [ ] Keep secrets out of browser code.
- [ ] Verify ru/en/zh and locale continuity in conversations.
- [ ] Verify real task/activity events and remove demo records.
- [ ] Test desktop, mobile and prefers-reduced-motion.
