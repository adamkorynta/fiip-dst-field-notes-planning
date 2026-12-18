# FIIP Decision Support Tool — Architecture Reference

Authoritative reference for the architecture shown in the diagram portfolio (`diagrams/`). Future Claude Code sessions should be able to update the diagrams from this file without the original conversation history.

**Status: proposed architecture under development.** Nothing here is a verified implementation. Do not add technologies, contractual arrangements, or infrastructure details that are not recorded below.

Status tags used everywhere (diagrams, manifest, this file):

| Tag | Meaning | ID prefix |
|---|---|---|
| **Established** | Stated project requirement or context | `C-` |
| **Proposed** | Implementation approach under consideration; not approved or implemented | `P-` |
| **TBD** | Unresolved decision; do not invent an answer | `D-` |

---

## 1. Project purpose

**FIIP operational objectives.** The Flathead Indian Irrigation Project (FIIP) needs one tool to support daily irrigation operations: bring together hydrologic measurements and canal-level irrigation demand, run water balance calculations, let staff evaluate operational alternatives, record the daily operational decision, give instructions to ISO field personnel, and keep a historical record of every decision.

**Daily decision-making workflow** (diagram 06):

1. Background synchronization keeps measurements, demands, GIS and weather current.
2. The FIIP program manager prepares the daily working draft before the daily meeting.
3. Meeting participants review tabular, GIS and schematic views and water balance results, and evaluate operational alternatives.
4. An authorized user finalizes the decision.
5. Finalization preserves a historical snapshot; PDF instructions are generated from the finalized schedule.
6. Instructions are distributed (electronic and/or printout).
7. ISOs manually implement changes at canal headworks.
8. Later observations, actual actions and annotations are recorded against the original decision.

**Scope of the DST.** Decision support, calculation, recordkeeping and instruction generation. The DST does **not** control gates, SCADA equipment or physical infrastructure (C-01). This repository documents the proposed architecture only; it is not the DST implementation.

**Human-in-the-loop model.** Operational decisions require human review and authorized finalization (C-09). People decide and act; the DST supports and records.

---

## 2. Organizational responsibilities

Ownership, hosting, development, data stewardship, operational authority and maintenance are **distinct responsibilities**. Do not collapse them.

| Organization | Develops | Hosts | Owns / contracts | Data stewardship | Operational authority | Maintenance | Status |
|---|---|---|---|---|---|---|---|
| **Aquatic Informatics** | AQUARIUS Cloud | AQUARIUS Cloud | — | — | — | AQUARIUS platform | Established |
| **CSKT** | — | — | Contracts for AQUARIUS | Hydrologic measurement data | CSKT Water Measurement Team performs measurement review, corrections and QA/QC | — | Established |
| **BIA** | Water Ticketing System (ArcGIS + Python) | Water Ticketing; potential DST production host | Water Ticketing | Canal-level demand (in Water Ticketing) | — | Water Ticketing | Established; **DST production hosting proposed, not approved** |
| **GEI Consultants** | The DST | Proposed: DST test servers during development and acceptance testing | — | — | — | Long-term DST maintenance **TBD** | Established (development); Proposed (test hosting) |
| **FIIP** | — | — | Intended DST owner and operational business owner | DST operational records | Daily operational decisions (authorized users finalize) | — | Intended |
| **ISO field personnel** | — | — | — | — | Manually implement physical changes at canal headworks | — | Established |

GIS ownership and hosting are **TBD** (D-12).

---

## 3. External systems

### AQUARIUS Cloud
- Developed, maintained and hosted by Aquatic Informatics; contracted by CSKT, which manages the measurement data.
- The **DST integrates with the AQUARIUS Publish API, not the WebPortal** (C-04).
- Internal AQUARIUS diagrams (03) are a **reconstructed functional view** from product documentation, not verified proprietary deployment architecture.
- **No native webhooks assumed** (C-05). Optional modules (for example HydroCorrect) are **not assumed installed or licensed**.
- AQUARIUS authentication is not assumed to be reusable by the DST (C-12).
- Interaction is outbound from the DST: proposed near-real-time **polling**; historical corrections reconciled where available APIs support it (D-03).
- CSKT's tenant documents three REST APIs (C-18): **Publish v2** (read), **Provisioning v1** (configuration) and **Acquisition v2** (write). The DST's integration remains the Publish API (C-04). Whether the DST also writes to AQUARIUS is open (D-33).
- AQUARIUS time series hold only a raw version (provisional or accepted) and a corrected version, so AQUARIUS is not an immutable record; the DST keeps its own input snapshots (P-22).
- Feedback loop: ISO physical changes may later appear as hydrologic observations in AQUARIUS — an **indirect observational loop**, not DST control.

### Water Ticketing System
- Developed and hosted by BIA; uses ArcGIS and Python; provides **canal-level irrigation demand**.
- Proposed: Water Ticketing sends a **demand-updated notification** (message queue); the DST then **retrieves** current demand. The queue carries a change signal, **not demand data**, and is **not the authoritative demand repository** (P-04).
- Retrieval interface, queue technology and event schema are TBD (D-07, D-08).
- Manual on-demand refresh and periodic reconciliation (proposed) use the same retrieval capability.

### Shared GIS Data Source
- Canal geometry, structures, monitoring locations, regional boundaries, feature identifiers.
- **Consumed independently** by Water Ticketing and by the DST. Ownership, hosting and access are TBD (D-12).
- Geographic geometry is distinct from the logical hydraulic network topology maintained in the DST.

### Weather Data Provider
- Observations and forecasts; **informational only; excluded from water balance** (C-06). Shown in views and captured in historical snapshots. Provider TBD (D-13).

### Organizational Identity Provider
- **Microsoft Entra ID / organizational SSO is a candidate, not confirmed** (C-07). A shared Microsoft tenant is not assumed (D-02). Sign-in applies to **all** DST web application views (data, decision, PDF export, historical and administration), not only administration. **Open (D-02):** whether the identity provider is the same one used by AQUARIUS Cloud and Water Ticketing is not yet identified.

---

## 4. DST logical architecture

Groupings are **logical**; components are not assumed to be microservices (C-02). Diagram 02 shows the full structure.

