# AQUARIUS Integration Meeting Agenda

**Purpose:** Confirm what the AQUARIUS Publish API and CSKT's AQUARIUS Cloud setup can support for the proposed FIIP Decision Support Tool (DST), so that open decisions D-02, D-03, D-06 and D-09 can be resolved or narrowed.
**Status:** Proposed agenda. Questions are drawn from `architecture-reference.md` (C-04, C-05, C-12, P-06, P-15, P-16; D-01 to D-10, D-22, D-25, D-29), diagrams 03 and 13, and field-notes sections D and E. Nothing here is a requirement.
**Suggested length:** 60 minutes (adjust to the time booked).

**Attendees**
- CSKT: Brian Hogenson, Elijah Cahoon, Cody Goklish
- GEI: Bryan Thoreson, Peter Morris, Adam Korynta
- Aquatic Informatics: Tom Jurenka

**Assumptions to confirm, not decisions:** the DST reads through the Publish API (not the WebPortal), with no webhooks and no optional modules (C-04, C-05). The DST reads from AQUARIUS (write-back is an open decision, D-33) and its credentials are separate from interactive sign-in (C-12). CSKT remains owner of the data and its QA/QC (C-13).

## Agenda

| # | Time | Topic | Outcome sought |
|---|---|---|---|
| 1 | 5 min | Introductions, purpose, and the proposed DST read-only use of AQUARIUS | Shared picture of what the DST will and will not do |
| 2 | 5 min | Test environment (AQ-01 to AQ-03) | Yes/no on a non-production instance, who hosts it, how it is populated |
| 3 | 10 min | Publish API scope, access and limits (AQ-04 to AQ-10) | Whether the DST account sees unpublished series, how it is scoped, RDA series, and the prototype's use of the Web Portal |
| 4 | 5 min | Polling and change detection (AQ-11 to AQ-13) | Recommended polling pattern, event options, expected data lag |
| 5 | 5 min | Support and contract terms (AQ-14, AQ-15) | Who supports a third-party consumer, and whether license terms allow DST use |
| 6 | 10 min | Authentication and identity (AQ-16 to AQ-22) | First answers on service credentials, identity provider and federation, network requirements, access logging (D-02) |
| 7 | 15 min | Lower-priority items as time allows (AQ-23 to AQ-45) | Capture answers or assign follow-ups |
| 8 | 5 min | Actions, owners and dates | Follow-up list agreed |

## Outstanding questions (running list)

Questions are never removed. Each keeps its ID, and its status and answer are updated as answers arrive. Statuses: Open, Partly answered, Answered, Answered (provisional) for answers stated in the meeting but not yet written down, and Answered (tacit) where nobody objected. The list below is the open and partly answered questions: 7 high priority and 12 low priority of 45 in total.

**High priority**

- AQ-05 Unpublished data (partly answered)
- AQ-06 Account scoping (partly answered)
- AQ-09 Prototype's Web Portal use (partly answered)
- AQ-10 RDA series in AQUARIUS (open)
- AQ-11 Polling pattern and interval (partly answered)
- AQ-18 Credential rotation without outage (partly answered)
- AQ-22 API access logging (partly answered)

**Low priority**

- AQ-23 Location groups (partly answered)
- AQ-24 Decision points outside groups (open)
- AQ-25 Permanent identifiers (partly answered)
- AQ-28 Derived series (partly answered)
- AQ-29 USGS series (open)
- AQ-30 Time zones and daily boundaries (partly answered)
- AQ-31 Alerts and thresholds (partly answered)
- AQ-33 Uptime and maintenance schedule (open)
- AQ-35 Health check or call log (partly answered)
- AQ-36 Error behavior (partly answered)
- AQ-40 New telemetry (partly answered)
- AQ-43 Value as of a past date (partly answered)

## High priority questions

