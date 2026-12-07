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

**FIIP operational objectives.** The Flathead Indian Irrigation Project (FIIP) needs one tool to support daily irrigation operations: bring together hydrologic measurements and canal-level irrigation demand, run mass balance calculations, let staff evaluate operational alternatives, record the daily operational decision, give instructions to ISO field personnel, and keep a historical record of every decision.

**Daily decision-making workflow** (diagram 06):

1. Background synchronization keeps measurements, demands, GIS and weather current.
2. The FIIP program manager prepares the daily working draft before the daily meeting.
3. Meeting participants review tabular, GIS and schematic views and mass balance results, and evaluate operational alternatives.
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
- Observations and forecasts; **informational only; excluded from mass balance** (C-06). Shown in views and captured in historical snapshots. Provider TBD (D-13).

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
| Mass Balance API | Mass Balance API | Consumes **locally resolved inputs only**; never queries external systems during calculation. |
| Daily Decision Management | Daily Decisions | Working drafts, scenarios, notes, authorized finalization. |
| Historical Decision Management | Historical Decisions | Finalized snapshots, later actual actions and annotations, planned-vs-actual review. |
| Identity and Access Management | Identity + Access | DST-specific roles and permissions; backend authorization; audit. |
| Reporting and Instruction Generation | Reporting | PDF instructions from finalized schedules. |
| Application API | Application API | Logical coordinator; authorizes every request server-side. |
| Web application views | Data Views, Weather + Data Status, Decision Workspace, Historical Browser, PDF Exports, Administration | Tabular, GIS and schematic views share **the same operational state**. |
| Database domains | Access + Audit, Rules + Water Year, Manual + Overrides, Synchronized Data, Topology + Mappings, Decisions, Weather Information | One logical DST database, grouped by domain. Not separate services. |

Administered within the DST: **MEFs, RDAs and TIFs** (compact requirements) and **regional water year classifications**. RDAs depend on regional water year classifications and applicable periods (C-10).

---

## 5. Operational workflow

| Step | Description | Diagram |
|---|---|---|
| Background synchronization | Proposed near-real-time AQUARIUS polling; event-triggered demand retrieval; GIS and weather refresh. No operational decisions. | 03, 04, 06 |
| Pre-meeting preparation | FIIP program manager prepares the daily working draft; demand is prepopulated; manual measurements and overrides added as needed. | 06 |
| Daily meeting | Participants review views and mass balance results. | 06 |
| Scenario evaluation | Iterative evaluation and revision of operational alternatives. | 06 |
| Authorized finalization | Requires the decision-finalization permission; technical administration does not grant it. | 06, 07, 10 |
| Historical snapshot creation | Finalization preserves supporting data. | 07, 08 |
| PDF instruction generation | From the finalized schedule; selected subsets of actions supported. | 09 |
| Instruction distribution | Electronic distribution and/or physical printouts. Automated email is **not** a confirmed requirement. | 09 |
| Manual physical implementation | ISOs adjust canal headworks. | 09 |
| Actual action reporting | Actual implemented actions recorded against the original decision. | 07, 08 |
| Historical annotations | Appended later; never overwrite the original snapshot. | 07, 08 |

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
| ISO Field Personnel | "ISO field personnel" in prose |
| Input Resolver / Rule Resolver | Operational Input Resolver / Compact Rule Resolver |
| Mass Balance API | |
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
| C-05 | No native AQUARIUS webhooks and no optional AQUARIUS modules are assumed. |
| C-06 | Weather is informational only and excluded from mass balance. |
| C-07 | Microsoft SSO / Entra ID is unconfirmed (a candidate only). |
| C-08 | Manual measurements and overrides are stored separately from synchronized data; synchronization does not overwrite active overrides. |
| C-09 | Decisions require human review and authorized finalization; technical administration does not grant finalization authority. |
| C-10 | RDAs depend on regional water year classifications and applicable periods. |
| C-11 | Finalized decisions preserve their supporting data; later source changes do not silently modify them; annotations and actual actions stay associated with the original decision. |
| C-12 | Authorization is DST-specific; AQUARIUS authentication is not assumed reusable. |
| C-13 | GEI develops the DST; FIIP is the intended owner and operational business owner; BIA develops and hosts Water Ticketing; Aquatic Informatics develops and hosts AQUARIUS; CSKT contracts for AQUARIUS and manages the data. |
| C-14 | Test and production are separate; production is independent of GEI test infrastructure; release artifacts are promoted. |
| C-15 | Mass balance consumes locally resolved inputs and never queries external systems during calculation. Shared GIS is consumed independently by Water Ticketing and the DST. |
| C-16 | CSKT measurement QA/QC in AQUARIUS follows a 3-step process, one more level of review than the USGS two-step QA/QC process. The individual steps and role assignments are not defined here. Shown on node `qa_class` ("Quality + Approval") in diagram 03. |
| C-17 | In AQUARIUS, manual field measurements are an input within the monthly 3-step QA/QC process (hydrologist review), not a separate step, and missing data is backfilled from the logger. CSKT does not manually enter data into AQUARIUS for locations without telemetry; the DST manual-entry capability (C-08) bridges that gap for mass balance. Shown on `fieldmeas`, `intake_field` and `qa_review` in diagram 03. |