| Component | Canonical name (diagram label) | Role |
|---|---|---|
| Integration and synchronization | AQUARIUS Sync, Demand Sync, GIS Integration, Weather Integration | Retrieve external data and persist it locally. Synchronization never overwrites active overrides. |
| Canonical location mapping | Location Mapping | Maps external identifiers (AQUARIUS, Water Ticketing, GIS) to canonical canal/location identifiers. |
| Local synchronized data | Synchronized Data, Weather Information | Local copies of external data, separate from manual data. |
| Operational Input Resolver | Input Resolver | Resolves measurements and demands, applying manual measurements and overrides, into locally resolved inputs. |
| Compact Rule Resolver | Rule Resolver | Resolves applicable compact requirements (MEFs, RDAs, TIFs) using regional water year classification and periods. |
| Water Balance Calculator | Water Balance Calculator | Consumes **locally resolved inputs only**; never queries external systems during calculation. |
| Daily Decision Management | Daily Decisions | Working drafts, scenarios, notes, authorized finalization. |
| Historical Decision Management | Historical Decisions | Finalized snapshots, later actual actions and annotations, planned-vs-actual review. |
| Identity and Access Management | Identity + Access | DST-specific roles and permissions; backend authorization; audit. |
| Reporting and Instruction Generation | Reporting | PDF instructions from finalized schedules. |
| Application API | Application API | Logical coordinator; authorizes every request server-side. |
| Web application views | Data Views, Weather + Data Status, Decision Workspace, Historical Browser, PDF Exports, Administration | Tabular, GIS and schematic views share **the same operational state**. |
| Database domains | Access + Audit, Rules + Water Year, Manual + Overrides, Synchronized Data, Topology + Mappings, Decisions, Weather Information | One logical DST database, grouped by domain. Not separate services. |

Administered within the DST: **MEFs, RDAs and TIFs** (compact requirements) and **regional water year classifications**. RDAs depend on regional water year classifications and applicable periods (C-10). CSKT updates the current MEFs in AQUARIUS by hand on the first of each month, and the DST was asked to track MEFs separately for that reason, so the DST does not read MEFs from AQUARIUS (project team, 2026-12-09, provisional).

---

## 5. Operational workflow

| Step | Description | Diagram |
|---|---|---|
| Background synchronization | Proposed near-real-time AQUARIUS polling; event-triggered demand retrieval; GIS and weather refresh. No operational decisions. | 03, 04, 06 |
| Pre-meeting preparation | FIIP program manager prepares the daily working draft; demand is prepopulated; manual measurements and overrides added as needed. | 06 |
| Daily meeting | Participants review views and water balance results. | 06 |
| Scenario evaluation | Iterative evaluation and revision of operational alternatives. | 06 |
| Authorized finalization | Requires the decision-finalization permission; technical administration does not grant it. | 06, 07, 10 |
| Historical snapshot creation | Finalization preserves supporting data. | 07, 08 |
| PDF instruction generation | From the finalized schedule; selected subsets of actions supported. | 09 |
| Instruction distribution | Electronic distribution and/or physical printouts. Automated email is **not** a confirmed requirement. | 09 |
| Manual physical implementation | ISOs adjust canal headworks. | 09 |
| Actual action reporting | Actual implemented actions recorded against the original decision. | 07, 08 |
| Historical annotations | Appended later; never overwrite the original snapshot. | 07, 08 |

### 5.1 Current daily workflow (as observed, before the DST)

This is the process FIIP runs today, drawn in diagram 16 so it can be shown beside the proposed workflow (diagram 06). It is an **observation** from the field trip (sources A, B, C, F, G, H in `field-notes/processed-field-notes.md`), not a requirement and not a proposal. Details marked "unconfirmed" are in D-37.

| Step | What happens today | Source |
|---|---|---|
| Reconcile | Each morning operators reconcile the previous day's decisions against what the flows show. Changes at headgates, checks, reservoir outlets and pumps are not recorded as events; the only trace is the resulting flow measurements. | F, G |
| Reservoirs first | The meeting (three times a week in the irrigation season, more in high water, around the AQUARIUS screen, read as the CSKT web portal) opens with reservoir elevations. A reservoir fill estimate spreadsheet is used in weekly meetings. | A, B, H |
| Instream flows | AQUARIUS shows discharge at all gauges; points below their instream flow (red dots) are the first targets. | A, B |
| Informal inputs | Outside inputs are informal: the team looks at the National Weather Service page (weather forecast), and uses NRCS projections and some CSKT flow estimation (together "NRCS/CSKT Hydrologic Outlooks"; NRCS presents flow outlooks at CITT meetings and Shane has described snow left). Both feed the reservoirs-first check; they are not flood forecasts, which FIIP does not have. | J, K |
| Manual inputs | Readings at sites without telemetry are taken by ISOs or ditch riders and phoned in or brought to the meeting. Overrides of AQUARIUS values are made by hand and may be repeated daily. | E, G |
| Demand | Landowners order by phone or green sheet; a request is filled within 48 hours. The ISO records or delivers it and completes a green sheet, from which the ticket is updated. Orders are entered through an ArcGIS notebook; green sheets are being brought back online. Decisions on demand orders are left to the ISO. | A, B, F |
| Estimate and decide | Participants decide where to move water (south to north) using travel times and experience. Hand calculation is implied (the DST would show back-calculated flows "to avoid hand calculation"); no calculation tool was described. | A, B |
| Record | Operating decisions are not captured. They are sometimes on handwritten notes; the notable record is the Teams meeting recording. | D |
| Instruct and implement | The team takes a handwritten sheet of reservoir readings and per-structure instructions to the ISOs, who change gates in the field. Changes are not normally made on Fridays or weekends except major shifts. | A, B, H |

---

## 6. Data architecture

| Data | Rule |
|---|---|
| Synchronized source data | AQUARIUS measurements, Water Ticketing demand, GIS, weather — persisted locally; refreshed by synchronization. |
| Compact requirements | MEFs, RDAs, TIFs — administratively managed in the DST. |
| Regional water year classifications | Maintained in the DST; RDAs depend on them and on applicable periods. |
| Network topology | Logical hydraulic topology maintained in the DST, distinct from GIS geometry. |
| Reservoir reference data (proposed, P-08) | Capacity tables and curves, seasonal target and minimum pool elevations; administered in the DST (D-26). |
| BiOp nodes and flow schedule (proposed, P-09) | Adjustable schedule, separate from MEFs and TIFs; administered in the DST (D-26). |
| Manual measurements and overrides | Stored **separately** from synchronized data; external synchronization **never overwrites** active overrides (C-08). |
| Daily working drafts | Editable until finalization. |
| Finalized historical snapshots | Include applicable measurements, demands, overrides, compact requirements, water year classifications, weather context, calculations and notes. Later external changes do not silently modify them (C-11). |
| Calculation provenance | Inputs, outputs, calculation version recorded with the decision. |
| Subsequent annotations | Actual actions and notes stay associated with the original decision. |
| Reporting records | Generated instruction records trace to the finalized schedule. |

