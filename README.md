# A-01 — Build · Measure · Explain · Share

**Project-wide principle:** build technology, measure outcomes, explain the value, and share knowledge with the world.

- [Стандарт v1.0 — RU](docs/A01-BUILD-MEASURE-EXPLAIN-SHARE-STANDARD-v1.0_RU.md)
- [Standard v1.0 — EN](docs/A01-BUILD-MEASURE-EXPLAIN-SHARE-STANDARD-v1.0.md)
- [Public bilingual explainer](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/build-measure-explain-share.html)
- [EVA-LINK protocol and security specification](docs/A01-EVA-LINK-AGENT-PROTOCOL-v0.1.md) · [Standalone EVA-LINK site](https://headless-gvaschqttbh-storypad9-1409.wix-site-host.com/)

Every significant development should document its problem, architecture, maturity, evidence, limitations, human impact, sources and next verifiable milestone. Concepts, simulations, prototypes, tests, measurements and deployments must be labelled distinctly.

---

# A-01 — The Sphere of Eva

**Energy · Intelligence · Life**

A-01 is an open project record for a long-term vision: a resilient, human-centred environment combining architecture, energy systems, digital infrastructure, knowledge preservation and AI-assisted services.

> A-01 is not a claim that the Sphere already exists. It is an open record of the work, research and design exploration toward something we hope to bring into reality.

<p align="center">
  <img src="media/founder-alexander-ponomarev.webp" alt="Portrait of Alexander Ponomarev, founder of A-01" width="220">
</p>

**Project website:** https://vibeshorts.ru/evasphere/  
**Published A-01 site (Wix):** https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/  
**Eva Sphere workspace:** https://evasphere.usite.pro/  
**Source code and project documentation:** https://github.com/mrnoobsky-del/a01-eva-sphere  
**Support the project:** [Voluntary contribution](https://yoomoney.ru/to/410015357551847)

**Languages:** [English](README.md) · [Русский](README_RU.md) · [简体中文](README_ZH.md)

## Primary digital build — A-01 v4.14.2 / Public Experience 9.8

- [Project changelog](CHANGELOG.md) · [Russian changelog](CHANGELOG_RU.md)
- [Public Experience 9.8 source](digital-twin/eva-sphere-public-experience-9.html)
- [Public Experience 9.8 release notes (EN)](releases/v9.8/RELEASE-NOTES.md) · [RU](releases/v9.8/RELEASE-NOTES_RU.md)
- [Responsive navigation specification (EN)](docs/A01-PUBLIC-EXPERIENCE-RESPONSIVE-NAVIGATION-v1.0.md) · [RU](docs/A01-PUBLIC-EXPERIENCE-RESPONSIVE-NAVIGATION-v1.0_RU.md)
- [Public Experience + 3D integration specification (EN)](docs/A01-PUBLIC-EXPERIENCE-AND-3D-INTEGRATION-v1.0.md) · [RU](docs/A01-PUBLIC-EXPERIENCE-AND-3D-INTEGRATION-v1.0_RU.md)
- [Direct-entry 3D twin v4.14.2](digital-twin/model.html)
- [OPEN NUTRITION CHALLENGE charter](docs/ONC-CHALLENGE-CHARTER-v0.1_RU.md)
- [ONC public site](https://headless-gmtoiwnbaoz-storypad9-1409.wix-site-host.com/)
- [A-01 published site](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/)

The GitHub primary landing source is now Public Experience 9.8. Its header keeps the Overview / Levels switcher on one row; at 1020–1199 CSS px the long section navigation collapses into the menu. The public landing contains the project story, first-visit journey, nutrition challenge, systems, status and documentation. Its central model section expands the complete A-01 v4.14.2 workspace only when requested.

The landing and model remain separate, cacheable HTML documents in the published site. The full Three.js r185 application loads on demand in a same-site iframe with `loading="lazy"`; the embed-specific `?embed=1` flag suppresses the duplicate cinematic welcome overlay. Direct visits to `/model.html` retain the cinematic arrival and the replay control remains available in settings. The 3D scene, responsive navigation rail, desktop context panel, mobile sheet, level navigation, object inspection, appearance controls and Eva chat remain in the model application.

The source update is committed to GitHub `main`. The currently published Wix landing remains v9.7 until the updated HTML is separately deployed; GitHub commits do not automatically publish to Wix or uCoz. Manual pointer/touch and device-performance acceptance remains required; no FPS result is claimed. The uCoz page at https://vibeshorts.ru/evasphere/ still needs separate synchronization.

## Project status

A-01 is a developing concept and digital-twin project. Some interface elements and documentation prototypes exist as software; the physical complex and its infrastructure are not represented as built or operational.

| Area | Status |
|---|---|
| A-01 digital workspace | Prototype / development |
| Project book and documentation | Working documents; evolving |
| Architectural complex | Concept |
| Energy and engineering systems | Research and preliminary concepts |
| EVA CARE and AI services | Vision / development direction |
| Autonomous infrastructure | Long-term concept; requires human governance |

## EVA FACE — real-time neural face renderer

- [Architecture and integration plan (RU)](docs/EVA-FACE-REALTIME-NEURAL-RENDERER-v0.1_RU.md)
- [AvatarZ runtime bridge v0.2 (RU)](docs/EVA-FACE-AVATARZ-RUNTIME-BRIDGE-v0.2_RU.md)
- [Motion output contract](docs/EVA-FACE-MOTION-CONTRACT-v0.1.json)
- [QA report 0.9.1 (RU)](docs/EVA-FACE-QA-0.9.1_RU.md) · [Changelog](docs/EVA-FACE-CHANGELOG-0.9.1_RU.md)
- [Runtime bridge source](digital-twin/eva-face/eva-avatarz-motion-bridge.js)
- [AvatarZ upstream](https://github.com/payner35/avatarz)

EVA FACE separates intent generation from face rendering. The current 0.9.1 bridge is an experimental adapter for AvatarZ's concrete GLB/Splat renderers. It is not yet a visually accepted production integration; the 2D face remains the fallback. A rights-cleared Eva head asset, real-browser visual tests, latency/FPS and mobile acceptance are still required.

## Brand identity

- [Eva Sphere Brand Book v1.1 (Russian)](brand/A01-BRAND-BOOK_RU.md)
- [Previous Brand Book v1.0 archive](brand/archive/A01-BRAND-BOOK_RU_v1.0.md)

The brand platform is centred on human time, freedom of choice and a clear distinction between concept, prototype and verified implementation.

## Principles

- **Human-centred by design.** Technology should support people, dignity and access.
- **Continuity beyond one founder.** Knowledge, governance and succession should allow the project to outlive its originator.
- **No single point of dependency.** Plan for portability, backups, human fallback and resilience across vendors and technologies.
- **Accountable autonomy.** Human oversight is required for finance, critical infrastructure, safety and decisions affecting people's rights.
- **Honest status reporting.** Distinguish prototypes, concepts, research, planned work and verified real-world deployments.
- **Care is not a substitute for people.** EVA CARE should help people reach human support and qualified services, not replace them.

## Repository map

- `README.md` — project overview in English.
- `README_RU.md` — project overview in Russian.
- `docs/` — project principles, status definitions and documentation index.
- `architecture/` — architectural and engineering concept notes.
- `digital-twin/` — digital workspace snapshots.
- `media/` — visual material and credits.
- `releases/` — versioned project files.

## Production cooperation — Biysk and regional suppliers

- [Production cooperation page](digital-twin/production-cooperation.html)
- [A01-SUPPLY-01 research and supplier qualification register (RU)](docs/A01-SUPPLY-01-biysk-production-cooperation-v0.1.md)

A-01 is planned around external manufacturing partners rather than an owned factory. Biysk manufacturers may cover selected composite, metalworking, concrete, fire-protection and heat-engineering packages; unconfirmed capabilities are sourced regionally or federally. Public product descriptions do not prove available capacity, price, lead time or qualification.

## Mobile energy modules — A01-ENERGY-04

- [Open the Wix concept page](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/mobile-energy-docking.html)
- [Full engineering concept note](docs/A01-ENERGY-04-mobile-energy-dolka-v0.1.md)
- [Source HTML page](digital-twin/mobile-energy-docking.html)

The concept studies selected unoccupied technical modules moving through a floor-level vestibule to an exterior charging dock, then returning for controlled bidirectional energy exchange with the A-01 microgrid. It does not make every module mobile and does not replace stationary supply or central reserve. Mechanical design, mass, battery capacity, power, fire strategy and structural interfaces remain uncalculated.

## Mobile energy network and battery-dock safety

- [Open the Wix overview](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/mobile-energy-network.html)
- [A01-MOBILITY-01 — mobile energy vehicle and service network](docs/A01-MOBILITY-01-mobile-energy-service-network-v0.1.md)
- [A01-FIRE-ESS-01 — battery module, vestibule and dock fire strategy](docs/A01-FIRE-ESS-01-battery-dock-fire-safety-v0.1.md)
- [Public fire-concept page](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/battery-dock-fire-safety.html)

A-01 studies three separate products: a mobile energy service van, a passenger electric vehicle and a dedicated mobile energy-storage unit. The Sphere's vestibule is not described as a chamber that can contain any explosion; the vestibule, battery compartment and outdoor dock are separate design subsystems. Local demand, equipment, permits and economics remain unverified.

## MODNET — portable modules and dock-slot exchange

- [Open the MODNET overview on Wix](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/modular-dock-exchange-network.html)
- [A01-MODNET-01 — modular dock and exchange network](docs/A01-MODNET-01-modular-dock-exchange-network-v0.1.md)
- [Module passport template](templates/module-passport-template-v0.1.csv)
- [Dock-slot register template](templates/dock-slot-register-template-v0.1.csv)
- [Overview HTML source](digital-twin/modular-dock-exchange-network.html)

MODNET separates four assets: the module, the dock slot, the transport carrier and the digital network. A customer may own a module and book a compatible slot for a short period; after safe removal, another compatible module may occupy it. Road movement is treated as cargo/swap-body transport, not as carrying people inside an operating module. Dimensions, approvals, rates and the legal model remain unapproved.

## EVA SnowFlow — winter road infrastructure

- [Package overview and status (RU)](docs/A01-SNOW-00-EVA-SNOWFLOW-PACKAGE-v0.1_RU.md)
- [Surface geometry and beveled profiles (RU)](docs/A01-SNOW-02-SURFACE-GEOMETRY-DRAINAGE-v0.1_RU.md)
- [Thermal, hydronic and drainage basis (RU)](docs/A01-SNOW-03-THERMAL-HYDRAULIC-BASIS-v0.1_RU.md)
- [Sensors, control and safety (RU)](docs/A01-SNOW-04-SENSORS-CONTROL-SAFETY-v0.1_RU.md)
- [Open-source toolchain review (RU)](docs/A01-SNOW-05-OPEN-SOURCE-TOOLCHAIN-v0.1_RU.md)
- [Validation and test plan (RU)](docs/A01-SNOW-06-VALIDATION-PLAN-v0.1_RU.md)

SnowFlow is a pre-design concept. No physical pavement system is claimed to be built, calculated, commissioned or tested.

## EVA Sphere Retail Campus — v0.2 concept

The retail-site concept now includes protected parking, a pedestrian promenade, a central resting square, landscape, seasonal services and the climate-responsive Smart Sky system.

- [Russian product brief v0.2](docs/A01-PARK-00-EVA-SPHERE-PARK-PRODUCT-BRIEF-v0.2_RU.md)
- [Retail Campus masterplan](docs/A01-PARK-05-RETAIL-CAMPUS-MASTERPLAN-v0.2_RU.md)
- [Retail Commons visitor experience](docs/A01-PARK-06-RETAIL-COMMONS-EXPERIENCE-v0.2_RU.md)

The concept is a pre-design study. It does not claim a built, approved or validated project.

## Archived digital-twin and performance resources

**Performance programme:** [A-01 performance notes](performance/README.md) · [Browser baseline recorder](performance/baseline-recorder.js) · [Benchmark report template](performance/BENCHMARK-REPORT-TEMPLATE_RU.md)

- **Archived A-01 v4.9.4 snapshot (not primary):** [Open the historical HTML build](digital-twin/eva-sphere-a01-v494-resource-loop.html)
- [v4.9.4 Russian documentation](digital-twin/README_RU_v494.md) · [Changelog](digital-twin/CHANGELOG_v494.md) · [Release notes](releases/v4.9.4/RELEASE-NOTES_RU.md)
- [EVA Resource Loop — scenario resource-balance model](docs/A01-RESOURCE-LOOP-DIGITAL-TWIN-v0.1_RU.md)
- [GitHub analogue and license review](docs/OPEN-SOURCE-ANALOGUES-REVIEW-v0.1_RU.md)
- [Preserved v4.9.3 scene snapshot](digital-twin/eva-sphere-a01-v493-120hz-unobstructed-study.html)
- [Preserved earlier v4.9.0 build](digital-twin/eva-sphere-a01-v490-wix-preview.html)

The historical v4.9.4 snapshot retains the earlier Three.js scene and adds EVA Resource Loop, a local illustrative scenario model for water, food, electricity and reserve comparisons. It is not the current primary build. It is not connected to sensors, telemetry or building controls. Scenario inputs are not measured or calibrated. 120 Hz remains a target for compatible hardware, not a verified frame-rate result. The physical Sphere remains a concept, not a built facility. GitHub publication does not automatically deploy to Wix or uCoz; each destination is updated separately.


## Founder

**Alexander Ponomarev** — founder, originator of the idea and conceptual direction of A-01.

The founder's authorship of the original concept is distinct from the work of future architects, engineers, researchers, developers and contributors. Contributions should be credited accurately.

## Safety, engineering and governance

All engineering values and system descriptions in this repository are preliminary concepts unless explicitly identified otherwise. They are not construction documents, certified engineering calculations, expert opinions, permits or proof of safety. Real-world implementation requires qualified professionals, site-specific studies, regulatory review, independent verification and appropriate human governance.

AI systems must not have unchecked authority over critical infrastructure, finances, emergency response or rights-impacting decisions.

## Contributing

Ideas, corrections, research references and thoughtful discussion are welcome. Before proposing implementation details, please distinguish evidence from assumptions and identify safety, accessibility, privacy, environmental and maintenance implications.

No contribution should include credentials, API keys, personal data, private messages or production secrets.

## Visual system — Aperture-inspired / Eva Identity

- [A-01 EVA Visual System v0.1 (RU)](docs/A01-EVA-VISUAL-SYSTEM-v0.1_RU.md)

Defines the CLEAN / ENGINEERING / LIVING visual modes and EVA EYES LAB as the first implementation target. Portal 2 / Aperture is an inspiration reference only; Valve branding and protected assets are not copied.

## 3D Asset Lab and Partner Proposal

- [Open Asset Lab on Wix](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/a01-asset-lab.html)
- [A-01 Asset Lab source](digital-twin/a01-asset-lab.html)
- [Asset Lab v0.1 usage guide (RU)](digital-twin/README_ASSET_LAB_v01.md)
- [Open Commons Sponsorship page on Wix](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/a01-open-commons-sponsorship.html)
- [Partner page source](digital-twin/a01-open-commons-sponsorship.html)
- [Sketchfab asset register and integration plan (RU)](docs/A01-SKETCHFAB-ASSET-AND-IMPLEMENTATION-REGISTER-v0.1_RU.md)
- [A-01 Asset Report JSON Schema](schemas/a01-asset-report-v0.1.schema.json)

The Asset Lab inspects user-selected models locally in the browser; it does not download Sketchfab assets or upload model files to A-01 servers.

## Licensing and A-01 Open Commons Sponsorship

No general open-source license is granted in this initial publication. Unless a separate license is added, the source and documentation remain subject to the default copyright rules. You may view and discuss this repository on GitHub; do not assume permission to reuse, modify or redistribute its contents.

A-01 is exploring a sponsorship model in which one anchor partner legally secures lifetime housing and full food provision for the founder. Once the obligations are contractually secured and third-party rights have been audited, a defined set of original A-01 materials could be released under standard public licenses for everyone. This is a proposal, not an active license or signed agreement.

- [Current rights status (RU)](RIGHTS-STATUS_RU.md)
- [A-01 Open Commons Sponsorship proposal (RU)](docs/A01-LIFETIME-SUPPORT-OPEN-RELEASE-PROPOSAL-v0.1_RU.md)
- [Sketchfab asset and implementation register (RU)](docs/A01-SKETCHFAB-ASSET-AND-IMPLEMENTATION-REGISTER-v0.1_RU.md)

## Contact and updates

Project website: https://vibeshorts.ru/evasphere/  
Eva Sphere workspace: https://evasphere.usite.pro/

The repository is a public development record. Project status may change; check the dated release notes before relying on any implementation detail.

## Preserved architecture foundation — A-01 v4.0.0

- **Open the primary HTML build:** [A-01 v4.0.0](digital-twin/eva-sphere-a01-v400-primary-architecture-baseline.html)
- [Russian documentation](digital-twin/README_RU_v400.md) · [English documentation](digital-twin/README_v400.md) · [Changelog](digital-twin/CHANGELOG_v400.md)
- [Architecture note](architecture/A01-V400-PRIMARY-ARCHITECTURE-BASELINE_RU.md) · [Release notes](releases/v4.0.0/RELEASE-NOTES_RU.md)

v4.0.0 is the repository's primary integrated digital-twin build. Earlier v3.x and v2.x snapshots remain preserved as historical or companion versions. The build has passed static source checks; browser/WebGL visual acceptance and engineering validation remain open. The live uCoz page still reports v3.1.6 as of 22 November 2026, and GitHub does not deploy to uCoz automatically.

## Integrated digital twin A-01 v3.5.0 — atrium acoustics and viewing galleries

- [Open v3.5.0 integrated digital twin](digital-twin/eva-sphere-a01-v350-acoustics-atrium.html)
- [Russian v3.5.0 documentation](digital-twin/README_RU_v350.md) · [Changelog](digital-twin/CHANGELOG_v350.md) · [Release notes](releases/v3.5.0/RELEASE-NOTES.md)

v3.5.0 extends the v3.4.0 integrated scene with 24 viewing bays across L01–L04, two seating tiers, accessible viewing positions, visual sightline references, 40 distributed speaker nodes, four main arrays, eight acoustic islands, five logical sound zones and four sound modes. A responsive 2D fallback remains available when WebGL cannot be created. Scene units are not calibrated to metres; physical, acoustic and code checks remain outstanding.

## Integrated A-01 digital twin v3.4.0

- [Open v3.4.0 — main digital twin with integrated shell engineering node](digital-twin/eva-sphere-a01-v340-integrated-shell-engineering.html)
- [Integration notes](digital-twin/README_RU_v340.md) · [Change log](digital-twin/CHANGELOG_v340.md)
- [Release notes](releases/v3.4.0/RELEASE-NOTES.md)

v3.4.0 combines the main v3.1.2 digital twin with the v3.3.0 shell engineering module. The service node opens from the selected outer-shell cassette's object card. Its selector synchronizes with the main model's 144 cassette records, and a separate action runs the existing 3D movement animation for that same cassette. The v3.1.2 and v3.3.0 sources remain preserved. This is an experimental integration line; publishing to GitHub does not automatically deploy to the uCoz website.

## Serviceable shell engineering module — A-01 v3.3.0

- [Open standalone HTML prototype](releases/v3.3.0/eva-sphere-a01-v3.3.0-shell-pressure-antiicing.html)
- [English release notes](releases/v3.3.0/RELEASE-NOTES.md) · [Русские заметки](releases/v3.3.0/RELEASE-NOTES_RU.md)

A separate, browser-tested concept module for the A01-L03-D01 shell-service node. It includes a 144-cassette selector, a nine-state service cycle, gradual service-chamber pressure balancing in both directions, interlocks for both pressure boundaries, fail-closed behaviour and an illustrative weather-driven anti-icing heuristic. It uses inline SVG/CSS/JavaScript and does not require WebGL. This is not a construction design or a real equipment controller. It does not supersede the main v2.1.0 baseline or the v3.1.2 integrated workspace line, and it has not been deployed to the public uCoz site.

## Community development and additional Spheres

- [Contribution guide](CONTRIBUTING.md)
- [Community Sphere registry and template](spheres/README.md)
- [A-01 v2.0.27 modular-shell research snapshot](releases/v2.0.27/RELEASE-NOTES.md)
- [Modular systems research brief](architecture/modular-systems-research-v0.1.md)

We welcome evidence-backed ideas, technical reviews, test reports and independent Sphere proposals. A community Sphere is recorded as its own project; the current digital-twin viewer does not yet dynamically load community manifests. The registry and template are the first step toward a future multi-Sphere catalogue. See the contribution guide for the current process and licensing status.


## A-01 Floor and Ceiling Engineering

- [Interactive Floor & Ceiling Engineering v0.1 module](engineering/a01-floor-ceiling-engineering-v0.1.html)
- [Engineering note and verification gates](architecture/A01-FLOOR-CEILING-ENGINEERING-v0.1.md)

The module explores layered floor, structural slab/beam, service-plenum, acoustic and lower-ceiling concepts across L00–L04. It includes separate scenarios for wet rooms, a green terrace, the atrium gallery, ground-contact floors and the upper level beneath the dome. Editable thicknesses are demonstration placeholders, not design dimensions. The digital-twin scene units remain uncalibrated in metres.

## A-01 Sphere Standard

- [A-01 Sphere Standard v0.1](standards/A01-SPHERE-STANDARD-v0.1.md)
- [Sphere manifest JSON Schema](schemas/sphere-manifest.schema.json)
- [Component and asset JSON Schema](schemas/component-record.schema.json)
- [Component, fastener and material registers](templates/)

The standard is a project-specific information model, not a building code or construction approval. It references IFC, IDS and ISO information-management/product-data standards while keeping each Sphere site-specific.


## Parametric exterior cassette geometry

- [A-01 cassette geometry methodology v0.1](architecture/A01-CAS-PANEL-GEOMETRY-v0.1.md)
- [Parametric geometry files and generated 144-panel layout](geometry/README.md)
- [Cassette layout generator](tools/generate-cassette-layout.mjs)

The layout is derived from the digital-twin dome parameters, uses uncalibrated model units and is not a fabrication or structural design.


## A-01 LUNA — lunar habitat research

- [A-01 LUNA concept brief (English)](lunar/README.md)
- [Концептуальная записка A-01 LUNA (русский)](lunar/README_RU.md)
- [A-01 LUNA 概念说明（简体中文）](lunar/README_ZH.md)

A-01 LUNA is a separate research concept for a robotically deployed and serviceable regolith-protection system around a standard lunar habitat module. It is not a NASA design or endorsement. The brief records the NASA Moon Base Challenge student eligibility and authorship rules, the proposed engineering scope, and the evidence still required. A GitHub publication is not an official competition entry.


## Integrated digital twin A-01 v3.6.0 — AIR-01 autonomous atmosphere

- [Open v3.6.0 3D model](digital-twin/eva-sphere-a01-v360-air-01-life-support.html)
- [English documentation](digital-twin/README_v360.md) · [Русская документация](digital-twin/README_RU_v360.md) · [简体中文说明](digital-twin/README_ZH_v360.md)
- [AIR-01 engineering concept](lunar/air-01/README.md)

v3.6.0 adds the AIR-01 lunar atmosphere subsystem as a selectable 3D engineering object: external MRE resource processing, clean ECLSS equipment, gas conditioning, storage, and separate O₂ / CO₂-return / water distribution paths. The scene includes four display modes and the preliminary four-person mass-balance figures. It is a visual software concept only; there is no live equipment or telemetry, no calibrated geometry, and no physical or safety validation. JavaScript syntax parsing passed; a live WebGL browser walk-through remains outstanding.

## A-01 Universal Accessibility & Family Comfort

- [Universal Accessibility & Family Comfort Standard v0.1 (English)](standards/A01-UNIVERSAL-ACCESSIBILITY-v0.1.en.md)
- [Русская версия](standards/A01-UNIVERSAL-ACCESSIBILITY-v0.1.md) · [简体中文版](standards/A01-UNIVERSAL-ACCESSIBILITY-v0.1.zh.md)

The document covers continuous step-free routes across all levels, lifts and escalators, universal toilets and showers, family care rooms, wayfinding, sensory comfort, operations and evacuation. Regulatory dimensions are listed as reference minima where applicable; this project standard is not construction documentation or proof of compliance.

## Integrated digital twin A-01 v3.7.0 — Human Comfort Engineering

- [Open v3.7.0](digital-twin/eva-sphere-a01-v370-human-comfort-engineering.html)
- [Русская документация](digital-twin/README_RU_v370.md) · [English documentation](digital-twin/README_v370.md) · [简体中文说明](digital-twin/README_ZH_v370.md)
- [Changelog](digital-twin/CHANGELOG_v370.md) · [Engineering note](architecture/A01-HUMAN-COMFORT-ENGINEERING-v0.1.md)

v3.7.0 preserves v3.6.0 with AIR-01 and adds a Comfort entry to the integrated navigation. The embedded workspace covers step-free circulation, lifts and supplementary escalators, universal toilets and showers, family care, separated water/waste streams, floor/ceiling concepts and evacuation. Its vertical section is an interactive SVG schematic, not new Three.js spatial geometry; calculations, scale calibration and real-equipment validation remain outstanding. The v3.6.0 source remains preserved separately.


## A-01 v3.8.0 — standalone companion research module

- [Open interactive 3D blockout](digital-twin/eva-sphere-a01-v380-axiom-inspired-interior-blockout.html)
- [Russian](digital-twin/README_RU_v380.md) · [English](digital-twin/README_v380.md) · [简体中文](digital-twin/README_ZH_v380.md) · [Changelog](digital-twin/CHANGELOG_v380.md)
- [Architectural study](architecture/A01-AXIOM-INTERIOR-BLOCKOUT-v0.1.md)

A standalone Three.js companion scene for the v3.7.0 digital twin. It explores a central atrium, ring galleries, public/residential/family zones, bridges, illustrative lift shafts and service routes. This module is linked from the digital-twin index but is not merged into the v3.7.0 main scene. Scene units are uncalibrated; no engineering or safety calculations are claimed.


## A-01 X v0.3.0 — Sphere Intelligence and Human Wellbeing

- [Release overview (EN)](releases/a01-x-v0.3.0/README.md) · [RU](releases/a01-x-v0.3.0/README_RU.md) · [简体中文](releases/a01-x-v0.3.0/README_ZH.md)
- [Riddle-driven design method](releases/a01-x-v0.3.0/DESIGN-METHOD.md) · [Sphere Intelligence specification](releases/a01-x-v0.3.0/SPHERE-INTELLIGENCE-SPEC.md) · [13-hour test protocol](releases/a01-x-v0.3.0/13-HOUR-TEST.md)
- [References and standards](releases/a01-x-v0.3.0/REFERENCES.md) · [Riddle JSON Schema](releases/a01-x-v0.3.0/riddle.schema.json) · [Release notes](releases/a01-x-v0.3.0/RELEASE-NOTES.md)

v0.3.0 is a documentation-only research specification. It defines how the Sphere should reduce avoidable human burden and support recovery; it does not connect real building equipment or prove 13-hour comfort.


## A-01 X — Sensory Bridge: Living Perception Loop v0.2

- [Release v0.2 (EN)](releases/a01-x-sensory-bridge-v0.2/README.md) · [RU](releases/a01-x-sensory-bridge-v0.2/README_RU.md) · [简体中文](releases/a01-x-sensory-bridge-v0.2/README_ZH.md)
- [Living Perception Loop architecture (RU)](architecture/A01-X-LIVING-PERCEPTION-LOOP-v0.2.md)
- [Observation JSON Schema](schemas/a01-x-sensory-observation-v0.2.schema.json) · [example](schemas/a01-x-sensory-observation-v0.2.example.json)
- [Perception event JSON Schema](schemas/a01-x-perception-event-v0.2.schema.json) · [event-chain example](schemas/a01-x-perception-event-v0.2.example.json)
- [Previous v0.1 architecture](architecture/A01-X-SENSORY-BRIDGE-v0.1.md)

v0.2 defines typed sensor packets, body/room frame mapping, time synchronization, separate media permissions and a traceable observation-to-verification event trail. This is a documentation release; no physical Android-01 runtime or sensory endpoint is connected.

## A-01 Olfactory Environment / Aroma Atlas

- [A-01 Olfactory Environment — English design brief](docs/A01-OLF-01-OLFACTORY-ENVIRONMENT-v0.1.md)
- [A-01 Olfactory Environment — Russian strategy](docs/A01-OLF-01-OLFACTORY-ENVIRONMENT-v0.1_RU.md)
- [A-01 Aroma Atlas — mood and space profiles (RU)](docs/A01-OLF-02-AROMA-ATLAS-MOOD-PROFILES-v0.1_RU.md)
- [Room-by-room scent policy register (CSV)](docs/A01-OLF-04-SPACE-ZONE-REGISTER-v0.1_RU.csv)
- [Interactive Aroma Atlas prototype](digital-twin/a01-olfactory-atlas.html)

A-01 uses a fragrance-free default in shared spaces. Mood-led exploration may change lighting, acoustics, material and planting recommendations; intentional scent is limited to an opt-in, isolated personal-sample concept. No scenting hardware is connected.

## Public repository and project citation

The canonical public source repository is [mrnoobsky-del/a01-eva-sphere](https://github.com/mrnoobsky-del/a01-eva-sphere). See [repository discoverability and indexing notes](docs/A01-PUBLIC-REPOSITORY-DISCOVERABILITY_RU.md) and [CITATION.cff](CITATION.cff).



## Reusable 3D platform — A-01 3D Platform v0.1

A reusable runtime scaffold is being developed alongside the primary A-01 digital twin. It is intended to support future architectural and engineering scenes without replacing the existing Sphere build.

- [Platform overview (RU)](platform/README_RU.md)
- [Architecture (RU)](platform/docs/ARCHITECTURE_RU.md)
- [API (RU)](platform/docs/API_RU.md)
- [Roadmap (RU)](platform/docs/ROADMAP_RU.md)

The current release is an initial scaffold, not yet the extracted production engine. Browser/WebGL and device acceptance remain pending.


## EVA FACE — Real-Time Neural Renderer

The EVA FACE work separates the motion/interaction engine from the real-time face renderer. The first renderer candidate is AvatarZ, pending an explicit external-motion extension, a rights-cleared Eva head asset, and browser/device QA.

- [Real-time neural renderer architecture (RU)](docs/EVA-FACE-REALTIME-NEURAL-RENDERER-v0.1_RU.md)
- [Motion output contract (JSON)](docs/EVA-FACE-MOTION-CONTRACT-v0.1.json)
- [AvatarZ adoption decision v0.2 (RU)](docs/AVATARZ-ADOPTION-DECISION-v0.2_RU.md)
- [EVA FACE 0.9.0 change log](docs/EVA-FACE-CHANGELOG-0.9.0.md)
- [Guarded AvatarZ motion bridge](eva-face/eva-avatarz-motion-bridge.js)

AvatarZ is an experimental candidate, not yet the production renderer. Its upstream public API currently lacks external per-frame motion injection. The current 2D face remains the fallback. See the architecture note for measured upstream limitations and acceptance gates.