### A. Test environment (D-06; field-notes Q-01)
| ID | Question | Status | Answer or note |
|---|---|---|---|
| AQ-01 | Can a non-production AQUARIUS instance exist for DST development and testing? Notes D and E disagree ("likely" versus "does or can exist"); neither is confirmed. | Answered (provisional) | None is needed: locations and time series can be zoned so test data is clearly separate from production (Tom). Provisioning can create locations and series (files). P-19. |
| AQ-02 | If so, who hosts and pays for it, and can it be seeded with copies of CSKT's real stations, ratings and approval states? | Answered (provisional) | Moot: Tom said a test instance would not be worth its cost for the access needed. |
| AQ-03 | If not, is there another safe way to test against a representative dataset without touching production? | Answered (provisional) | Zoned test locations and series in CSKT's tenant (Tom), by placing them in a folder that restricted user IDs can reach (call report I). Isolation is by a user group limited to that folder, and this is Aquatic Informatics' recommendation; no separate license or seat is needed for the test or contractor user (project team, 2026-12-14, from the 2026-12-09 meeting). Still to confirm in writing. |

### B. Publish API scope and access (D-03; Q-03)
| ID | Question | Status | Answer or note |
|---|---|---|---|
| AQ-04 | Does CSKT's Publish API endpoint expose everything the DST needs: time series, field visits and measurements, rating curves, location groups? | Answered | Yes in the files: locations (with folders, tags, datum), time series raw and corrected, field visits, ratings, units, parameters, approvals, grades, qualifiers. Whether the DST account may use each operation is D-03. |
| AQ-05 | Series and locations carry a Publish flag and the list calls can filter on it, so unpublished items exist. Does the DST's account see unpublished series, such as the new pump SCADA series? Elijah indicated user groups can grant this; please confirm how. | Partly answered | The flag exists (files). Elijah/Cody can set up user groups with exact permissions (field notes E). Open: how, and whether new pump SCADA series are published. |
| AQ-06 | Provisioning supports user roles per location and per location folder. Which roles will the DST account get, is it limited to the locations and folders the DST needs, and does it survive a user-group change? | Partly answered | Roles per location and folder exist (files). Which roles the DST account gets, and persistence across group changes, are open. CSKT grants the permissions (Tom). |
| AQ-07 | What are the rate limits, quotas and throttling, and what happens when they are exceeded? | Answered | None documented in any of the three APIs (files). Tom had no concern about rate limiting or production performance. Response-size, paging and date-range limits on reads: answered as none (project team, 2026-12-14, from the 2026-12-09 meeting; provisional). The OpenAPI files (re-read 2026-12-14) do not conflict: no points-per-call, paging or date-range limit is documented on the time series data reads (`GetTimeSeriesRawData`, `GetTimeSeriesCorrectedData`, `GetTimeSeriesData`), which take only a series ID or IDs, a from and to time and options. Documented limits are narrow: ID lists on a GET are limited to roughly 60 items (use POST, on `GetTimeSeriesDescriptionListByUniqueId` and `GetSensorsAndGauges`), and the report list takes an optional `MaxResults`. The next-token fields belong to change detection (AQ-11), not data paging. Server-side limits that the files do not state cannot be ruled out. |
| AQ-08 | May the DST store AQUARIUS data in its own database indefinitely, or does the license limit caching, retention or redistribution? (Feeds D-25.) | Answered (tacit) | No concern raised about Aquatic Informatics owning CSKT data, so internal snapshot copies are fine; Brian (CSKT) raised no objection. Tacit, not in writing. |
| AQ-09 | The field-trip prototype reads the CSKT Web Portal through a proxy that accepts the provisional-data disclaimer and calls the portal's chart endpoint. Is that tolerable for prototyping, or should it stop? Is the Publish API enabled on CSKT's tenant, and what are its base URL and version? (The DST must use the Publish API, not the portal; C-04.) | Partly answered | The Publish API is enabled and documented at CSKT (C-18). Open: whether the portal use is acceptable. |
| AQ-10 | The portal holds daily RDA diversion series for 15 of the 17 RDA areas (none for areas 06 and 13) and an annual "Normal Year RDA" value on each. Are these computed in AQUARIUS or loaded, who maintains them, and does the Publish API expose both the series and the annual values? (The DST administers RDAs itself, so this decides whether it reads or duplicates them.) | Open |  |