---

## 7. Security architecture

All proposed unless noted. Diagram 10.

- **Federated authentication (proposed):** Microsoft Entra ID / organizational SSO is a candidate; unconfirmed (C-07).
- **DST-specific authorization:** roles and permissions belong to the DST, not the identity provider (C-12).
- **Role-based access control** is the proposed approach (P-01); the actual roles and permissions are TBD (D-05).
- **Backend enforcement:** every API request is authorized server-side; the web application is not an authority (P-02).
- **Operational finalization** is a separate permission from **administrative** permissions (compact reference data, water year, user permissions).
- **Background integration credentials** are service credentials, separate from interactive user authentication; test and production credentials are separately authorized (P-03).
- **Audit history:** decisions and permission changes audited (P-02).

---

## 8. Development and deployment

- **GEI** develops the DST (C-13). GEI **proposes** hosting DST test servers during development and acceptance testing (P-05).
- FIIP stakeholders review and accept in the test environment.
- **BIA production hosting is proposed and subject to approval** (C-03, D-01).
- Test and production environments keep **separate databases, credentials, configurations and integration permissions** (C-14).
- **Production operates independently of GEI test infrastructure** (C-14).
- **Software release artifacts are promoted into production**; test operational records are not copied automatically (C-14).
- Long-term DST application maintenance is **TBD** (D-24).
- **Phased delivery is proposed (P-18, diagram 15):** the DST is delivered region by region. Phases are budget periods: each phase's budget covers development of its region plus maintenance of the regions already delivered. Maintenance is ongoing throughout the year, not a separate region-specific stage; only its budget is coupled to the region being developed. Each added region is targeted to be production ready by the start of its season (April 15). Phase dates, feature allocation and maintenance terms are open (D-31, D-32).

---

## 9. Terminology and semantic identifiers

Use the canonical label in diagrams; reuse the same label across diagrams where width allows (abbreviations are noted).

| Canonical term | Notes / variants in diagrams |
|---|---|
| FIIP DST (Decision Support Tool) | |
| AQUARIUS Cloud | "AQUARIUS" in 05, 09 (short form) |
| AQUARIUS Publish API | Integration point. "Publish REST API" in 02. Never "WebPortal" as an integration. |
| AQUARIUS WebPortal | Shown in 02/03 only as **not integrated** |
| Water Ticketing | "BIA Water Ticketing" in 04, 13 to name the owner |
| Shared GIS Data | Canonical label for the shared GIS source (D-12) |
| Weather Provider | Informational only |
| Identity Provider | Entra ID / SSO candidate |
| CSKT Water Measurement Team | "CSKT Water Meas. Team" in 01 (width); "Water Measurement Team" under the CSKT boundary in 11 |
| FIIP Program Manager | |
| Regional phase | A delivery phase (P-18): Phase 1 Proposal; Phase 2 Mission South; Phase 3 Mission North; Phase 4 Jocko; Phase 5 Little Bitterroot. Region names are as stated by the project team; "Lower Mission" / "Upper Mission" are not used. |
| Production ready | Meets the readiness criteria in diagram 12 for a region at the start of its season (April 15); exact acceptance is D-32. |
| ISO Field Personnel | "ISO field personnel" in prose |
| Input Resolver / Rule Resolver | Operational Input Resolver / Compact Rule Resolver |
| Water Balance Calculator | Renamed 2026-12-07 from "Mass Balance API"; prose: "water balance". Node IDs (`massbalance`, `mb`) and diagram 05 slug `mass-balance-dataflow` are unchanged for stability. |
| Daily Decisions / Historical Decisions | Daily / Historical Decision Management |

Semantic identifiers: node IDs in diagram 02 are the canonical set (for example `aqsync`, `demandsync`, `mapping`, `gisint`, `weatherint`, `oir`, `crr`, `mb`, `ddm`, `hdm`, `rep`, `iam`, `api`, `dbmanual`, `dbsource`, `dbtopo`, `dbrules`, `dbdecisions`, `dbweather`, `dbadmin`, `ui_*`). Other diagrams reuse these where the same component appears; add new IDs here before using them.

---

## 10. Decision status

### 10.1 Established requirements and project context

