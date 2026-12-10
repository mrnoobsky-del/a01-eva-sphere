# R-01 — Genkan Residential Module

**Document ID:** A01-MOD-R01-GENKAN-001  
**Revision:** 0.1 · **Date:** 10 December 2026  
**Spatial ID:** `A01-L03-D01`  
**Module profile:** R-01 · Residential · CORE + HABITAT  
**Maturity:** CONCEPT  
**Model status:** 3D scene adapter implemented on shared runtime; browser QA pending  
**Physical status:** NOT BUILT · NOT ORDERABLE  
**Units:** uncalibrated 3D units; no construction dimensions are established

## 1. Product / Space Passport

R-01 is a compact residential cell intended to demonstrate a private living environment within the wider A-01 shared infrastructure. The design uses a Japanese-inspired Genkan entry sequence: outdoor shoes and clothing remain in the entry zone, separated from the clean living area by a threshold and an internal sliding partition.

The module is not treated as an independent off-grid house. Major energy storage, heat generation, central water treatment, wastewater processing, fire strategy and primary HVAC infrastructure remain at the shared A-01 level unless a later engineering design explicitly changes that boundary.

**Primary source:** `digital-twin/eva-dolka-genkan-living-v01.html`  
**Engineering coordination source:** `docs/A01-MOD-ENGINEERING-BASELINE-v0.1_RU.md`  
**Stable spatial reference:** `docs/A01-MASTER-SPACES-SYSTEMS-MATRIX-v0.1_RU.csv`

## 2. User scenarios

1. **Arrival:** enter through the external door, remove outdoor footwear, use the bench and shoe storage, then cross the threshold into the clean zone.
2. **Privacy:** close the internal sliding partition between the Genkan and the living area.
3. **Daily living:** use the compact kitchen, work surface and transformable sleeping zone.
4. **Comfort:** inspect local climate, water and energy status through the Eva interface.
5. **Service:** access local filters, isolation, meters and serviceable equipment without dismantling unrelated furniture.
6. **Optional wet configuration:** explore a compact sanitary pod only as a separate option; do not assume it is included in every R-01 configuration.

## 3. Spatial composition

| Zone | Main components | Status |
|---|---|---|
| Genkan | Lower entry floor, threshold, shoe cabinet, bench, coat cabinet, rail/hangers, external door, sliding partition | CONCEPT |
| Living / sleep | Transformable bed, mattress, pillow, headboard, storage | CONCEPT |
| Work | Wall-mounted desk, shelf, compact chair, window | CONCEPT |
| Kitchen | Base cabinet, countertop, sink, tap, cooktop, refrigerator column | CONCEPT |
| Wet pod | Shower tray, screen, seat, WC, basin, mixer | OPTIONAL CONCEPT |
| Air / service | Local cabinet, air cassette, filter, optional sorbent, heat-exchange block | CONCEPT |
| Water | Filter, meter / isolation valve, leak sensor | CONCEPT |
| Energy | Local distribution board and metering interface | CONCEPT |
| Eva | Local status panel and interface surface | CONCEPT |
| Green element | Small interior plant | CONCEPT |

## 4. Visual / interaction brief

- Overall language: warm Japanese-minimal interior, pearl surfaces, natural wood, restrained graphite hardware, muted green and blue service indicators.
- Genkan should read clearly as a distinct, slightly lower entry zone. The source's 130 mm note is not a verified dimension; the new scene preserves only the visual level difference.
- Two boundaries must remain legible: external entry door and internal sliding partition.
- The room should be understandable in a cutaway view. The roof and one side wall can be hidden without deleting their geometry.
- Selectable components expose a concise information card through the shared object registry.
- Schematic service routes are toggled separately and must be labelled illustrative.
- No second renderer, canvas, camera controller or animation loop is permitted inside the module.

## 5. 3D Scene Adapter

**Implementation:** `digital-twin/platform/scenes/r01.js`  
**Runtime:** `digital-twin/platform/index.html` · Shared 3D Platform v0.3  
**Adapter API:** `createR01Scene(context)`

The adapter receives the shared `THREE`, `root`, `registry` and `invalidate()` functions. It returns the platform scene contract: `apiVersion`, `id`, `title`, `intro`, `home`, `list`, `metrics`, `actions`, `getState()` and `dispose()`.

The scene contains:
- room floor, cutaway walls, removable ceiling and window;
- entry storage and double-boundary Genkan;
- compact kitchen and optional wet pod;
- transformable bed and work surface;
- local service cabinet, water and energy points, Eva panel;
- schematic air, water, heat, power and data paths;
- labels and stable selectable component IDs.

### Component IDs