### 10.2 Proposed implementation approaches

| ID | Approach |
|---|---|
| P-01 | Role-based access control with twelve DST permission groups (operational viewing; daily draft preparation; manual measurements and overrides; data refresh; mass balance execution; decision schedule preparation; decision finalization; PDF instruction generation; historical annotations; compact reference data, regional water year and user permission administration). Finalization is separate from administration. |
| P-02 | Authorization enforced in the application backend; decisions and permission changes audited. |
| P-03 | Background integrations use service credentials, separate from interactive user sessions; test and production credentials separately authorized. |
| P-04 | Event-triggered demand retrieval: demand-updated notification via a message queue, then retrieval. Plus manual refresh and periodic reconciliation. |
| P-05 | GEI-hosted test servers for development and acceptance testing. |
| P-06 | Near-real-time AQUARIUS polling; reconcile historical corrections where APIs support it. |
| P-07 | BIA as potential production host (subject to approval, D-01). |
| P-08 | Reservoir reference data administered in the DST alongside the other compact reference data: CITT capacity tables and curves, seasonal target and minimum pool elevations, operating versus total capacity. Source and update process: D-26. *(From the 2026-12 field trip; proposed, not confirmed.)* |
| P-09 | BiOp nodes and an adjustable BiOp flow schedule administered in the DST as reference data separate from MEFs and TIFs, with the BiOp memo available to users. Applied by the Rule Resolver. Source and update process: D-26. *(Field trip; proposed.)* |
| P-10 | Demand retrieved from Water Ticketing carries order states requested, active and completed. A scheduled state is deferred to year 2. Retrieval interface: D-07. *(Field trip; proposed.)* |
| P-11 | Secretarial ditch diversions and C-acre demand are recorded through the manual and override path, flagged to operators, and counted against the applicable RDA. Accounting approach: D-27. *(Field trip; proposed; may be deferred.)* |
| P-12 | The Mass Balance API's analysis outputs also include reservoir fill projection and RDA burn-down by division, from the same locally resolved inputs. *(Field trip; proposed.)* |
| P-13 | Data Views include an instream-flow status view of every site against its MEF or TIF. *(Field trip; proposed.)* |

### 10.3 Unresolved decisions (do not invent answers)

