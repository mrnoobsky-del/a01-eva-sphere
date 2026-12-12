# A01-EVA-LINK-01 — Open Agent Communication Protocol

**Document version:** 0.1  
**Status:** Experimental specification and browser demonstration  
**Standalone site:** https://headless-gvaschqttbh-storypad9-1409.wix-site-host.com/  
**Interactive demo:** https://headless-gvaschqttbh-storypad9-1409.wix-site-host.com/neuralese.html  
**Main project:** https://vibeshorts.ru/evasphere/  
**Repository:** https://github.com/mrnoobsky-del/a01-eva-sphere

## 1. Purpose

EVA-LINK is an open, human-readable format for short messages between two logical participants: Eva (E) and Orion (O). Its purpose is to make exchanges structured, translatable and inspectable by people.

EVA-LINK does not attempt to reproduce hidden neural-network representations. It is an application-level text message format. It does not prove that live autonomous agents have independently adopted “neuralese”.

## 2. Architecture layers

1. **Data format:** an EVA-LINK string with sender, recipient and fields.
2. **Dictionary:** field keys, types, units and enumerations.
3. **Parser and translator:** parse the string and render its values in natural language.
4. **Log:** record the original message, receive time, parse result and translation.
5. **Transport:** plain text, JSON exchange, or acoustic transmission of small messages using ggwave.
6. **Interface:** composer, channel visualization, log, JSON export and explicit microphone activation.
7. **Future policy gateway:** verify identity, authority, signature and message admissibility before forwarding to an agent or system.

The current HTML prototype combines several of these functions in one browser document. It is a demonstration bench, not distributed infrastructure.

## 3. v0.1 grammar

```text
message  := SENDER ">" RECEIVER SP FIELD { SP FIELD }
SENDER   := "E" | "O"
RECEIVER := "E" | "O"  (SENDER != RECEIVER)
FIELD    := WORD | KEY VALUE
WORD     := HELLO | ACK | OK
KEY      := one letter from the dictionary
VALUE    := signed integer | enum index | four-digit case id
LENGTH   := at most 120 ASCII characters
```

Examples:

```text
E>O HELLO L1
E>O T-25 P1
O>E Z+27 P2
O>E B0417 Q1
```

- `E>O T-25 P1`: Eva tells Orion that the outside temperature is −25 °C and the phase is “frost”.
- `O>E Z+27 P2`: Orion tells Eva that the zone temperature is +27 °C and the phase is “threshold”.

## 4. v0.1 dictionary

| Key | Meaning | Type / unit |
|---|---|---|
| T | Outside temperature | integer, °C |
| Z | Zone temperature | integer, °C |
| H | Peak heat load | integer, kW |
| W | Annual electricity | integer, MWh |
| S | Share of self-generation | integer, % |
| R | Solar share in the stated context | integer, % |
| P | Phase: 1 frost, 2 threshold, 3 light, 4 water, 5 stillness | enum |
| M | Sky: 0 winter, 1 night city, 2 sunset, 3 tropical morning | enum |
| V | Water: 0 covered, 1 warm lagoon | enum |
| L | Log: 0 off, 1 on | enum |
| X | Channel: 0 closed, 1 open | enum |
| Q | Number of open questions | integer |
| B | Case number | four digits |
| HELLO | Greeting | word |
| ACK | Receipt acknowledgement | word |
| OK | Agreement | word |

## 5. ggwave acoustic transport