| Component ID | Meaning |
|---|---|
| `A01-R01-GENKAN` | Entry / shoe storage / threshold |
| `A01-R01-PORTAL` | External door marker |
| `A01-R01-WET` | Optional sanitary pod |
| `A01-R01-KITCHEN` | Kitchen group |
| `A01-R01-BED` | Sleeping furniture |
| `A01-R01-DESK` | Work surface / window |
| `A01-R01-AIR` | Local air treatment cabinet |
| `A01-R01-ENERGY` | Electrical distribution |
| `A01-R01-WATER` | Meter / filter / leak protection |
| `A01-R01-EVA` | Eva user interface |
| `A01-R01-PLANT` | Decorative green element |

These are component IDs under the stable Spatial ID `A01-L03-D01`; they do not replace or renumber the master Spatial ID.

## 6. Engineering interface schedule

| System | Candidate interface | Current boundary / open work |
|---|---|---|
| STR / ARC | Chassis, floor, partitions, doors, furniture anchorage | Geometry, loads, support and clearances TBD |
| ENE | POWER | Local protected distribution and metering; voltage, phases, circuiting and protection TBD |
| ICT | DATA | Local network and Eva panel; topology, cybersecurity and offline behaviour TBD |
| HVA | HVAC/AIR, optional THERMAL | Airflow, acoustic performance, filtration, heat recovery and fire/smoke modes TBD |
| WAT | WATER, DRAIN | Potable and wastewater streams separated; flow, pressure, temperature and drainage TBD |
| FLS | FIRE/ALARM | Whole-building fire strategy, detection, alarm, compartmentation and egress required |
| OPS | SERVICE | Access panels, isolation, labels, replacement paths and maintenance procedures required |

The local module is a user-facing endpoint, not an autonomous utility plant. Greywater reuse, local battery storage, direct electrical export, independent water autonomy and independent fire control are not assumed.

## 7. Data schema (conceptual)

```json
{
  "spatial_id": "A01-L03-D01",
  "profile": "R-01",
  "maturity": "CONCEPT",
  "physical_status": "NOT_BUILT",
  "model_units": "UNCalibrated_3D_UNITS",
  "configuration": {
    "genkan": "included",
    "kitchen": "concept",
    "wet_pod": "optional",
    "transformable_bed": "concept",
    "local_air_service": "concept"
  },
  "systems": {
    "POWER": "TBD",
    "DATA": "TBD",
    "WATER": "TBD",
    "DRAIN": "TBD",
    "THERMAL": "TBD",
    "HVAC_AIR": "TBD",
    "FIRE_ALARM": "TBD",
    "SERVICE": "TBD"
  }
}
```

## 8. Risk register

| Risk | Why it matters | Required response |
|---|---|---|
| Uncalibrated geometry | Visual proportions may be mistaken for real dimensions | Establish a coordinate and unit convention before dimensioned drawings |
| Compact circulation | Furniture, door swings and storage can block movement | Check clear widths, turning space, accessibility and actual user scenarios |
| Wet pod integration | Moisture, drainage, waterproofing and ventilation are high consequence | Separate wet-room design package and specialist review |
| Kitchen exhaust | Grease / odour extraction must not be combined casually with recirculated room air | Define a separate exhaust and make-up air concept |
| Local service cabinet | Maintenance may be impossible if access is blocked | Reserve access clearances and replacement paths |
| Shared utility dependence | A local module may be misrepresented as fully autonomous | Keep the central-plant boundary explicit |
| Fire and egress | A compact module still affects whole-building safety | Do not claim compliance before fire strategy and authority review |
| Scene resource lifecycle | Repeated scene transitions can leak GPU memory | Test disposal and repeated entry/exit cycles |

## 9. Verification plan

- [ ] Browser load on current desktop Chrome / Edge.
- [ ] Browser load on iOS Safari and Android Chrome.
- [ ] Verify no second renderer or animation loop is created by R-01.
- [ ] Verify all 11 component IDs resolve in the shared registry.
- [ ] Verify component selection and panel content.
- [ ] Verify cutaway on/off and systems overlay on/off.
- [ ] Verify repeated scene switches do not grow geometry / texture counts.
- [ ] Compare proportions and object placement against the legacy Genkan source.
- [ ] Check mobile legibility, panel overlap and touch selection.
- [ ] Confirm all dimensions and engineering data remain marked TBD until verified.

## 10. Release state

**Implemented:** first shared-runtime scene adapter and platform controls.  
**Not yet verified:** browser rendering, mobile touch, visual parity, GPU disposal, performance, engineering layout and regulatory suitability.  
**Release decision:** not production; do not merge to the main branch or publish as a finished residential module.