| ID | Statement |
|---|---|
| C-01 | The DST is decision support, not SCADA or automatic control; it does not control gates or physical infrastructure. ISOs implement changes manually. |
| C-02 | Logical components are not assumed to be microservices. |
| C-03 | BIA production hosting of the DST is not approved. |
| C-04 | The DST integrates with the AQUARIUS Publish API, not the WebPortal. |
| C-05 | No native AQUARIUS webhooks and no optional AQUARIUS modules are assumed. Aquatic Informatics confirmed on 2026-12-09 that AQUARIUS does not push to consumers (provisional notes, source G), so the DST polls (P-06). |
| C-06 | Weather is informational only and excluded from water balance. |
| C-07 | Microsoft SSO / Entra ID is unconfirmed (a candidate only). |
| C-08 | Manual measurements and overrides are stored separately from synchronized data; synchronization does not overwrite active overrides. |
| C-09 | Decisions require human review and authorized finalization; technical administration does not grant finalization authority. |
| C-10 | RDAs depend on regional water year classifications and applicable periods. |
| C-11 | Finalized decisions preserve their supporting data; later source changes do not silently modify them; annotations and actual actions stay associated with the original decision. |
| C-12 | Authorization is DST-specific; AQUARIUS authentication is not assumed reusable. |
| C-13 | GEI develops the DST; FIIP is the intended owner and operational business owner; BIA develops and hosts Water Ticketing; Aquatic Informatics develops and hosts AQUARIUS; CSKT contracts for AQUARIUS and manages the data. |
| C-14 | Test and production are separate; production is independent of GEI test infrastructure; release artifacts are promoted. |
| C-15 | Water balance consumes locally resolved inputs and never queries external systems during calculation. Shared GIS is consumed independently by Water Ticketing and the DST. |
| C-16 | CSKT measurement QA/QC in AQUARIUS follows a 3-step process, one more level of review than the USGS two-step QA/QC process. The individual steps and role assignments are not defined here. Shown on node `qa_class` ("Quality + Approval") in diagram 03. |
| C-17 | In AQUARIUS, manual field measurements are an input within the monthly 3-step QA/QC process (hydrologist review), not a separate step, and missing data is backfilled from the logger. CSKT does not manually enter data into AQUARIUS for locations without telemetry; the DST manual-entry capability (C-08) bridges that gap for water balance. Shown on `fieldmeas`, `intake_field` and `qa_review` in diagram 03. |
| C-18 | CSKT's AQUARIUS tenant (`cskt.aquaticinformatics.net`) publishes OpenAPI documentation for three REST APIs, checked 2026-12-09: **Publish v2** ([docs](https://cskt.aquaticinformatics.net/AQUARIUS/publish/v2/swagger-ui/); reads locations, time series, raw and corrected data, approvals, grades, qualifiers, corrections, ratings and field visits), **Provisioning v1** ([docs](https://cskt.aquaticinformatics.net/AQUARIUS/provisioning/v1/swagger-ui/); configures locations, time series, users, roles, parameters and approval levels) and **Acquisition v2** ([docs](https://cskt.aquaticinformatics.net/AQUARIUS/Acquisition/v2/swagger-ui/); appends or overwrites time-series points, appends grades and notes, uploads field visits and attachments). All three declare basic credentials with a session token. The existence of write and configuration APIs does not authorize the DST to use them (D-33). Aquatic Informatics said (provisional, 2026-12-09) the endpoints the DST is likely to use have long been stable and are always backwards compatible, receiving only added functionality or bug fixes; AQUARIUS is updated quarterly and CSKT is issued changelogs. *(Documented fact from the OpenAPI files; the first two URLs were given by the Aquatic Informatics representative.)* |
| C-19 | The **Amended Biological Assessment for FIIP O&M, Appendix B** (CSKT Water Management Program, February 2017, "Development and Recommendation for Bankfull Discharge Flow Schedules for Stream Reaches in the Jocko, Mission, and Post Watersheds") defines **target bankfull discharge (flushing flow) schedules**. CSKT (Brian Hogenson, Water Resources Officer) states it was adopted as a term and condition for FIIP. Each schedule is a **20-step** ramp up to and down from the bankfull peak (table on page B-16). Peaks at the regulated reaches: Middle Fork Jocko below Tabor Feeder Canal **85 cfs**, North Fork Jocko below Tabor Feeder Canal **270 cfs**, Jocko River below K Canal **740 cfs**, Mission Creek near St. Ignatius **400 cfs** (bankfull), Post Creek below F Canal **385 cfs**; Mission and Post share one schedule that peaks at 385 cfs. The reference natural-flow gages are the South Fork Jocko River (350 cfs) and Mission Creek above Mission Reservoir (355 cfs). The objective is to attain bankfull each year, limited by water availability. Each year the schedule is adapted: every step is reduced by the percent the forecast April to September volume falls below the 30-year average (37,000 ac-ft South Fork Jocko, 30,000 ac-ft Mission Creek; generally the 50th-percentile forecast), and it is triggered about 10 days before the estimated peak date (NRCS SNOTEL forecasts and the SWE melt-out probability curves). If it must be reduced, the ascending steps are shortened or steepened, not the recession. The CSKT-FIIP-USFWS technical teams coordinate the timing each year, and the Middle Fork schedule needs technical-team review before use. *(Documented fact from the document; page B-16 values were read by OCR from a scan and are unverified against the original; the Mission 400 versus 385 cfs difference is part of D-26.)* |
| C-20 | Under the CSKT-Montana Water Compact, Appendix 3.2 (River Diversion Allowances, pdf pp. 59 to 63), RDAs apply from April 15 through September 15, and the period may be extended to no later than October 15. Some areas are not restricted to that period: Tabor Feeder Canal, Flathead River Pumping Plant, Placid Canal Diversion, McGinnis Diversion and Alder Diversion (not restricted at all); Pablo Feeder Canal, Upper Mission Creek and Upper Crow Creek (not restricted when the purpose is to convey water to reservoirs). Every other area uses the default period. Detail of C-10. *(Compact reference, `reference/compact-bluebook/tables/appendix-3-2.json`; that transcription is unverified until checked against the original pages; who declares an extension: D-38.)* |

### 10.2 Proposed implementation approaches