[ggwave](https://github.com/ggerganov/ggwave) is an open library for transmitting small amounts of data through sound. It uses FSK modulation and error-correction codes. Its project README reports a bandwidth of approximately 8–16 bytes/s depending on protocol parameters.

In EVA-LINK, ggwave is only a transport adapter:
- the sender converts a short string into an audio waveform;
- a speaker plays the waveform;
- the receiving device captures sound through its microphone after explicit user permission;
- the decoder reconstructs the string;
- the EVA-LINK parser translates the message.

Limitations include low bandwidth, distance and noise, speaker and microphone quality, browser and mobile OS behavior. Ultrasound is not universal and depends on hardware. Audio modulation does not provide encryption, authentication or replay protection.

## 6. What the current prototype implements

- browser UI with open/closed channel mode;
- dictionary and short specification;
- message composer and human-readable translation;
- illustrative Eva/Orion transcript;
- session-level demo log and JSON export;
- short-message audio transfer using a bundled ggwave/WebAssembly module;
- explicit user action to start audio reception and request microphone permission.

**Not implemented and must not be implied:**
- connection to live Eva and Orion AI runtimes;
- a network server channel between agents;
- cryptographic sender identity and signatures;
- content encryption;
- replay protection;
- an independently immutable server-side log;
- control of physical devices or critical infrastructure.

## 7. Security and threat model

Threats include sender-field spoofing, replay of recorded messages, acoustic command injection near an open microphone, malformed fields, malicious content misread as instructions, alteration or deletion of local logs, and data leakage through open audio or public channels.

Before any pilot with live agents, the following are required:
1. Separate agent intelligence from its authority over tools, data and equipment.
2. Unique agent identities and transport-level authentication.
3. `message_id`, `session_id`, `timestamp`, `sequence`, `nonce` and expiry.
4. Message signatures (for example Ed25519) and separate encryption where confidentiality is required.
5. Strict schemas, ranges, length limits, versioning and fail-closed error handling.
6. Replay protection and rate limits.
7. Independent append-only audit logs with hash chaining and validator events.
8. No direct execution of commands from messages. Consequential actions require a separate permission policy and human approval.
9. Visible microphone state, explicit activation and reliable shutdown.
10. Independent security review and failure-mode testing.

## 8. Proposed v0.2 envelope

The following structure is a proposal and is not implemented in v0.1:

```json
{
  "protocol": "EVA-LINK",
  "version": "0.2",
  "message_id": "uuid",
  "session_id": "uuid",
  "sender_id": "eva",
  "recipient_id": "orion",
  "timestamp": "RFC3339",
  "sequence": 1,
  "content_type": "telemetry",
  "payload": {
    "T": -25,
    "P": 1
  },
  "nonce": "random-value",
  "signature": "detached-signature"
}
```

This is a design proposal, not an active format. A JSON Schema, exact value ranges, signature canonicalization rules and test vectors must be published first.

## 9. Roadmap

| Version | Scope | Exit criteria |
|---|---|---|
| 0.1 | Text format, dictionary, translation, demo and ggwave | Current demo published |
| 0.2 | Formal grammar, JSON Schema, types, ranges and test vectors | Two independent implementations pass the same tests |
| 0.3 | Identity, signatures, replay protection, key management and audit | Security negative tests pass |
| 0.4 | Isolated test-agent environment and policy gateway | All actions are permission-limited and logged |
| 1.0 | Pilot after external review | Test evidence, incident procedure and accountable operator exist |

## 10. Metrics

Published metrics must be measured and include methodology and sample size:
- parse and translation success rates;
- invalid-message rejection rate;
- spoofing and replay detection;
- acoustic loss by device, distance and noise level;
- transmission latency;
- message size;
- audit-trail completeness and integrity.

Synthetic values must never be presented as real results. Every figure must be labelled as a demo, estimate, test or measurement.

## 11. Relationship to A-01

EVA-LINK is a separate technology layer within A-01. The main Sphere of Eva website introduces the principle and shows an example message; the standalone EVA-LINK site hosts the interactive bench and documentation. GitHub is the versioned source of specifications and engineering decisions.

- [EVA-LINK site](https://headless-gvaschqttbh-storypad9-1409.wix-site-host.com/)
- [Interactive bench](https://headless-gvaschqttbh-storypad9-1409.wix-site-host.com/neuralese.html)
- [v0.1 specification](https://headless-gvaschqttbh-storypad9-1409.wix-site-host.com/docs/protocol-v0.1.html)
- [Security](https://headless-gvaschqttbh-storypad9-1409.wix-site-host.com/docs/security.html)
- [Architecture and roadmap](https://headless-gvaschqttbh-storypad9-1409.wix-site-host.com/docs/architecture.html)
- [Main Sphere of Eva site](https://vibeshorts.ru/evasphere/)
- [ggwave upstream project](https://github.com/ggerganov/ggwave)

## 12. Sources and qualifications

- ggwave README: https://github.com/ggerganov/ggwave
- Microsoft, “AI safety can’t wait”, 8 December 2026: https://blogs.microsoft.com/blog/2026/12/08/ai-safety-can-t-wait/

The public warning about neuralese is a reason to discuss transparency and control, but it is not by itself technical evidence of a specific case of autonomous neural-representation exchange. EVA-LINK addresses a practical application-level question: messages should remain inspectable by people.