### C. Polling and change detection (P-06, C-05)
| ID | Question | Status | Answer or note |
|---|---|---|---|
| AQ-11 | The changes-since token is documented (the response carries a next token and an expired-token flag). What polling interval is practical, and how should a poller recover after an expired token? | Partly answered | Pattern: changes-since token on the series list, with first changed point per series (files). Data is published hourly (AQ-13), so polling more often than hourly gains nothing. Expired-token recovery is open. The changes-since feed works per series, so the DST polls only the series it needs rather than a folder or group (project team, 2026-12-14, from the 2026-12-09 meeting; provisional). How the DST handles a series flagged as deleted (the response carries a deleted flag) is a DST design decision, not a question for Aquatic Informatics. |
| AQ-12 | Confirm there are no webhooks or event notifications. Is anything on the roadmap, or do alerts offer a supported outbound path? | Answered (provisional) | Tom confirmed there is no push from AQUARIUS; it is designed as read-only for consumers, so the DST polls (C-05, P-06). No webhook or event operations appear in the API files either. This does not remove the Acquisition API's write operations (AQ-38, D-33). |
| AQ-13 | What is the expected lag from a field reading to AQUARIUS Connect ingest to API availability, and does it vary by station type (GOES, DADDS, logger download)? | Answered (provisional) | Already known (project team): data is collected every 15 minutes but published hourly, so the lag is up to an hour. Whether it varies by station type was not stated. |

### D. Support and licensing (D-03)
| ID | Question | Status | Answer or note |
|---|---|---|---|
| AQ-14 | What is the support path when the integration breaks? Does a third-party consumer get support through CSKT's contract? | Answered (provisional) | GEI can connect openly with Tom as needed to stand up the DST, and he is the point of contact for support (Tom). He is out of office from 15 December 2026 through early January 2027. Changelogs for quarterly updates go to CSKT (AQ-37). Whether support is also available through CSKT's contract was not stated. |
| AQ-15 | Aquatic Informatics raised no license or access restriction for GEI (CSKT grants the permissions). Does the same hold when FIIP owns and operates the DST, and does the DST need its own license or terms at that point? | Answered (provisional) | No license or access restriction for GEI (Tom). The DST would not need its own license: CSKT provides the access and grants the permissions (project team). No additional licensing concern when BIA runs the DST in production (project team, 2026-12-14; provisional). Who the account holder and contract party are, and who owns support, is a question for CSKT, not Aquatic Informatics (part two). |

### E. Authentication and identity (D-02, C-12)
No authentication question had been answered before the meeting, so this block is high priority.