| ID | Approach |
|---|---|
| P-01 | Role-based access control with twelve DST permission groups (operational viewing; daily draft preparation; manual measurements and overrides; data refresh; water balance execution; decision schedule preparation; decision finalization; PDF instruction generation; historical annotations; compact reference data, regional water year and user permission administration). Finalization is separate from administration. |
| P-02 | Authorization enforced in the application backend; decisions and permission changes audited. |
| P-03 | Background integrations use service credentials, separate from interactive user sessions; test and production credentials separately authorized. |
| P-04 | Event-triggered demand retrieval: demand-updated notification via a message queue, then retrieval. Plus manual refresh and periodic reconciliation. |
| P-05 | GEI-hosted test servers for development and acceptance testing. |
| P-06 | Near-real-time AQUARIUS polling; reconcile historical corrections where APIs support it. AQUARIUS collects data every 15 minutes but publishes it hourly (project team), so polling more often than hourly gains nothing; "near-real-time" means hourly. The Publish API documents a changes-since token on its time series list, and lists of corrections, approval transactions and metadata changes (C-18); whether CSKT's account can read them is D-03. |
| P-07 | BIA as potential production host (subject to approval, D-01). BIA's AWS was mentioned in the 2026-12 field trip as a likely hosting environment; that is not a decision (D-22). Other options named in the field trip are a FIIP office host and BIA staff in Portland or Denver (sources E, F; draft field trip report); none is a decision (D-01, D-22). |
| P-08 | Reservoir reference data administered in the DST alongside the other compact reference data: CITT capacity tables and curves, seasonal target and minimum pool elevations, operating versus total capacity. Seasonal guide curves (for example Tabor's spawning-habitat bands) and storage-dependent leakage curves (Tabor to Dry Creek; the curve is being developed by FIIP/CSKT staff) are part of this data. Source and update process: D-26. *(From the 2026-12 field trip; proposed, not confirmed.)* |
| P-09 | BiOp nodes and an adjustable BiOp flow schedule administered in the DST as reference data separate from MEFs and TIFs, with the BiOp memo available to users. Applied by the Rule Resolver. Source and update process: D-26. *(Field trip; proposed.)* |
| P-10 | Demand retrieved from Water Ticketing carries order states requested, active and completed. A scheduled state is deferred to year 2. Retrieval interface: D-07. *(Field trip; proposed.)* |
| P-11 | Secretarial ditch diversions and C-acre demand are recorded through the manual and override path, flagged to operators, and counted against the applicable RDA. The same flag serves the MEF18 case: when the water balance says an MEF is met but the measured flow is not, the DST flags secretarial demand as the likely cause (FIIP does not order or know of that demand). Accounting approach: D-27. *(Field trip; proposed; may be deferred.)* |
| P-12 | The Water Balance Calculator's analysis outputs also include reservoir fill projection and RDA burn-down by division, from the same locally resolved inputs. *(Field trip; proposed.)* |
| P-13 | Data Views include an instream-flow status view of every site against its MEF or TIF. *(Field trip; proposed.)* |
| P-14 | The Rule Resolver treats an MEF as not required when natural flow cannot support it, and the instream-flow status view (P-13) shows such an MEF as excused rather than missed. The exemption and the natural-flow definition are unconfirmed: D-28 (and D-11). *(Field trip, source C; proposed; conflicts with the earlier "met at all times" reading.)* |
| P-15 | Location Mapping and Topology + Mappings also hold aliases for the same location: FIIP names are displayed, CSKT names stay available, and AQUARIUS and Water Ticketing names resolve to one canonical location. Alias authority and maintenance: D-29. *(Field trip, sources C and D; proposed.)* |
| P-16 | The Input Resolver and Data Views flag questionable or out-of-date inputs and recent overrides of a data point. Overrides are available for flows pulled from AQUARIUS, flows at ungaged points and operational (as opposed to design) capacities, all held in Manual + Overrides (C-08). The draft field trip report gives data older than about 12 hours as an example limit that prompts manual entry; the limit is not set (D-09). Freshness rules: D-09; precedence and expiry: D-10. *(Field trip, source C; proposed.)* |
| P-17 | The modeled network may extend up to Placid Creek (Upper and Lower Jocko Reservoirs and the Middle Fork and North Fork Jocko diversions feeding the Tabor Feeder) and include Crow Reservoir storage, Crow pump flows and Pablo, with Mission North reservoirs and MEF points (Mud Creek, Middle Crow, South Crow) shown with status. Scope and phasing: D-30. *(Field trip, source C; proposed.)* |
| P-18 | Phased, region-by-region delivery: Phase 1 is the proposal (this portfolio and the field trip); Phase 2 delivers the DST supporting the Mission South region; Phase 3 adds Mission North; Phase 4 adds Jocko; Phase 5 adds Little Bitterroot. Phases are budget periods: each phase's budget funds development of its region and maintenance of the regions already delivered. Maintenance is ongoing throughout the year and is not specific to a region; only its budget is coupled to the region being developed. The target for each added region is production ready at the start of its season (April 15). Test and production stay separate (C-14) and BIA production hosting is still not approved (C-03, D-01). Phase dates, feature allocation and maintenance terms: D-31, D-32. *(GEI planning; proposed, not agreed with FIIP.)* |
| P-19 | AQUARIUS test access uses **zoned test locations and time series inside CSKT's existing tenant**, separated from production data, instead of a separate test instance. The Aquatic Informatics representative said a separate instance would not be worth its cost for the access needed, and raised no concern about rate limiting or effect on production performance (the OpenAPI files document no rate limits). Narrows D-06 for AQUARIUS only; C-14 still applies to the DST. *(AQUARIUS meeting 2026-12-09, source G; provisional, not confirmed in writing.)* Placement is by folder: a location can be in only one folder at a time, and user IDs can be limited to a folder, which isolates test from production data. The test folder is isolated for a particular user group, this is Aquatic Informatics' recommendation, and no separate license or seat is needed (project team, stated 2026-12-14 from the same meeting; provisional, confirm in writing). *(Sources G, I.)* |
| P-20 | The DST calls AQUARIUS with a **machine-to-machine service credential**, not a person's login (extends P-03). AQUARIUS supports OpenID Connect, username and password, and Azure sign-in (presumed Microsoft Entra ID; to confirm). The OpenAPI files describe session-token authentication (`POST /session`, token kept alive up to one hour). Aquatic Informatics' call report says machine-to-machine access to CSKT's AQUARIUS goes through a **user ID and password**, but the project team reports Tom said a username and password is **not required** and the credential is token-based (JWT or OpenID); the working assumption is therefore a token-based service credential, with expiry and rotation designed by GEI with CSKT around how CSKT operates (project team, stated 2026-12-14; provisional, sources disagree, confirm in writing and in D-03). Aquatic Informatics raised no license or access restriction for GEI; CSKT grants the permissions and provides the access, so the DST needs no license of its own (project team, provisional). *(Sources G, I and C-18; proposed.)* |
| P-21 | DST **user** sign-in would likely use the same mechanism as Water Ticketing, through BIA's infrastructure. DST users would not reuse the Microsoft login CSKT uses, because FIIP owns the DST. Microsoft Entra ID as the provider stays unconfirmed (C-07); D-02 remains open. *(Source G; provisional.)* |
| P-22 | AQUARIUS time series have two versions only: raw data (provisional or accepted) and corrected data, with no intermediate versions, so AQUARIUS history is not an immutable audit record. Neither Aquatic Informatics nor CSKT (Brian Hogenson) objected to the DST holding snapshot copies of AQUARIUS data in its own database (tacit, not in writing). The DST captures its own snapshot of the inputs behind a finalized decision (C-11) instead of relying on AQUARIUS to reproduce them. The Publish API records no change time per value (a point is a timestamp and a value): change time exists per series (`LastModified`) and per time range (approvals, grades, qualifiers, corrections carry the date applied). Whether that history could rebuild a past state is not assessed (D-03, D-18). The call report (source I) adds that data becomes immutable once approved; approved data can be **unlocked** (project team, stated 2026-12-14 from the same meeting; provisional), so approval is not a guarantee that a past state is preserved and the DST must not rely on audit-level access to AQUARIUS for historical decisions; the snapshot approach stands. How approval locks data and whether an unlock appears in the changes-since feed is unconfirmed (D-03, D-18). *(Sources G and I; provisional.)* |
| P-23 | The browser application **never calls AQUARIUS directly**; only the backend does (AQUARIUS Sync, through the Publish API). A service credential cannot be held in browser code (P-20), and the browser must not reach any write or configuration API (C-18, D-33). Synchronization persists to the local database so that water balance, overrides, freshness flags and snapshots work from one stored copy (C-15, P-16, P-22), and backend access control applies (P-02). CORS is not the reason: the Publish API answers cross-origin requests with `Access-Control-Allow-Origin: *` (checked 2026-12-09). The Web Portal does not, which is why the fill-estimate prototype needed a proxy; the portal is not an integration (C-04). *(Architect reasoning after the 2026-12-09 meeting; proposed.)* |
| P-24 | Reservoir operating limits are held with the reservoir reference data (P-08) and applied by the Rule Resolver as warnings, not as controls (C-01). The draft field trip report lists: Mission Dam two-stage fill restriction (3 feet below the spillway in spring, 1 foot after runoff); McDonald Safety of Dams drawdown limit of 2.0 feet per day between 3,592.5 and 3,598.0 feet; Lower Crow 400 cfs discharge restriction and Safety of Dams level schedule (2,825.0 feet until July 15, 2,835.0 feet after, 2,849.9 feet from August 1 to September 30, back to 2,825.0 feet after September 30); and a Tabor Feeder change limit of roughly 40 to 50 cfs per day (unit unconfirmed). These are restrictions on rate of change, level and discharge, in addition to the pool elevations P-08 already holds. Values and update process: D-26. *(Field trip, sources B and C and the draft field trip report, 2026-12-08; proposed; values not verified against the CITT and Safety of Dams documents.)* |
| P-25 | The daily working draft (F-42) carries a 15-day reservoir marching order, entered and adjusted daily and prepopulated from the previous day's draft, so decisions record the planned reservoir sequence. It is part of the Daily Decisions record, not a separate system. Whether it also drives projected levels in the water balance is open (D-14, D-15). *(Field trip, source F, draft report; proposed.)* |
| P-26 | The water balance is calibrated against the 1992-to-present record for dry, normal and wet years to fine-tune default travel times, losses and gains (F-16, F-17), with canal efficiency values users can override (an aggregate of about 18 to 20 percent loss was reported; about 3 percent could be modeled as tail-end operational loss). Calibration is a method question and stays tied to the methodology decision (D-14). *(Field trip, source C and the draft report; proposed.)* |
| P-27 | Reservoir status is shown as teacup diagrams that distinguish operating level from total storage, alongside the previous day's storage so the recent fill or drawdown rate is visible. This is intended to replace the reservoir fill spreadsheet used in operations meetings. Part of Data Views (P-13); calculations are P-12. *(Field trip, sources A and C and the draft report; proposed.)* |
| P-28 | A decision's ISO instruction items (diagram 09, PDF instructions) are structured per structure or reach: an **action** (for example cut, put up, close, pull boards, open or adjust gates, stage down), a **target** that is either a flow in cfs, a gate setting (percent open, with a flow per gate) or a rate of change (for example 50 cfs at a time), and a **timing or order** (now, late afternoon, which structure first). The instructions open with the day's reservoir elevations, as the handwritten sheet does today, taken from the same inputs as the finalized decision (C-11). The DST still issues text for people to carry out (C-01). Grouping and contents: D-19. *(Field trip, source H: handwritten ISO notes of 6/29 and 7/1; proposed; readings of the handwriting unconfirmed.)* |
| P-29 | A Water Ticketing order retrieved as demand (P-10) keeps the fields of the current green sheet where Water Ticketing holds them: operator, tract number, **order type** (1-ON, 2-CHANGE FLOW, 3-OFF), delivery date and time, flow, lateral or canal, turnout number and comments. Flow is the **total flow to the tract after the order**, so a change or an off order (0.0) replaces the prior total rather than adding to it, and the order type is separate from the state (requested, active, completed). Aggregation to canal-level demand is the DST's job and uses the GIS tract and canal keys (D-12). Which of these fields Water Ticketing exposes to the DST: D-07. *(Field trip, source H: blank green-sheet Water Orders form; proposed; the digital form is BIA's design, so this is a request for retrieval content, not a design of Water Ticketing.)* |
| P-30 | The BiOp reference data (P-09) also holds the **bankfull flow schedules** of C-19 per reach: the 20-step ramp, the reference gage and the 30-year volume baseline. For a season the DST shows the target schedule next to the instream-flow status view (P-13), scaled by the forecast volume as percent of average and positioned from an entered or estimated peak date. It is guidance for the people who agree the year's schedule, not a control (C-01); the DST does not decide whether the schedule runs, and it is set aside in flood like other BiOp flows. Where the forecast and peak-date inputs come from (NRCS, SNOTEL, F-08) and whether the DST calculates them: D-26. *(Appendix B, source K; proposed.)* |
| P-31 | The DST holds the RDA period per RDA administrative area, from C-20: the default period, unrestricted, or unrestricted when conveying water to reservoirs, and counts use against the RDA over that period. Where a data source cannot separate irrigation from reservoir conveyance (the CSKT Web Portal keeps one daily RDA diversion value per area), the full series is counted and labelled as including reservoir conveyance. Until D-38 is decided the end date is September 15 and no extension is assumed. *(UI demo review, 2026-12-15; proposed.)* |
| P-32 | Until a forecast source for inflows exists (D-39), the near-term view holds each inflow at current conditions: the latest AQUARIUS reading at its gage, or its configured mean where it has no gage. The operator may enter an expected inflow by hand; it is a manual setting, kept separate from synchronized data and recorded in the finalized snapshot like any other override. A preset to the configured mean is offered, labelled as a seasonal average and not a forecast. Weather and snow information (NWS forecast, SNOTEL, NRCS water supply forecasts) is shown beside the inflows as context for that judgement and, per C-06, never feeds the calculation. The DST does not synthesize an inflow forecast. *(UI demo review, 2026-12-18; proposed.)* |
| P-33 | **Observations are kept apart from operations.** An *observation* is the state of the system now at a control point: a synchronized gage reading, a manual value entered for a point with no gage, or a correction of a reading known to be wrong. An *operation* is an operator decision (setpoint, release, demand). Every consumer of a flow (MEF status, delivery, reservoir fill, the water balance start values, map and table views) reads the **resolved observation** through one path, which carries the value, its source (gauge, manual, corrected or missing), the original reading and its age, so no view shows a value another view has corrected. A correction replaces only the latest reading, never the stored synchronized series (C-08, P-16); the original stays visible beside it, and the entry records who, when and why. A correction lapses when the scenario day changes unless an operator confirms it again, so a stale fix cannot silently override later data (precedence and expiry: D-10). At a point inside the network the water balance computes the flow itself; the observation is **compared** with the computed flow and the difference shown. An operator may then **reconcile** it explicitly: the difference becomes a gain or loss override on the reach feeding the point, so the water stays accounted for, the change is visible and clearable, and downstream results follow it. The balance is never forced to match an observation without that explicit step. The reconciled gain or loss is a plug that balances the numbers, not a finding about where water went, and is not a calibration (P-26). Finalized decisions snapshot the observation, any correction with its original value, and any reconciliation (C-11). *(UI demo review, 2026-12-18; proposed; extends P-16.)* |
| P-34 | **Canal demand table shows request, secretarial demand, loss and total demand.** Per canal: the request (Water Ticketing stand-in, P-04), a manually entered secretarial demand (P-11, flagged as manual), the routing's loss, and total demand (request + secretarial + loss, the flow needed at the canal head). Secretarial demand is added to the canal's demand in the water balance and the planned delivery, so a shortfall includes it; this is a UI-demo choice pending D-27 (how secretarial diversions are accounted and counted against RDAs). *(Request from Bryan Thoreson, 2026-12-18; proposed.)* |
| P-35 | **Demand totals at control points.** The Daily Operation view adds up total demand (request + secretarial demand + loss, P-34) per canal and gives totals at: Mission Creek at the Mission Split (Mission B, C and 6C); the Tabor Reservoir outlet (the same plus Mission A, Mission F and DC-2); and the McDonald Reservoir release (Post F plus other canals, canal list open, D-40). Operators can also enter the flow to be delivered or released at Kicking Horse Reservoir, the Mission Reservoir outflow and the Tabor outflow; these entries are manual and shown beside the totals only. The totals are a planning aid and do not feed the water balance. *(Request from Bryan Thoreson, 2026-12-18; proposed; canal lists unconfirmed, D-40.)* |

