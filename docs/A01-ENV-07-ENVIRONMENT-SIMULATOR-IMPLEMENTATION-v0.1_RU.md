# A01-ENV-07 — Environment Simulator Implementation v0.1

**Status:** interactive digital prototype committed to the A-01 main repository.  
**Build:** 0.1.0 · **Data mode:** synthetic only · **Physical hardware:** not connected.

## Deliverable

The first runnable interface is available at:

- `labs/environment-simulator/index.html`

It is a self-contained HTML document. CSS and JavaScript are embedded; no framework, CDN, external font, API key, database, or network request is required to run the simulator locally or host the file as a static page.

## Implemented in this build

- Responsive desktop, tablet, and mobile layouts.
- Laboratory navigation: Overview, Air, Climate, Light, Sound, Radiation & EMF, Sensors, Scenarios, Event Log, Settings.
- Synthetic telemetry channels with channel IDs, units, ranges, rolling sample history, and status labels.
- Local trend chart rendered with Canvas.
- 2D LAB-01 zone schematic and virtual node markers.
- Channel inspector with source, timestamp, age, range, calibration applicability, and status.
- Scenario controls: Baseline, Ventilation Change, Filter Loading, Sensor Disconnect, Stale Telemetry, Threshold Breach.
- Event journal, pause/resume, and reset.
- Reduced-motion support and mobile pointer-free layout.

## Data integrity rules

- Every reading is explicitly SIMULATED.
- SIMULATED is provenance, not a safety status.
- UNKNOWN, STALE, and SENSOR_FAULT remain distinct from NORMAL.
- Missing values render as unavailable, not zero.
- A missing or faulty channel must never be interpreted as evidence of a safe environment.
- The prototype does not connect to sensors, MQTT, Home Assistant, InfluxDB, PostgreSQL, or any safety controller.

## Why this implementation

A single-file static prototype is the right first delivery because the current stage is digital-only and the project needs a usable, portable interface before hardware integration. It removes deployment complexity, makes the UI easy to inspect and embed, and avoids selecting a backend before telemetry contracts and sensor models are validated.

Canvas is used only for the lightweight trend plot; the rest of the interface is semantic HTML and CSS. This keeps the rendering path simple and avoids introducing a 3D engine into a monitoring dashboard where it would add cost without improving data interpretation. Restrained depth is provided by layered panels; parallax is intentionally deferred until interaction and performance tests justify it.

## Verification status

- Source file committed to the main repository.
- Manual browser, keyboard, screen-reader, and device performance testing: **not yet performed**.
- Physical sensor validation, calibration, and threshold validation: **not applicable / not performed**.
- Safety certification: **not claimed**.

## Next engineering gates

1. Run browser smoke tests on desktop and mobile; fix any console/runtime issues.
2. Verify keyboard focus, touch target sizes, contrast, and reduced-motion behavior.
3. Add automated unit tests for status derivation and scenario transitions.
4. Define a versioned telemetry schema before connecting MQTT or physical sensors.
5. Keep hardware safety alarms and certified controllers independent of this UI and any AI component.
6. Add real sensor integration only after the exact sensor revisions, data sheets, units, update rates, fault semantics, and calibration metadata are confirmed.

## Safety boundary

This simulator is a software prototype for interface and data-flow development. It is not a measurement instrument, medical device, alarm, ventilation controller, fire/gas protection system, or evidence that any real environment is safe.