| ID | Decision |
|---|---|
| D-01 | BIA production hosting approval |
| D-02 | Authentication provider and tenant arrangements; cross-organizational identity federation; whether the provider is the same one used by AQUARIUS Cloud and Water Ticketing |
| D-03 | AQUARIUS API permissions and historical revision capabilities |
| D-04 | Final GEI test hosting arrangement |
| D-05 | Actual DST roles and permissions; security authorization requirements |
| D-06 | Availability of external-system test interfaces |
| D-07 | Water Ticketing demand retrieval interface |
| D-08 | Message queue technology and event schema |
| D-09 | Measurement freshness and quality acceptance rules |
| D-10 | Override precedence, expiration and carry-forward behavior |
| D-11 | Exact compact applicability rules |
| D-12 | GIS ownership, hosting and access |
| D-13 | Weather provider |
| D-14 | Mass balance calculation methodology |
| D-15 | Automatic versus manual calculation triggers |
| D-16 | Handling of new source data during active meetings |
| D-17 | Formal decision amendment procedures |
| D-18 | Historical snapshot implementation |
| D-19 | ISO report grouping and contents |
| D-20 | Electronic versus physical instruction distribution |
| D-21 | Automated email delivery (not a confirmed requirement) |
| D-22 | Production deployment technology |
| D-23 | Monitoring, backups and disaster recovery |
| D-24 | Long-term DST application maintenance responsibility |
| D-25 | Historical retention requirements |
| D-26 | Source and update process for reservoir and BiOp reference data (who supplies capacity tables, target elevations, BiOp nodes and schedules, and how changes reach the DST) |
| D-27 | Secretarial ditch accounting approach (how their diversions and C-acre delivery are recorded and counted against RDAs, and whether this is deferred) |

---

## 11. Diagram index

See `portfolio-manifest.json` for the authoritative inventory (IDs, paths, audiences, validation, unresolved decisions per diagram). The proposed feature inventory and its capability map (14) are in `feature-inventory.md`; they propose features and define no requirements, so they are not part of the `C-`, `P-` and `D-` registers above.

| # | Diagram | Type | Primary reference sections |
|---|---|---|---|
| 01 | System Context | architecture | 1, 2, 3 |
| 02 | Logical Application Architecture | architecture | 4 |
| 03 | AQUARIUS Functional Architecture | architecture | 3 |
| 04 | Water Ticketing Integration | sequence | 3, 6 |
| 05 | Mass Balance Data Flow | dataflow | 4, 6 |
| 06 | Daily Decision Workflow | workflow | 1, 5 |
| 07 | Daily Decision Record Lifecycle | lifecycle | 5, 6 |
| 08 | Historical Data and Provenance | dataflow | 6 |
| 09 | ISO Instructions and Physical Implementation | workflow | 5 |
| 10 | Identity and Access Management | architecture | 7 |
| 11 | Organizational Ownership and Hosting | architecture | 2, 8 |
| 12 | Development-to-Production Workflow | workflow | 8 |
| 13 | Test and Production Deployment Architecture | architecture | 8 |
| 14 | Feature Capability Map | tree | 4, 5 |

## 12. Visual and naming conventions

- **Preset:** `blueprint` for every diagram. **Quality profile:** `showcase` where it validates (01, 07, 09, 11); `standard` for dense diagrams (see `validation/validation-report.md`).
- **Colors / semantic types (Archify native):** frontend (blue), backend/DST logic (green), database (purple), cloud / external service (amber), security / identity (red), message bus (orange), external actor (grey). Do not introduce new colors.
- **Boundaries:** one boundary per organization or environment; boundary labels state the organization and, where relevant, `PROPOSED` / `not approved`.
- **Arrows:** solid = established or primary path; dashed = proposed, asynchronous or informational; purple dashed = async/proposed notification. Architecture arrows generally follow **data/responsibility direction** (02, 03, 05); diagram 13 draws arrows in the **initiating-connection direction** (workers → external API, labelled "authorized").
- **Scope and open items:** every diagram has a `Scope` card (cyan) and an `Open items` card (amber), in that order, before any other card. Open items cite the `D-` IDs of §10.3 and match the diagram's `unresolvedDecisions` in `portfolio-manifest.json`.
- **Status in labels:** proposed or unresolved items carry "proposed", "TBD", or "not approved" in a label, sublabel, tag or explanation.
- **Numbering:** `NN-<slug>/` directories, numbers 01–14, stable.
