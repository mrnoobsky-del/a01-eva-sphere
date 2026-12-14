# EMS-MODNET-01 — Modular Habitat Network

**Revision:** 0.1 · **Date:** 2026-12-13  
**Status:** approved concept direction; engineering values remain preliminary.

## 1. Definition

EMS Modular Habitat Network is an infrastructure system for placing relocatable, independently owned or supplied modular spaces within prepared EMS docking locations. EMS provides the site, compatible docking bay, utility interfaces, shared services and operations. A resident or organization may own the module and choose among compatible manufacturers.

**Core principle: the owner chooses the module; EMS provides the compatible place and infrastructure.**

This extends the residential vestibule and retractable-platform concept. It does not require every module to use a moving platform, and it does not imply moving an occupied dwelling.

## 2. System vocabulary

- **Habitat Module (HM):** residential or functional modular unit.
- **Dock Bay (DB):** prepared location for receiving and operating a module.
- **Dock Platform (DP):** optional retractable load-bearing platform.
- **Dock Interface (DI):** standardized structural, electrical, water, waste, data and service interfaces.
- **Thermal Vestibule:** climate buffer between the exterior and conditioned space.
- **EMS Operator:** party operating the site, shared networks and services.
- **Module Owner:** owner or authorized user of the module.
- **Manufacturer:** supplier responsible for declared product characteristics and documentation.

## 3. Module classes

Initial priority is residential modules. The architecture may later support guest units, offices, workshops, studios, medical/consultation rooms, commercial kiosks and temporary humanitarian units. Each class requires its own compatibility and safety profile; a single bay is not assumed to support every class.

## 4. Spatial planning

Dock Bays are arranged as addressable places within functional clusters, not as an unplanned container yard. Clusters require safe pedestrian routes, accessible entrances, service access, utility isolation points, inspection/holding areas and shared public spaces. Layout must preserve fire separation, egress, emergency access, daylight, privacy and acoustic separation. Capacity is not fixed before a site masterplan and engineering review.

## 5. Placement lifecycle

1. Register the module and its dimensions, mass, loads, intended use and documents.
2. Run a preliminary compatibility check against a selected bay profile.
3. Reserve a slot; reservation is not installation approval.
4. Inspect the delivered module and its lifting/support points.
5. Place and mechanically secure the module using an approved method.
6. Connect utilities only after isolation, compatibility checks and inspection.
7. Commission the installation and record test results and responsible parties.
8. Operate the module under the agreed owner/operator responsibilities.
9. Decommission, isolate utilities, verify that the module is unoccupied, release locks and remove it safely.
10. Close the slot record and retain its maintenance history.

## 6. Platform safety

A retractable platform is optional. Alternatives include fixed foundations, guided platforms, installation carts or external lifting equipment. Where a powered platform is selected, its design must address rated loads, deflection, stability, guides, independent mechanical locks, pinch-point protection, emergency stop, manual recovery, position sensing and interlocks.

The platform is not a passenger lift or a means of transporting people. Moving an occupied module is prohibited in this baseline. Any alternative requires a separate hazard analysis, engineered design, testing and approvals. Utility connectors must be disconnected before movement and must not carry platform motion loads.

## 7. EDS compatibility profile

The EMS Docking Standard (EDS) standardizes interfaces rather than the appearance or interior layout of modules. Profiles cover geometry, structural loads, electrical supply and protection, water, waste, ventilation, thermal loads, data identity, fire/life safety, accessibility and maintenance.

This revision does not set connector types, dimensions, voltages, pipe diameters, load limits or tolerances. These values require a selected reference bay, applicable code review and discipline-specific engineering.

## 8. Engineering domains

Structure; power and metering; potable water and drainage; wastewater; HVAC and condensate; fire/life safety; digital registry and telemetry; and operations/maintenance. Cold-climate design must consider thermal vestibules, continuous insulation, freeze protection, condensate drainage, humidity control and service access. Values must be verified for the actual location.

## 9. Roles and control boundaries

The owner is responsible for the module and its declared loads and maintenance. The manufacturer is responsible for accurate product documentation. The EMS operator is responsible for the bay, shared networks, admission process and common infrastructure.

Eva may display availability, reminders, anomalies and reports. AI must not replace the responsible operator or control critical locks, fire systems, emergency power isolation or evacuation. Safety states must be enforced locally and independently of cloud services and AI.

## 10. Digital twin and registry

Stable IDs:
- `EMS-DB-[ZONE]-[NUMBER]` — Dock Bay.
- `EMS-HM-[OWNER]-[NUMBER]` — Habitat Module; public views must not expose owner identity.
- `EMS-DP-[NUMBER]` — Dock Platform.
- `EDS-[PROFILE]-[REV]` — compatibility profile.

Bay records include zone, supported profiles, dimensional envelope, load limits, state, availability, utility domains and inspection date. Module records include manufacturer/model, EDS revision, use class, dimensions, mass, loads, documents, review state and service history.

Bay states: CONCEPT, PLANNED, AVAILABLE, RESERVED, INSPECTION, DOCKING, COMMISSIONING, OCCUPIED, MAINTENANCE, OUT_OF_SERVICE. Demo data must be labelled SYNTHETIC / DEMO.

## 11. Business model

Potential revenue streams include bay rental, infrastructure access, metered utilities, maintenance, installation/removal, storage/logistics and shared services. No tariffs, occupancy, revenue or payback claims are approved without cost and demand evidence. Ownership of a module and rights to use a bay are separate legal relationships and require jurisdiction-specific review.

## 12. Required studies

Site and legal classification; structural design; platform and lock hazard analysis; fire strategy and egress; electrical and plumbing design; HVAC, humidity and freeze protection; accessibility; emergency isolation and manual recovery; manufacturer documentation; and a test/commissioning plan.

A rendering or simulation is not evidence of structural capacity, certification, construction or permission to operate.

## 13. Roadmap

- M0 Concept and roles.
- M1 Parametric reference Dock Bay and platform alternatives.
- M2 EDS profile 0.1 and compatibility test matrix.
- M3 Digital registry and synthetic demonstration.
- M4 Discipline-specific engineering review.
- M5 One physical pilot after approvals and tests.
- M6 Network operations only after pilot evidence.

## 14. Digital prototype acceptance

- Show module, bay, optional platform, thermal vestibule and utility interfaces distinctly.
- Select a bay and inspect compatibility limits.
- Separate registration, inspection, securing, connection and commissioning states.
- Prevent platform movement when OCCUPIED or CONNECTED.
- Mark all simulated data as SYNTHETIC / DEMO.
- Show faults, interlocks and manual intervention.
- Support desktop and mobile use.
- Do not claim control of real equipment.

**Boundary:** EMS Modular Habitat Network v0.1 is a concept and system specification, not a construction design, certified standard or evidence of an operating facility.