| ID | Question | Status | Answer or note |
|---|---|---|---|
| AQ-16 | Credentials appear to be an AQUARIUS user with managed credentials (the password is encrypted with the server's public key and the session token lasts up to an hour with keepalive). Does a service account expire, and what is the rotation process? | Answered (provisional) | Session sign-in with an encrypted password (files). The DST would use a machine-to-machine credential, which Tom's call report describes as a user ID and password (see AQ-17). Expiry and rotation are open. Provisional (project team, 2026-12-14, from the 2026-12-09 meeting): Tom said a username and password is not required, so the credential is token-based (JWT or OpenID). Expiry and rotation are for GEI to design around how CSKT operates, with CSKT. This differs from the call report (I), which says a user ID and password; confirm in writing. |
| AQ-17 | The API files describe session sign-in with basic credentials and no OAuth flow. Tom described machine-to-machine tokens: how does that work in practice (a session token from a service account, or another flow)? | Answered (provisional) | Tom (G): machine-to-machine token. Call report (I): machine-to-machine access to CSKT's AQUARIUS goes through a user ID and password. Files: session sign-in only. So a service user account is the likely mechanism; to confirm (P-20, D-03). Provisional (project team, 2026-12-14, from the 2026-12-09 meeting): Tom said a username and password is not required, so the credential is token-based (JWT or OpenID). Expiry and rotation are for GEI to design around how CSKT operates, with CSKT. This differs from the call report (I), which says a user ID and password; confirm in writing. |
| AQ-18 | Can a credential be rotated without an outage? | Partly answered | Provisioning can update a password user (files). Effect on open sessions is not documented. Rotation design is for GEI with CSKT (see AQ-16); effect on open sessions is still undocumented. |
| AQ-19 | Does AQUARIUS Cloud share an identity provider with other FIIP/CSKT systems? Our assumption is that AQUARIUS authentication is not reusable by the DST (C-12). | Answered (provisional) | DST users would not reuse CSKT's Microsoft login because FIIP owns the DST; user sign-in likely goes through BIA like Water Ticketing (Tom). P-21. |
| AQ-20 | Are there IP allow-list or network requirements for the DST host once it moves from GEI test hosting to BIA production hosting (D-01, D-22)? | Answered (provisional) | None as far as AQUARIUS is concerned, since it is available publicly (project team). Whether the DST itself is publicly reachable is a separate open decision, D-34. |
| AQ-21 | Does AQUARIUS Cloud support federation with an external identity provider such as Microsoft Entra ID (a candidate, not confirmed, for the DST; C-07)? This matters only if the DST ever needs to act on behalf of an individual user. | Answered (provisional) | AQUARIUS handles OpenID, username and password, or Azure, presumed Entra ID (Tom; to confirm). The files show OpenID Connect relying-party configuration in Provisioning. |
| AQ-22 | Is API access logged and auditable by CSKT, so a service credential's use can be reviewed? | Partly answered | Provisioning's audit trail covers user, user-role and role records only (files). Data-access logging is open. |

## Lower priority questions

### F. Location model and mapping (P-15, D-29)
| ID | Question | Status | Answer or note |
|---|---|---|---|
| AQ-23 | How are location groups (for example the five in Mission South) exposed, and can they be read programmatically? | Partly answered | Publish returns primary and secondary folders and tags per location and filters on both (files). Which folder or tag holds the five Mission South locations is open. Elijah handles the location grouping (see AQ-24). |
| AQ-24 | Which decision points fall outside the AQUARIUS location groups, and can the groups be extended? | Partly answered | Elijah handles the location grouping (project team). A location cannot be added to more than one group (call report I: one folder at a time). The manual data points the DST needs are not in AQUARIUS today. Note: the Publish API files list a primary folder and secondary folders per location, which seems to allow more than one; check with Elijah how CSKT's groups map to folders. Which decision points sit outside any group, and whether groups can be extended, are still open. |
| AQ-25 | The API identifies locations and time series by a unique ID and a readable identifier; the portal's numeric dataset IDs used in the prototype do not appear in the API files. Confirm the unique IDs are permanent if a series is renamed or rebuilt, and how to map the portal IDs to them. (P-15.) | Partly answered | Unique ID and identifier exist (files). Permanence and the portal-ID mapping are open. |

### G. Ratings, derived data and time conventions
| ID | Question | Status | Answer or note |
|---|---|---|---|
| AQ-26 | Can parameter and unit metadata (discharge in cfs, stage in feet, datums) be read, including unit changes on a series? | Answered | Yes: unit list, parameter list, location datum and reference points; reads can convert units (files). Unit changes on an existing series are not documented. |
| AQ-27 | Are rating curves and shift history accessible, including the curve as it applied on a past date? Is the maximum defined rating point readable? | Answered | Yes: rating models, curves with periods of applicability, shifts, and an effective curve as of a chosen time (files). Table ratings give their maximum by default; equation ratings need an explicit range. |
| AQ-28 | Computation and computation-period identifiers filter the series list, so derived series (daily mean, maximum, minimum) are ordinary series where CSKT configured them. Which derived series exist for FIIP locations, or should the DST derive them? | Partly answered | Mechanism exists (files). Which series CSKT configured is open. |
| AQ-29 | Can USGS-sourced series be read through the same API? | Open | The files are silent (the word USGS refers to correction types). |
| AQ-30 | The portal stamps RDA daily values at 00:01 in a fixed UTC-6 offset. Series reads can force a UTC offset. Which CSKT series use that fixed offset for daily values, and which use local time with daylight saving? | Partly answered | Reads accept a UTC offset (files). Which series use which convention is open. |

### H. Alerts and MEF data
| ID | Question | Status | Answer or note |
|---|---|---|---|
| AQ-31 | How do AQUARIUS alerts and thresholds work, and can they be read as a signal? (The DST keeps its own instream flow thresholds.) | Partly answered | Series carry thresholds (above or below, with periods and reference values), and there are no alert operations in any API (files). Alerts notify the hydrographer (field notes E). Call report (I): thresholds are available through an "Alert portal API"; not found in the three API files, so confirm which API that is. That the Alert portal API can read thresholds follows from alerts reporting that flow has exceeded a threshold (project team inference, 2026-12-14; not documented). Which API it is, and whether the DST account can use it, is carried to part two (AQ2-01). |
| AQ-32 | MEF values are entered manually each month (34 MEFs). Does AQUARIUS hold them as series or threshold attributes, and could the API read them? (The DST administers MEFs itself, so this avoids duplication.) | Partly answered | CSKT updates the current MEFs in AQUARIUS manually on the first of every month (project team). The DST was asked to track MEFs separately because of this, so the DST stays the system of record for MEFs and does not depend on reading them from AQUARIUS. Threshold periods exist on series (files). Whether CSKT stores the MEFs as series or thresholds, and whether the API could read them, is no longer needed for the design and remains unknown. |

### I. Operations and observability
| ID | Question | Status | Answer or note |
|---|---|---|---|
| AQ-33 | Is there an uptime or maintenance schedule for CSKT's environment, including batch windows and weekend or holiday processing behavior, and how are outages announced? (The DST must flag stale data; D-09.) | Open |  |
| AQ-34 | Does the API give a staleness signal such as last-point time per series? | Answered | Yes: the series description gives raw and corrected start and end times and LastModified (files). |
| AQ-35 | No health-check or status operation appears in the API files (only session keepalive). Is there a status page or call log we can use? | Partly answered | None in the files; a status page or log is open. |
| AQ-36 | The files document only success responses; an unauthenticated call returns 401 with a token-authentication challenge. How does the API distinguish permission failures, unknown IDs and "no data yet"? | Partly answered | 401 observed for an unauthenticated call; other cases are open. |

### J. Roadmap, versioning and data entry
| ID | Question | Status | Answer or note |
|---|---|---|---|
| AQ-37 | Paths carry a version (publish/v2, provisioning/v1, Acquisition/v2), responses carry a version number and deprecated items are marked in the files. What notice is given before a version is retired, and who gives it (CSKT, Aquatic Informatics, release notes)? Low risk for the first development cut, but it sets the maintenance buffer in the proposal estimate. | Answered (provisional) | Tom: the endpoints the DST is likely to use have been stable for a long time and he has never seen a backwards-incompatible break. Policy: endpoints are always backwards compatible, with only added functionality or bug fixes. AQUARIUS is updated quarterly and CSKT is issued changelogs when versions change. This lowers the maintenance buffer for the estimate. Changelogs go to CSKT, so GEI would hear through CSKT (see AQ-14). |
| AQ-38 | Confirm the API has no field-data write path (the DST is read-only toward AQUARIUS by design). | Answered | There is one: Acquisition v2 appends and overwrites points, and Tom said DST data can be stored back. Whether the DST does so is D-33. An account limited to appending in one folder, with no ability to overwrite CSKT's series, is possible (project team, 2026-12-14, from the 2026-12-09 meeting; provisional). This lowers the risk if write-back is adopted; it does not decide D-33. FIIP-entered manual measurements written back through Acquisition could be kept separate and isolated as FIIP-owned data (project team, 2026-12-14, from the 2026-12-09 meeting; provisional). Marking them with grade, qualifier or notes was not stated. Today FIIP does no administration in AQUARIUS and only performs read operations. |
| AQ-39 | Are optional modules (for example HydroCorrect) or newer endpoints on the roadmap that would change C-05? | Answered (provisional) | Tom named three APIs for the DST's use: Publish v2, Provisioning v1 and Acquisition v2 (project team). C-05 stands: no optional modules are assumed, and the files do not name HydroCorrect. A roadmap was not discussed. Which modules and licenses CSKT holds does not need to be asked: the DST uses only these three APIs, and none of them has a webhook, event, alert or notification operation or names an optional module (OpenAPI files, checked 2026-12-09; see AQ-12 and AQ-31). |
| AQ-40 | Acquisition v2 can append points, a possible path for pump or SCADA data. How would new telemetry (for example Crow pump flows via a GOES transmitter) enter AQUARIUS (AQUARIUS Connect or the Acquisition API), and how would it appear in the Publish API? | Partly answered | Acquisition append is a documented path (files). The intended path for Crow pumps is open (field notes A, B). Flow (cfs) can be converted to volume (acre-feet) in AQUARIUS via a rating curve (project team, 2026-12-14, from the 2026-12-09 meeting; provisional; the mechanism is as relayed and should be confirmed, since a rating curve normally relates a measured input such as stage to flow). |

### K. Provisional data, revisions and historical reconstruction (D-03, D-09, D-18)
The DST is designed to be used daily on provisional data only, so these matter mainly when seasonal forecasting or planning features need approved or past-state data.

| ID | Question | Status | Answer or note |
|---|---|---|---|
| AQ-41 | Can the API return approval level, grade and qualifier per point or time range, so the DST can show provisional status? | Answered | Yes, as time ranges with start and end, not per point (files). |
| AQ-42 | How does a hydrographer's correction (shift, edit, re-approval) reach a consumer? Is there a "changed since" feed or must time ranges be re-read? (P-06 reconciliation.) | Answered | Changes-since token on the series list, with the first changed point per series; correction and approval lists exist (files). |
| AQ-43 | Time series reads have no as-of parameter, and a point holds only a time and a value; corrections, approvals and metadata changes are listed with the date applied. Could those lists rebuild a past state for a finalized decision? | Partly answered | Only raw and corrected versions exist, so the DST must snapshot (Tom; P-22). Whether the lists could rebuild a past state is not assessed. Approved data can be unlocked (project team, 2026-12-14, from the 2026-12-09 meeting; provisional), so approval does not make AQUARIUS an audit record for past decisions: the DST snapshots the inputs itself rather than relying on audit-level access in AQUARIUS. Not stated: what "insert with override" and baseline versus top-of-stack mean in detail, and whether an unlock appears in the changes-since feed (not needed for the snapshot approach). |
| AQ-44 | Is provisional data immutable once published? When a hydrographer re-runs or reprocesses data through the QA/QC process, is the earlier version kept, and are revisions recorded as separate series or approval-level versions that a consumer can read, or is the original overwritten? This decides whether the DST can reproduce the inputs behind a past decision or must snapshot it itself (D-18). | Answered (provisional) | Two versions only: raw (provisional or accepted) and corrected, no intermediate versions; not immutable (Tom, G). The call report (I) adds that data becomes immutable through approval; how approval locks data was not stated, so the snapshot approach stands. Re-run behavior was not stated. Approved data can be unlocked (project team, 2026-12-14, from the 2026-12-09 meeting; provisional), so approval does not make AQUARIUS an audit record for past decisions: the DST snapshots the inputs itself rather than relying on audit-level access in AQUARIUS. Not stated: what "insert with override" and baseline versus top-of-stack mean in detail, and whether an unlock appears in the changes-since feed (not needed for the snapshot approach). |
| AQ-45 | Does the API distinguish when a value was last changed from when it was measured? | Answered | Not per value: a point is a timestamp and a value. Change time exists per series (LastModified) and per time range (date applied) (files). |

## Pre-meeting items for CSKT
- Elijah to share the AQUARIUS workflow diagram and the telemetry flow diagram (field stations, NOAA and DADDS, AQUARIUS Connect, CSKT on-premises server). Still outstanding after the meeting; see the actions table.
- Confirm the AQUARIUS version in use at CSKT. Licensed modules need not be confirmed (see AQ-39).
- Elijah to report on his checks: test instance, input re-run, read-only API account.

## Answers captured (provisional)

Provisional notes from the meeting, as stated by the participants. Not confirmed in writing. Promoted on 2026-12-09 to `architecture-reference.md` as P-19 to P-22 and D-33 (proposed or open, not established). Question numbers refer to the lists above.

| Topic | Answer (who said it) | Effect on the architecture |
|---|---|---|
| Test environment, load | No separate AQUARIUS test instance is needed. Locations and time series can be zoned off so test data is clearly separate from production, and a test instance would not be worth its cost for the access the DST needs. No concern about rate limiting or performance impact on production use (Tom). | Narrows D-06 for AQUARIUS. Diagrams 11-13 assume separate test and production external systems; a zoned set of locations and series in CSKT's tenant is the alternative. Still to confirm in writing. |
| Write-back | Writing DST-entered data back to AQUARIUS is possible: a store call, then calculations in AQUARIUS to keep computation uniform (Tom). Peter noted that centralizing the calculation rules in AQUARIUS would avoid rebuilding that tooling in the DST. Brian is concerned about FIIP-owned, manually entered data living in CSKT's system. | Conflicts with the current read-only assumption and with keeping manual measurements and overrides separate from synchronized data (C-08, C-17). Open: data ownership, and where calculation rules live. |
| Credentials, federation | AQUARIUS supports OpenID, username and password, and Azure sign-in (presumed to be Microsoft Entra ID; to confirm). The DST would call AQUARIUS with a machine-to-machine token (Tom). | Supports separating service credentials from interactive sign-in (C-12). |
| DST user sign-in | DST users would not reuse the Microsoft login CSKT uses, because FIIP owns the DST. User sign-in would likely follow the Water Ticketing mechanism, through BIA's infrastructure. | Moves D-02 and C-07 (Entra as a candidate) toward the BIA identity path; still unconfirmed. |
| Series versions | A time series has only two versions: raw data (provisional or accepted) and corrected data, with no intermediate versions. The time series is therefore not immutable (Tom). | The DST must capture its own snapshots for audit and finalized decisions (D-18); AQUARIUS history cannot serve as the record. |
| Licensing and access | Aquatic Informatics raised no licensing concern or access restriction for GEI on CSKT's AQUARIUS. GEI needs permissions made available, and CSKT does that (Tom). | Access is a CSKT task (D-03). Nothing in the notes covers a later transfer to FIIP. |
| Snapshot copies of AQUARIUS data | No concern was raised about Aquatic Informatics owning the CSKT data, so the DST may hold snapshot copies internally (tacit approval, no objection). Brian (CSKT) also raised no objection to snapshotting the data into the DST database (tacit approval). | Supports P-22 and C-11. Tacit only: not stated aloud and not in writing. |

Still open from this list: all other questions; the last bullet of the notes was blank. Some questions were removed or reworded after the API files were checked (next section).

## Documented in the OpenAPI files (checked 2026-12-09)

CSKT's tenant publishes three API descriptions, all readable without signing in: [Publish v2](https://cskt.aquaticinformatics.net/AQUARIUS/publish/v2/swagger-ui/), [Provisioning v1](https://cskt.aquaticinformatics.net/AQUARIUS/provisioning/v1/swagger-ui/) and [Acquisition v2](https://cskt.aquaticinformatics.net/AQUARIUS/Acquisition/v2/swagger-ui/). Acquisition is the API Tom mentioned without a URL; its description file is at [https://cskt.aquaticinformatics.net/AQUARIUS/Acquisition/v2/openapi](https://cskt.aquaticinformatics.net/AQUARIUS/Acquisition/v2/openapi). This is what the files say; whether CSKT's DST account may use each operation is still D-03.

| Topic | What the files document (read 2026-12-09) |
|---|---|
| Publish v2 scope | Reads locations (with folders, tags, datum, reference points), time series (raw and corrected), field visits, rating models and curves, units, parameters, tags, approvals, grades, qualifiers, reports and sensors. |
| Rate limits | None documented in any of the three APIs. Tom had no concern about them or about production performance. |
| Unpublished data | Locations, series and rating models carry a Publish flag, and the list calls can filter on it. Whether the DST account sees unpublished items depends on its permissions (D-03). |
| Account scoping | Provisioning can assign user roles per location and per location folder and lists only folders the user can read. |
| Polling | The series list takes a changes-since token and a change-type filter (data or attribute). Its response carries a next token, an expired-token flag, and for each changed series the time of its first changed point, an attribute-change flag and a deleted flag. No webhook or event operations appear anywhere. |
| Change time per value | A point is a timestamp and a value only. Change time exists per series (`LastModified`) and per time range (approvals, grades, qualifiers and corrections carry the date applied and the user). |
| Staleness | The series description gives raw and corrected start and end times and `LastModified`, so the time of the latest value is available per series. |
| Approvals, grades, qualifiers | Returned with a data read as time ranges with start and end, not per point. Publish also lists approval, grade and qualifier definitions. |
| Corrections and metadata history | Transaction lists for approvals, corrections and metadata changes (grade, qualifier, note, sensor, interpolation and method operations), each with the date applied and user. |
| Ratings | Rating models, curves with periods of applicability, shifts and base tables; an effective rating curve as of a chosen time (`EffectiveTime`); a time series of effective shifts. For table ratings the default range is the table's minimum to maximum value; equation ratings need an explicit range. Blended curves are not handled in the adjusted table. |
| Units, parameters, datums | Unit list (groups, base multiplier and offset), parameter list (unit group, interpolation, rounding), and location datum and reference points. Reads can convert units. |
| Derived series | Series carry computation and computation-period identifiers, and Provisioning manages both lists, so daily statistics exist as ordinary series where CSKT configured them. |
| Time zones | Reads accept a `UtcOffset` to force the offset of returned times; locations and series report their own offsets. |
| Thresholds and alerts | Series carry thresholds (above or below, with periods and reference values). No alert or alarm operation appears in any API. |
| Identifiers | Locations and series have a unique ID and a readable identifier. The portal's numeric dataset IDs do not appear in the API files. |
| Authentication | All three declare basic credentials. `POST /session` takes a username and a password encrypted with the server's public key and returns a token; `keepalive` extends it by an hour; `GetAuthToken` is deprecated. No OAuth flow is described. Provisioning manages password users, Active Directory users, OpenID Connect users and the OpenID Connect relying-party configuration, consistent with Tom. |
| Credential rotation | Provisioning can update a password user. The effect on open sessions is not documented. |
| Audit | Provisioning's audit trail covers user, user-role and role records only. |
| Errors | Only success responses are documented. An unauthenticated call returned 401 with a token-authentication challenge. |
| Versioning | Versions are in the path (publish/v2, provisioning/v1, Acquisition/v2) and each response carries a version number. Deprecated items are marked as such in the files. |
| Writes | Acquisition v2: append points, overwrite points in a time range, update reflected series, append grades and notes, upload field visits and attachments. Provisioning can create basic, calculated (with a formula), reflected and statistical series. This bears on D-33. |
| Not in the files | Network or IP requirements, license and retention terms, support terms, ingest lag, maintenance windows, USGS data import (the word refers to correction types), optional modules such as HydroCorrect, health checks. |

## Actions to capture (fill in during the meeting)

| Action | Owner | Due |
|---|---|---|
| Share the AQUARIUS workflow diagram and the telemetry flow diagram (field stations, NOAA and DADDS, AQUARIUS Connect, CSKT on-premises server). Still outstanding | Elijah Cahoon (CSKT) | Not set |
| Set up the permissions and read-only API account GEI needs on CSKT's AQUARIUS (CSKT grants access) | CSKT (Elijah, Cody) | Not set |

## After the meeting
Record answers against D-02, D-03, D-06 and D-09, and log any new decisions in `architecture-reference.md` first, then update the affected diagrams (03, 11, 12, 13) per the `dst-diagram-change` workflow. Answers become established requirements only when confirmed in writing.