### 10.3 Unresolved decisions (do not invent answers)

| ID | Decision |
|---|---|
| D-01 | BIA production hosting approval |
| D-02 | Authentication provider and tenant arrangements; cross-organizational identity federation. Proposed direction: DST users sign in through BIA's infrastructure like Water Ticketing, not through CSKT's Microsoft login (P-21); AQUARIUS service access is separate (P-20). Whether Entra ID is the provider remains open |
| D-03 | AQUARIUS API permissions (which of the documented Publish API operations CSKT's DST account can use, and which token-based mechanism (JWT or OpenID) CSKT sets up and how its expiry and rotation are designed, since a service user ID and password is reported as not required, P-20) and historical revision capabilities (raw and corrected versions only, with approval making data immutable, P-22; whether corrections and approval history can rebuild a past state) |
| D-04 | Final GEI test hosting arrangement |
| D-05 | Actual DST roles and permissions; security authorization requirements |
| D-06 | Availability of external-system test interfaces. AQUARIUS: zoned test locations and series in CSKT's tenant proposed (P-19); Water Ticketing and GIS still open; folder isolation for a user group and no extra license or seat are reported as the recommended approach (provisional; confirm in writing) |
| D-07 | Water Ticketing demand retrieval interface, including which order fields it returns (the green-sheet fields and order type in P-29) |
| D-08 | Message queue technology and event schema |
| D-09 | Measurement freshness and quality acceptance rules |
| D-10 | Override precedence, expiration and carry-forward behavior |
| D-11 | Exact compact applicability rules |
| D-12 | GIS ownership, hosting and access |
| D-13 | Weather provider |
| D-14 | Water balance calculation methodology |
| D-15 | Automatic versus manual calculation triggers |
| D-16 | Handling of new source data during active meetings |
| D-17 | Formal decision amendment procedures |
| D-18 | Historical snapshot implementation |
| D-19 | ISO report grouping and contents, including how an instruction states its target (cfs, gate percent with flow per gate, or rate of change), its timing and order, and where the gate-percent to flow relationship comes from (P-28). *(Field trip, source H.)* |
| D-20 | Electronic versus physical instruction distribution |
| D-21 | Automated email delivery (not a confirmed requirement) |
| D-22 | Production deployment technology |
| D-23 | Monitoring, backups and disaster recovery |
| D-24 | Long-term DST application maintenance responsibility |
| D-25 | Historical retention requirements |
| D-26 | Source and update process for reservoir and BiOp reference data (who supplies capacity tables, target elevations, operating limits such as Safety of Dams rates and level schedules (P-24), BiOp nodes and schedules, and how changes reach the DST; for the bankfull flow schedules (C-19, P-30), who agrees each year's schedule, whether the DST only records it or also scales it from the forecast volume and estimates the peak date, where those NRCS and SNOTEL inputs come from, whether the Mission Creek 400 cfs bankfull against the 385 cfs shared-schedule peak is intended, and how the 385 cfs Post Creek peak relates to the 350 cfs McDonald outlet limit noted by the team) |
| D-27 | Secretarial ditch accounting approach (how their diversions and C-acre delivery are recorded and counted against RDAs, and whether this is deferred); includes the MEF18 trigger for flagging secretarial demand |
| D-28 | MEF applicability when natural flow cannot support the requirement: whether the exemption applies, how natural flow is calculated (working assumption to confirm: inflow to Mission Reservoir for Mission Creek and inflow to McDonald Reservoir for Post Creek), and how an excused MEF is shown. Related to D-11 |
| D-29 | Location alias handling: which names are displayed (FIIP names proposed), which system is authoritative for each canonical name, and who maintains aliases across FIIP, CSKT, AQUARIUS and Water Ticketing |
| D-30 | Modeled network extent for each regional phase (P-18): which of Placid Creek and the Jocko reservoirs and diversions, Crow Reservoir and pumps, Pablo, and Mission North reservoirs and MEF points belong to which phase |
| D-31 | Feature allocation to regional phases: which features (F-nn) each phase delivers, which are shared foundation built once (for example in Phase 2) and which are regional configuration, and how the feature inventory's Initial / Year 2 / Later values map onto phases |
| D-32 | Phase schedule and maintenance terms: the calendar year of each April 15 target, what "production ready" requires per region (readiness criteria in diagram 12), when development ends and maintenance begins, whether earlier regions are maintained while later ones are developed, and who maintains each phase (related to D-24) |
| D-33 | Whether DST-entered manual measurements are written back to AQUARIUS, and where calculation rules live. Writing is technically possible through the Acquisition API (append points) and AQUARIUS could then run the calculations to keep computation uniform; centralizing the rules there would reduce rebuilding that tooling in the DST. Open: CSKT's concern about FIIP-owned data stored in a CSKT-owned system, data ownership and retention, and how this fits C-08 (separate manual data), C-15 (water balance reads locally resolved inputs) and C-17 (CSKT does not enter data for non-telemetry locations). The manual data points the DST needs are not in AQUARIUS today, and a location cannot belong to more than one location group there (project team; Elijah Cahoon handles the grouping). An append-only account scoped to one folder, unable to overwrite CSKT's series, is reported as possible, and written-back FIIP measurements could be kept separate and isolated as FIIP-owned data (project team, stated 2026-12-14 from the same meeting; provisional). Today FIIP does no administration in AQUARIUS and only performs read operations. *(AQUARIUS meeting 2026-12-09, source G.)* |
| D-34 | Network exposure of the DST: whether it is reachable from the public internet or restricted (for example to BIA or FIIP networks), including whether ISOs can reach it from phones (F-64). AQUARIUS is publicly available, so it places no IP allow-list or network requirement on the DST host (provisional, source G). Related to D-01, D-02 and D-22. *(AQUARIUS meeting 2026-12-09, source G.)* |
| D-35 | Where quota is tracked and prorated: in the DST or in Water Ticketing. The draft field trip report says quotas are based on RDA use by sublateral, tracked at the tract level in ordering and delivery accounting and adjusted at the end of the season, which suggests Water Ticketing holds the tract-level data; whether the DST needs quota (F-33) and what it would read is unresolved. Related to D-07 and D-14. *(Field trip, sources A, B and the draft report.)* |
| D-36 | Path for pump data (Crow Creek and Flathead River pumps) into the DST: manual entry, FIIP's SCADA server through the Helena integrator, adding it to CSKT's data with restricted visibility (a GOES transmitter for AQUARIUS Connect, or the Acquisition API, AQ-40), or a combination. Also open: whether the Flathead plant reports to SCADA and the unit of pump volumes (cfs or acre-feet). Related to D-03, D-33 and C-08. *(Field trip, sources A, B, E and the draft report.)* |
| D-37 | How the current daily process runs in detail, to confirm the as-is diagram (16) with FIIP: who prepares and attends each meeting and how often; how the meeting sees demand today (ArcGIS views, green sheets or the ISOs' knowledge); who writes and carries the handwritten ISO sheet; whether hand calculation is used and for what; how reconciliation of the previous day is done; and how, how often and by whom the informal weather, NRCS projection and CSKT flow-estimate inputs are gathered and whether any is recorded. *(Field trip, sources A, B, D, F, G, H, J, K; observation only.)* |
| D-38 | Who declares an extension of the RDA period beyond September 15 (up to October 15, C-20), how the declaration is recorded in the DST (per year, per area or for all areas), and who may enter it. Until decided the DST assumes September 15 and no extension (P-31). *(Compact Appendix 3.2; UI demo review, 2026-12-15.)* |
| D-39 | Source of near-term inflow forecasts. The modelers know of no good source (2026-12-18). Open: whether FIIP or CSKT already produce any inflow estimate to use (the as-is process uses NRCS projections and some CSKT flow estimation, D-37); whether a simple rule such as recession from the current reading is acceptable; whether the gap is accepted and inflows are held or entered by hand (P-32); and who owns entering them. *(Modelers, 2026-12-18; UI demo review.)* |
| D-40 | Which canals count at each control point's demand total (P-35). Open, from Bryan Thoreson's description (2026-12-18); the Compact booklet does not answer them: (1) does Mission H stay out of the Mission Split and Tabor totals; (2) the Tabor outlet total's canals (Mission B, C, 6C, A, F and DC-2) and how Mission A's Pablo Feeder branch is counted; (3) what "demand north of South Crow Creek" covers for the McDonald release, and whether order entry is done for all of FIIP; (4) which Pablo Feeder turnouts count at McDonald; (5) whether "A Canal and B Canal" means Post A and Post B; (6) whether to enter flows to be delivered at Kicking Horse Reservoir, Mission Reservoir outflow and Tabor outflow, and whether they should compare with the totals; (7) how the order hours are counted: orders starting in the next 12 hours plus orders continuing beyond the next 12 hours (to coordinate with FIIP). |

---

## 11. Diagram index

See `portfolio-manifest.json` for the authoritative inventory (IDs, paths, audiences, validation, unresolved decisions per diagram). The proposed feature inventory and its capability map (14) are in `feature-inventory.md`; they propose features and define no requirements, so they are not part of the `C-`, `P-` and `D-` registers above.

| # | Diagram | Type | Primary reference sections |
|---|---|---|---|
| 01 | System Context | architecture | 1, 2, 3 |
| 02 | Logical Application Architecture | architecture | 4 |
| 03 | AQUARIUS Functional Architecture | architecture | 3 |
| 04 | Water Ticketing Integration | sequence | 3, 6 |
| 05 | Water Balance Data Flow | dataflow | 4, 6 |
| 06 | Daily Decision Workflow | workflow | 1, 5 |
| 07 | Daily Decision Record Lifecycle | lifecycle | 5, 6 |
| 08 | Historical Data and Provenance | dataflow | 6 |
| 09 | ISO Instructions and Physical Implementation | workflow | 5 |
| 10 | Identity and Access Management | architecture | 7 |
| 11 | Organizational Ownership and Hosting | architecture | 2, 8 |
| 12 | Development-to-Production Workflow | workflow | 8 |
| 13 | Test and Production Deployment Architecture | architecture | 8 |
| 14 | Feature Capability Map | tree | 4, 5 |
| 15 | Phased Delivery Roadmap | waterfall (Gantt-style) | 8, P-18 |
| 16 | Current Daily Workflow (as observed) | workflow | 1, 5.1 |

## 12. Visual and naming conventions

- **Preset:** `blueprint` for every diagram. **Quality profile:** `showcase` where it validates (01, 07, 09, 11); `standard` for dense diagrams (see `validation/validation-report.md`).
- **Colors / semantic types (Archify native):** frontend (blue), backend/DST logic (green), database (purple), cloud / external service (amber), security / identity (red), message bus (orange), external actor (grey). Do not introduce new colors.
- **Boundaries:** one boundary per organization or environment; boundary labels state the organization and, where relevant, `PROPOSED` / `not approved`.
- **Arrows:** solid = established or primary path; dashed = proposed, asynchronous or informational; purple dashed = async/proposed notification. Architecture arrows generally follow **data/responsibility direction** (02, 03, 05); diagram 13 draws arrows in the **initiating-connection direction** (workers → external API, labelled "authorized").
- **Scope and open items:** every diagram has a `Scope` card (cyan) and an `Open items` card (amber), in that order, before any other card. Open items cite the `D-` IDs of §10.3 and match the diagram's `unresolvedDecisions` in `portfolio-manifest.json`.
- **Status in labels:** proposed or unresolved items carry "proposed", "TBD", or "not approved" in a label, sublabel, tag or explanation.
- **Numbering:** `NN-<slug>/` directories, numbers 01–16, stable.
