# FIIP DST — proposed feature inventory

A proposed inventory of what the DST would do, built from the architecture diagrams, [architecture-reference.md](architecture-reference.md) and the [processed field notes](field-notes/processed-field-notes.md). It is a **proposal for review**, not a requirements baseline: nothing here is approved or contractually established, and features seen only in the field notes are not yet architecture.

## How to read this inventory

- **Three views of the same data:** the [feature catalog](#1-feature-catalog), [user stories by role](#2-user-stories-by-role) and a [traceability matrix](#3-traceability-matrix). A capability map is in [diagram 14](diagrams/14-capability-map/capability-map.html).
- **Feature IDs (`F-nn`) and story IDs (`US-nn`)** are defined only in this file. Capability areas are `CA-1` to `CA-10`. Open decisions (`D-nn`), requirements (`C-nn`) and proposed approaches (`P-nn`) are defined in the architecture reference.
- **Basis** says where a feature comes from: diagram numbers; notes tagged **A** (Adam), **B** (Bryan) or **A, B** (both); and the reference IDs it touches.
- **Evidence** is *Diagrams and notes* (both support it), *Diagrams only* (designed but not heard in the notes) or *Notes only* (heard in the field, not yet in any diagram).
- **Phase** is deliberately conservative. *Initial* means the feature is part of the proposed daily decision loop in the diagrams, or an everyday need in the notes that the loop depends on. *Year 2* is used only where the notes say so. *Later* marks items the notes suggest deferring. *Unphased* means nobody has said; priorities are still to be set (Maya Rao Singer was reported to have a clear view of high and low priorities).
- **Regional phases are a different axis from the Phase column.** The proposed delivery is region by region (P-18, [diagram 15](diagrams/15-phased-delivery/phased-delivery-roadmap.html)): Phase 2 Mission South, Phase 3 Mission North, Phase 4 Jocko, Phase 5 Little Bitterroot. The Phase column above is priority timing from the notes. Which features each regional phase delivers is not decided (D-31); no feature has been assigned to one.
- Roles in the user stories are **personas, not DST permission roles**; the real roles are open (D-05).

**Out of scope, from the reference and notes:** controlling gates, SCADA or any physical infrastructure (C-01); weather in the water balance (C-06); public flood warning (there is no flood-control project; public alerts run through emergency systems, per the notes); a crop or demand model (the team judged operations models "too much black box"); stock-water modelling (now part of irrigation).

## 1. Feature catalog

70 features in 10 capability areas. Evidence: Diagrams and notes 32, Diagrams only 16, Notes only 22. Phase: Initial 40, Unphased 25, Year 2 1, Later 4.

### CA-1 Data integration

*Bring external data in and keep it current.*

| ID | Feature | Description | Basis | Evidence | Phase |
|---|---|---|---|---|---|
| F-01 | AQUARIUS measurement sync | Poll the AQUARIUS Publish API for measurements and store them locally; shown as provisional data until CSKT review completes. | diagrams 01, 02, 03, 05, 13; notes A, B; C-04, C-05, C-16, P-06, D-03, D-09 | Diagrams and notes | Initial |
| F-02 | Historical correction reconciliation | Pick up later corrections to already-synchronized measurements where the API allows it. | diagrams 03, 08; P-06, D-03 | Diagrams only | Unphased |
| F-03 | Demand sync from Water Ticketing | On a demand-updated notification, retrieve current canal-level demand; keep manual refresh and periodic reconciliation. | diagrams 02, 04, 06; notes A, B; P-04, D-07, D-08 | Diagrams and notes | Initial |
| F-04 | Demand order states | Show demand as requested, active and completed, with the requested start and about 48 hours' notice. | diagrams 04; notes A, B; D-07, P-10 | Diagrams and notes | Initial |
| F-05 | Scheduled demand tier | Add a "scheduled" order state so unmet demand can be pushed to a later day. | notes A, B; D-07 | Notes only | Year 2 |
| F-06 | Shared GIS integration | Read canal geometry, structures, monitoring locations and regional boundaries from the shared GIS; track turnout layer updates. | diagrams 01, 02, 05, 13; notes B; C-15, D-12 | Diagrams and notes | Initial |
| F-07 | Weather and forecast information | Show observations and forecasts (including the 3- and 7-day forecasts operators watch); never used in water balance. | diagrams 01, 02, 05; notes A, B; C-06, D-13 | Diagrams and notes | Initial |
| F-08 | Snowpack data (SNOTEL, SWE) | Show snowpack and snow water equivalent used to judge fill and runoff. | notes A; D-13 | Notes only | Unphased |
| F-09 | Location mapping across systems | Map AQUARIUS, Water Ticketing and GIS identifiers to one canonical set of locations; let staff correct a wrong node; also resolve location aliases (FIIP names displayed, CSKT names kept). | diagrams 02, 05; notes A, B, C, D; C-15, P-15, D-29 | Diagrams and notes | Initial |
| F-10 | Data status and freshness | Show last sync time, source and quality state for each data feed; flag stale, questionable or missing data and recently overridden points. | diagrams 02, 05, 06; notes A, C; P-16, D-09 | Diagrams and notes | Initial |
| F-11 | On-demand refresh | Let an authorized user refresh measurements, demand, GIS or weather during the meeting. | diagrams 04, 06; notes A; P-04, D-16 | Diagrams and notes | Initial |
| F-69 | Pump data path | Bring Crow Creek and Flathead River pump flows into the DST by manual entry, FIIP's SCADA server (through the Helena integrator) or CSKT's data, whichever is chosen. Pump flows count toward RDAs; Crow Creek has a magnetic flow meter on each pump. Unit (cfs or acre-feet) and the Flathead SCADA path are unsettled. | notes A, B, E; draft report; C-08, D-03, D-33, D-36 | Notes only | Unphased |

### CA-2 Manual data and inputs

*Fill gaps and correct inputs without touching synchronized data.*

| ID | Feature | Description | Basis | Evidence | Phase |
|---|---|---|---|---|---|
| F-12 | Manual measurement entry | Enter readings for sites without telemetry (for example Ninepipes, Kicking Horse and Tabor outlets, pumps, wasteway tail ends), kept separate from synchronized data; overrides for AQUARIUS and ungaged-point flows. Named manual sites include Ashley Creek (about 300 cfs peaks; a gage is being added), Dry Creek and the Marsh Creek flumes. | diagrams 02, 03, 05; notes A, B, C; C-08, C-17, P-16 | Diagrams and notes | Initial |

| F-13 | Overrides with precedence | Override a synchronized value; synchronization never overwrites an active override; precedence and expiry rules apply. | diagrams 05, 08; C-08, D-10 | Diagrams only | Initial |
| F-14 | Input resolution and missing-data warnings | Resolve measurements and demand into the locally resolved inputs the calculation uses, and warn when an input is missing. | diagrams 02, 05; C-15, D-09 | Diagrams only | Initial |
| F-15 | Derived flows from reservoir elevation change | Compute discharge from elevation change or back-calculation and show the result, so staff need not calculate by hand. | notes A | Notes only | Unphased |
| F-16 | Default losses and travel times | Keep editable default loss and travel-time values per reach and "stick with known defaults", tunable up or down. | notes A; D-14 | Notes only | Initial |
| F-17 | Trended losses and gains | Derive loss and gain trends from accumulating data and suggest updated values. | notes A; D-14 | Notes only | Later |
| F-64 | Phone entry of measurements by ISOs | Let an ISO enter a measurement from a phone at the site, instead of phoning it in or bringing it to the daily meeting. Entries follow the manual-entry rules (separate from synchronized data, C-08). Needs the DST to be reachable from phones: D-34. Suggested for a later phase (regional Phase 3 or later, P-18, D-31); an idea raised in discussion, not a stakeholder request. | notes G; C-08, D-31, D-34 | Notes only | Later |

### CA-3 Reference data and rules

*Compact requirements, topology and operating knowledge administered in the DST.*

| ID | Feature | Description | Basis | Evidence | Phase |
|---|---|---|---|---|---|
| F-18 | MEF administration | Administer the minimum enforceable flows (34 locations, monthly pattern) and their location points in the DST; an MEF is not required when natural flow cannot support it and shows as excused. | diagrams 02, 05; notes A, C; C-10, P-14, D-11, D-28 | Diagrams and notes | Initial |
| F-19 | TIF administration | Administer target instream flows, which apply only once RDAs are met. | diagrams 02, 05; notes A, B; C-10, D-11 | Diagrams and notes | Initial |
| F-20 | RDA administration | Administer RDAs by region, water year type and applicable period, including the year cut-off date. | diagrams 02, 05; notes A, B; C-10, D-11 | Diagrams and notes | Initial |
| F-21 | Regional water year classification | Maintain the regional water year classification; it can change at any time and drives which RDA applies. | diagrams 02, 05, 08; notes A; C-10, D-11 | Diagrams and notes | Initial |
| F-22 | Hydraulic network topology | Maintain the logical canal network and decision points, separate from GIS geometry; allow adding decision points; may extend to Placid Creek, the Jocko reservoirs, Crow Reservoir and pumps and Pablo. | diagrams 02, 05; notes A, B, C; C-15, P-17, D-12, D-30 | Diagrams and notes | Initial |
| F-23 | Reservoir reference data | Hold CITT capacity tables and curves, seasonal target and minimum pool elevations (including Tabor's guide curve), storage-dependent leakage curves, and operating versus total capacity. | diagrams 02, 05; notes A, B, C; P-08, D-26 | Diagrams and notes | Unphased |
| F-24 | Canal and ditch capacity | Hold design versus actual capacity to show choke points; operational capacity can be overridden. | notes A, C; P-16 | Notes only | Unphased |
| F-25 | BiOp nodes and flow schedule | Hold the list of BiOp nodes and a highly adjustable flow schedule, with the BiOp memo one click away; treated separately from MEFs. | diagrams 02, 05; notes A, B, K; C-19, P-09, P-30, D-26 | Diagrams and notes | Unphased |
| F-26 | Secretarial ditch handling | Flag when a secretarial ditch is diverting, provide an entry point for its demand and account for C-acre delivery against the RDA; also flag secretarial demand as the likely cause when MEF18 is missed although the balance says it is met. | diagrams 02, 05; notes A, B, C; P-11, D-11, D-27 | Diagrams and notes | Later |
| F-27 | Diversion-period rule sets | Hold diversion periods that may differ from the Compact tables and flag diversions outside them. | notes A; D-11 | Notes only | Unphased |
| F-67 | Reservoir operating limits | Hold rate-of-change, level-schedule and discharge restrictions per reservoir (Mission two-stage fill, McDonald 2.0 ft/day drawdown, Lower Crow 400 cfs and level schedule, Tabor Feeder 40 to 50 cfs/day) and warn when a decision would exceed one; warnings only, no control. | notes B, C; draft report; C-01, P-24, D-26 | Notes only | Unphased |

### CA-4 Calculation and analysis

*Water balance, compact evaluation and decision support analysis.*

| ID | Feature | Description | Basis | Evidence | Phase |
|---|---|---|---|---|---|
| F-28 | Water Balance Calculator | Compute the balance across the network from locally resolved inputs only; it never queries external systems. | diagrams 02, 05; C-06, C-15, D-14, D-15 | Diagrams only | Initial |
| F-29 | Compact requirement evaluation | Evaluate MEF, TIF and RDA constraints and raise warnings. | diagrams 02, 05; notes A, B; C-10, D-11 | Diagrams and notes | Initial |
| F-30 | Scenario evaluation and comparison | Create, revise, compare and record what-if scenarios during the meeting. | diagrams 06; notes A; D-15, D-16 | Diagrams and notes | Initial |
| F-31 | Reservoir fill projection | Project time to fill from current elevation and inflow, warn two to three weeks before a target, and help avoid fill-and-spill. | diagrams 02, 05, 06; notes A, B; P-12 | Diagrams and notes | Unphased |
| F-32 | RDA burn-down and equity by division | Roll up RDA use, show burn-down and trend lines, project exhaustion and compare division shares. | diagrams 02, 05, 06; notes A, B; C-10, P-12 | Diagrams and notes | Unphased |
| F-33 | Quota tracking and proration | Track contingent quota at tract level and prorate it. | notes A, B | Notes only | Unphased |
| F-34 | Travel-time-aware decisions | Show how long a change takes to reach downstream points and what the result looks like some hours after a decision. | notes A, B | Notes only | Unphased |
| F-66 | Water balance calibration | Calibrate default travel times, losses and gains for dry, normal and wet years against the 1992-to-present record; canal efficiency values users can override. | notes C; draft report; P-26, D-14 | Notes only | Unphased |

### CA-5 Operational views

*What people look at in the meeting.*

| ID | Feature | Description | Basis | Evidence | Phase |
|---|---|---|---|---|---|
| F-35 | Tabular view | Spreadsheet-style view of locations, flows, demand and results. | diagrams 02, 06; notes B | Diagrams and notes | Initial |
| F-36 | GIS view | Map view sharing the same operational state. | diagrams 02, 06; notes B; D-12 | Diagrams and notes | Initial |
| F-37 | Schematic view | Schematic network view sharing the same operational state; shows results after a decision. | diagrams 02, 06; notes A, B | Diagrams and notes | Initial |
| F-38 | Color-coded status | Consistent color coding of status and thresholds across views. | notes A | Notes only | Unphased |
| F-39 | Red flags with known-and-accepted markers | Flag issues and let staff mark known ones as accepted with a note. | notes A | Notes only | Unphased |
| F-40 | Instream flow status view | First-check view of every site against its MEF or TIF, showing sites below target. | diagrams 02, 06; notes A, B; P-13 | Diagrams and notes | Unphased |
| F-41 | Optional map layers | Show lower-priority items such as wasteways and tailwater locations as layers, not in the default schematic. | notes A | Notes only | Later |
| F-68 | Reservoir status view and fill-sheet replacement | Teacup diagrams showing operating level against total storage, with the previous day's storage to show the recent fill or drawdown rate; replaces the reservoir fill spreadsheet used in operations meetings. | notes A, C; draft report; P-12, P-13, P-27 | Notes only | Unphased |

### CA-6 Daily decision

*Draft, evaluate, finalize.*

| ID | Feature | Description | Basis | Evidence | Phase |
|---|---|---|---|---|---|
| F-42 | Daily working draft | Prepare the draft before the meeting, prepopulated from the previous day. | diagrams 06, 07; notes A; D-16 | Diagrams and notes | Initial |
| F-43 | Decision workspace with notes | Record corrections, notes and institutional knowledge at decision points. | diagrams 06; notes A, B; D-16 | Diagrams and notes | Initial |
| F-44 | Authorized finalization | Finalize the schedule; requires its own permission that technical administration does not grant. | diagrams 06, 07, 10; C-09, P-01, D-05 | Diagrams only | Initial |
| F-45 | Decision amendment | Change a decision after finalization through a defined procedure. | diagrams 07; C-11, D-17 | Diagrams only | Unphased |
| F-65 | 15-day reservoir marching order | Enter and adjust a 15-day reservoir plan in the daily working draft, prepopulated from the previous day, and record it with the decision. | notes F; draft report; P-25, D-14, D-15 | Notes only | Initial |

### CA-7 History and records

*Preserve, annotate and compare.*

| ID | Feature | Description | Basis | Evidence | Phase |
|---|---|---|---|---|---|
| F-46 | Decision snapshot | Preserve inputs, reference data, weather, calculations and provenance with the decision; later changes never alter it. | diagrams 07, 08; C-11, D-18 | Diagrams only | Initial |
| F-47 | Actual actions and annotations | Append actual actions and annotations to the original decision. | diagrams 07, 08; C-11 | Diagrams only | Initial |
| F-48 | Historical browser and comparison | Browse past decisions and compare planned with actual. | diagrams 02, 08; notes A; D-25 | Diagrams and notes | Initial |
| F-49 | Post-mortems and retention | Support after-the-fact reviews of events such as floods; retention period to be set. | notes A; D-25 | Notes only | Unphased |

### CA-8 Instructions and reporting

*From a finalized decision to the field.*

| ID | Feature | Description | Basis | Evidence | Phase |
|---|---|---|---|---|---|
| F-50 | PDF instructions | Generate PDF instructions from a finalized decision, including selected subsets of actions. | diagrams 09; C-01, D-19 | Diagrams only | Initial |
| F-51 | Instruction distribution | Distribute electronically or by printout; automated email is not a confirmed requirement. | diagrams 09; notes A; D-20, D-21 | Diagrams and notes | Initial |
| F-52 | ISO feedback of actual actions | Record what the ISOs actually did, as an appended note to the original decision. | diagrams 07, 09; C-01, C-11 | Diagrams only | Initial |
| F-53 | Printable decision summary | Print or memorialize the decision for supervisors. | notes A; D-19 | Notes only | Unphased |

### CA-9 Identity, access and audit

*Who can see and do what.*

| ID | Feature | Description | Basis | Evidence | Phase |
|---|---|---|---|---|---|
| F-54 | Sign-in to every view | Authenticate users for all views; whether the DST is public-facing is open (D-34); Entra ID is only a candidate. | diagrams 01, 02, 10; notes A; C-07, D-02, D-34 | Diagrams and notes | Initial |
| F-55 | DST-specific role-based access | Roles and permissions held by the DST and enforced in the backend. | diagrams 10; notes A; C-12, P-01, P-02, D-05 | Diagrams and notes | Initial |
| F-56 | Audit history | Audit decisions and permission changes. | diagrams 10; P-02 | Diagrams only | Initial |
| F-57 | User and permission administration | Administer users, permissions and reference data without gaining finalization authority. | diagrams 10; C-09, P-01, D-05 | Diagrams only | Initial |
| F-58 | Service credentials for integrations | Keep integration credentials separate from user sessions, separate for test and production. | diagrams 10, 13; P-03 | Diagrams only | Initial |
| F-59 | Read-only or partial access for partners | Give CSKT or other partners a restricted or administrative role without assuming access. | notes A; D-05 | Notes only | Unphased |

### CA-10 Platform and delivery

*Test, production, hosting and operations.*

| ID | Feature | Description | Basis | Evidence | Phase |
|---|---|---|---|---|---|
| F-60 | Test and production separation | Separate databases, credentials and integration permissions; promote release artifacts, not data. | diagrams 12, 13; C-14, D-22 | Diagrams only | Initial |
| F-61 | Hosting | GEI test servers during development; BIA production hosting proposed, not approved; BIA offered to host the web app. | diagrams 11, 13; notes A, B; C-03, P-05, P-07, D-01, D-04 | Diagrams and notes | Initial |
| F-62 | Monitoring, backup and recovery | Monitor the service, back up data and recover from failure. | diagrams 13; D-23 | Diagrams only | Unphased |
| F-63 | Long-term maintenance | Name who maintains the application over time. | diagrams 11, 12; D-24 | Diagrams only | Unphased |
| F-70 | Training and onboarding support | Keep the interface simple and support training for FIIP staff. | draft report | Notes only | Unphased |

## 2. User stories by role

Each story names the features it relies on. Acceptance criteria are not written yet.

### FIIP project manager

| ID | Story | Features |
|---|---|---|
| US-01 | As a FIIP project manager, I want to see one screen of every site's flow against its MEF or TIF with low sites highlighted so that I know where to act first each morning. | F-40, F-38, F-01 |
| US-02 | As a FIIP project manager, I want to have yesterday's decisions prepopulated into today's working draft so that I only change what is different. | F-42, F-03 |
| US-03 | As a FIIP project manager, I want to see reservoir levels, projected fill times and a warning two to three weeks before a target so that I can start or stop moving water in time. | F-31, F-23, F-34 |
| US-04 | As a FIIP project manager, I want to run and compare scenarios while the group watches so that we agree on the best option before finalizing. | F-30, F-28, F-37 |
| US-05 | As a FIIP project manager, I want to see how much of each RDA each division has used with trend lines so that water is spread equitably over the season. | F-32, F-20, F-29 |
| US-06 | As a FIIP project manager, I want to see how long a change takes to reach each downstream point so that I time changes so water is not lost past a diversion. | F-34, F-16 |
| US-07 | As a FIIP project manager, I want to distribute the finalized instructions in the way each ISO prefers so that changes reach the field on time. | F-50, F-51 |
| US-08 | As a FIIP project manager, I want to print a decision summary for supervisors so that there is a written record of the day's decisions. | F-53, F-46 |
| US-35 | As a FIIP project manager, I want to enter and adjust a 15-day reservoir marching order in the daily draft so that the planned reservoir sequence is recorded with each decision. | F-65, F-42 |
| US-36 | As a FIIP project manager, I want reservoir teacup diagrams with the previous day's storage so that I can drop the fill spreadsheet and see the recent fill or drawdown rate. | F-68, F-31 |

### Meeting participant

| ID | Story | Features |
|---|---|---|
| US-09 | As a meeting participant, I want to switch between tabular, GIS and schematic views of the same state so that each person can read the situation their own way. | F-35, F-36, F-37 |
| US-10 | As a meeting participant, I want to flag a warning as known and accepted, with a note so that we do not re-discuss it every day. | F-39, F-43 |
| US-11 | As a meeting participant, I want to see which data is stale, provisional or missing so that we know how far to trust the numbers. | F-10, F-14, F-01 |
| US-12 | As a meeting participant, I want to refresh data during the meeting when something changes so that we decide on current information. | F-11, F-03 |

### Authorized finalizer

| ID | Story | Features |
|---|---|---|
| US-13 | As an authorized finalizer, I want to finalize the schedule with a permission separate from administration so that only people with authority commit a decision. | F-44, F-55 |
| US-14 | As an authorized finalizer, I want to amend a finalized decision through a defined procedure so that corrections never overwrite the original. | F-45, F-46 |

### Water master

| ID | Story | Features |
|---|---|---|
| US-15 | As a water master, I want to see requested, active and completed orders for each canal with the needed flow at the headgate so that I can match supply to demand. | F-04, F-03 |
| US-16 | As a water master, I want to see losses between the headworks and the turnout, using default values I can adjust so that I order enough water without overshooting. | F-16, F-17 |
| US-17 | As a water master, I want to enter a flow for a site that has no telemetry so that the balance includes it. | F-12, F-13 |
| US-18 | As a water master, I want to record a diversion by a secretarial ditch and see its effect on the balance so that a red flag does not send us hunting. | F-26, F-12 |
| US-37 | As a water master, I want a warning when a decision would exceed a reservoir's drawdown, discharge or level limit so that we stay within Safety of Dams and fill restrictions. | F-67, F-23 |

### ISO field personnel

| ID | Story | Features |
|---|---|---|
| US-19 | As an ISO field person, I want to receive a clear instruction for only my headgates so that I change the right gates by the right amount. | F-50, F-51 |
| US-20 | As an ISO field person, I want to report what I actually did and any deviation so that the record shows what really happened. | F-52, F-47 |
| US-34 | As an ISO field person, I want to enter a measurement from my phone at the site so that the water master has it without my calling it in or waiting for the daily meeting. | F-64, F-12 |

### Hydrologist (BIA or CSKT)

| ID | Story | Features |
|---|---|---|
| US-21 | As a hydrologist (BIA or CSKT), I want to see which values come from AQUARIUS, which are manual and which are overridden so that I can trace any number. | F-01, F-12, F-13, F-46 |
| US-22 | As a hydrologist (BIA or CSKT), I want to see when a past measurement was later corrected so that I can judge a past decision on what was known then. | F-02, F-46 |
| US-23 | As a hydrologist (BIA or CSKT), I want to enter a reservoir elevation by hand and see the computed discharge so that an outage does not stop the calculation. | F-12, F-15 |

### Compact administrator

| ID | Story | Features |
|---|---|---|
| US-24 | As a Compact administrator, I want to maintain MEFs, TIFs, RDAs and applicable periods so that the rules in the DST match the Compact tables. | F-18, F-19, F-20, F-27 |
| US-25 | As a Compact administrator, I want to change a region's water year classification and see which RDAs change so that the right requirements apply. | F-21, F-20 |
| US-26 | As a Compact administrator, I want to maintain the BiOp node list and flow schedule and open the BiOp memo so that the correct flows are enforced. | F-25 |
| US-27 | As a Compact administrator, I want to load the CITT reservoir capacity tables and target elevations so that reservoir calculations use current capacity. | F-23 |
| US-38 | As a Compact administrator, I want to calibrate default losses and travel times against the 1992-to-present record so that the water balance fits dry, normal and wet years. | F-66, F-16, F-17 |

### DST administrator

| ID | Story | Features |
|---|---|---|
| US-28 | As a DST administrator, I want to maintain the canal network and add decision points so that the model follows the real system. | F-22, F-24, F-09 |
| US-29 | As a DST administrator, I want to manage users and permissions without gaining finalization authority so that administration and operations stay separate. | F-57, F-55, F-56 |
| US-39 | As a DST administrator, I want pump flows to arrive by the chosen route (manual entry, SCADA or CSKT data) so that pumped water counts toward the RDA. | F-69, F-12 |

### Historical reviewer

| ID | Story | Features |
|---|---|---|
| US-30 | As a historical reviewer, I want to browse a past decision and compare planned with actual so that we learn from each event. | F-48, F-47, F-49 |

### Partner viewer (CSKT or DNRC)

| ID | Story | Features |
|---|---|---|
| US-31 | As a partner viewer (CSKT or DNRC), I want to see operational information with a restricted role so that partners stay informed without operating the tool. | F-59, F-54 |

### BIA integration engineer

| ID | Story | Features |
|---|---|---|
| US-32 | As a BIA integration engineer, I want to see the status of the demand and GIS connections and their test environments so that I can diagnose an integration problem. | F-03, F-06, F-58 |

### GEI release engineer

| ID | Story | Features |
|---|---|---|
| US-33 | As a GEI release engineer, I want to promote a tested release to production without copying test data so that production runs independently of GEI infrastructure. | F-60, F-61 |

Features no story uses yet: F-05, F-07, F-08, F-33, F-41, F-62, F-63, F-70.

## 3. Traceability matrix

Capability areas against the diagrams that show them (● shows the capability directly, ○ touches it), with feature counts by evidence. Per-feature sources are in the catalog's Basis column.

| Area | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | Diagrams and notes | Diagrams only | Notes only |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CA-1 Data integration | ● | ● | ● | ● | ● | ○ |  |  |  |  |  |  | ○ | 8 | 1 | 3 |
| CA-2 Manual data and inputs |  | ● | ○ |  | ● |  |  | ○ |  |  |  |  |  | 1 | 24 |
| CA-3 Reference data and rules |  | ● |  |  | ● |  |  | ○ |  | ○ |  |  |  | 8 | 0 | 3 |
| CA-4 Calculation and analysis |  | ● |  |  | ● | ○ |  |  |  |  |  |  |  | 4 | 1 | 3 |
| CA-5 Operational views |  | ● |  |  |  | ● |  |  |  |  |  |  |  | 4 | 0 | 4 |
| CA-6 Daily decision |  | ● |  |  |  | ● | ● |  |  | ○ |  |  |  | 2 | 2 | 1 |
| CA-7 History and records |  | ○ |  |  |  |  | ● | ● |  |  |  |  |  | 1 | 2 | 1 |
| CA-8 Instructions and reporting |  |  |  |  |  | ○ | ○ |  | ● |  |  |  |  | 1 | 2 | 1 |
| CA-9 Identity, access and audit | ○ | ○ |  |  |  |  |  |  |  | ● |  |  | ○ | 2 | 3 | 1 |
| CA-10 Platform and delivery | ○ |  |  |  |  |  |  |  |  |  | ● | ● | ● | 1 | 3 | 1 |

### Gaps the matrix exposes

**Heard in the field, not in any diagram** (the 21 not promoted wait for priorities; see the prioritization worksheet):

- F-05 Scheduled demand tier (CA-1, notes A, B, Year 2)
- F-08 Snowpack data (SNOTEL, SWE) (CA-1, notes A, Unphased)
- F-15 Derived flows from reservoir elevation change (CA-2, notes A, Unphased)
- F-16 Default losses and travel times (CA-2, notes A, Initial)
- F-17 Trended losses and gains (CA-2, notes A, Later)
- F-24 Canal and ditch capacity (CA-3, notes A, Unphased)
- F-27 Diversion-period rule sets (CA-3, notes A, Unphased)
- F-33 Quota tracking and proration (CA-4, notes A, B, Unphased)
- F-34 Travel-time-aware decisions (CA-4, notes A, B, Unphased)
- F-38 Color-coded status (CA-5, notes A, Unphased)
- F-39 Red flags with known-and-accepted markers (CA-5, notes A, Unphased)
- F-41 Optional map layers (CA-5, notes A, Later)
- F-49 Post-mortems and retention (CA-7, notes A, Unphased)
- F-53 Printable decision summary (CA-8, notes A, Unphased)
- F-59 Read-only or partial access for partners (CA-9, notes A, Unphased)
- F-65 15-day reservoir marching order (CA-6, notes F, Initial)
- F-66 Water balance calibration (CA-4, notes C, Unphased)
- F-67 Reservoir operating limits (CA-3, notes B, C, Unphased)
- F-68 Reservoir status view and fill-sheet replacement (CA-5, notes A, C, Unphased)
- F-69 Pump data path (CA-1, notes A, B, E, Unphased)
- F-70 Training and onboarding support (CA-10, Unphased)

**Designed in the diagrams, not heard in the field notes** (not contradicted, but not yet validated with users):

- F-02 Historical correction reconciliation
- F-13 Overrides with precedence
- F-14 Input resolution and missing-data warnings
- F-28 Water Balance Calculator
- F-44 Authorized finalization
- F-45 Decision amendment
- F-46 Decision snapshot
- F-47 Actual actions and annotations
- F-50 PDF instructions
- F-52 ISO feedback of actual actions
- F-56 Audit history
- F-57 User and permission administration
- F-58 Service credentials for integrations
- F-60 Test and production separation
- F-62 Monitoring, backup and recovery
- F-63 Long-term maintenance

### Possible conflicts and open questions

- **Promoted on 2026-12-06:** F-04, F-23, F-25, F-26, F-31, F-32 and F-40 were added to the architecture reference as proposed approaches P-08 to P-13 (with open decisions D-26 and D-27) and to diagrams 02, 04, 05 and 06 as explanation or note text, not as new nodes. Their phase is unchanged. Diagram layouts were not changed, so a reservoir-data store or BiOp schedule has no node of its own yet.
- **Promoted on 2026-12-07 (source C):** P-14 to P-17 and decisions D-28 to D-30 were added to the architecture reference; F-09, F-10, F-12, F-18, F-22, F-23, F-24 and F-26 descriptions and source columns were extended. Diagrams 02 and 05 gained explanation text only (no node or layout change). Phase and evidence-label values are unchanged, so diagram 14 needed no regeneration. The MEF natural-flow exemption (D-28) contradicts the earlier "met at all times" reading and is unconfirmed.
- **Promoted on 2026-12-07 (phased delivery):** P-18 and decisions D-31 and D-32 were added to the architecture reference and D-30 was re-scoped to per-phase network extent. No feature was assigned to a regional phase and no feature's Phase value changed, so diagram 14 only gained scope and open-item text.
- **Added on 2026-12-09 (source G):** F-64 (phone entry of measurements by ISOs) was raised in discussion and recommended for a later phase (regional Phase 3 or later); D-34 (network exposure of the DST) was added to the reference, and F-54 no longer states that the DST is not public-facing. F-64 is not part of the 22 features on the prioritization worksheet, which covers the field trip only.
- **Added on 2026-12-09 (draft field trip report, 2026-12-08):** F-65 to F-70 were added from a comparison of the draft report with this inventory (marching order, calibration, operating limits, reservoir status view, pump data path, training support), with P-24 to P-27 and D-35 and D-36 in the architecture reference and a note on F-12 (named manual sites). F-65 is Initial because the notes say it is entered daily; the rest are Unphased. Diagram 14 gained the six nodes; diagrams 02, 05 and 06 gained explanation text for P-24 to P-27. These are not on the prioritization worksheet, which covers the field trip only.
- **Quota** (F-33) may belong to Water Ticketing (BIA) rather than the DST. The draft field trip report says quota is tracked at tract level in ordering and delivery accounting, which points to Water Ticketing; open as D-35.
- **Pump entry units** (cfs or ac-ft) and the Flathead SCADA path are unsettled (processed notes §4.4).
- **Granularity:** the notes ask that the foundation allow a lateral-level DST later; no feature here assumes it.
- **Phase** values other than *Initial* come only from the notes. All priorities are still to be set with FIIP and the CITT.
