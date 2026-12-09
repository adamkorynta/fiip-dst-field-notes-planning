# AQUARIUS Integration Meeting Agenda

**Purpose:** Confirm what the AQUARIUS Publish API and CSKT's AQUARIUS Cloud setup can support for the proposed FIIP Decision Support Tool (DST), so that open decisions D-02, D-03, D-06 and D-09 can be resolved or narrowed.
**Status:** Proposed agenda. Questions are drawn from `architecture-reference.md` (C-04, C-05, C-12, P-06, P-15, P-16; D-01 to D-10, D-22, D-25, D-29), diagrams 03 and 13, and field-notes sections D and E. Nothing here is a requirement.
**Suggested length:** 60 minutes (adjust to the time booked).

**Attendees**
- CSKT: Brian Hogenson, Elijah Cahoon, Cody Goklish
- GEI: Bryan Thoreson, Peter Morris, Adam Korynta
- Aquatic Informatics: Tom Jurenka

**Assumptions to confirm, not decisions:** the DST reads through the Publish API (not the WebPortal), with no webhooks and no optional modules (C-04, C-05). The DST is read-only toward AQUARIUS and its credentials are separate from interactive sign-in (C-12). CSKT remains owner of the data and its QA/QC (C-13).

## Agenda

| # | Time | Topic | Outcome sought |
|---|---|---|---|
| 1 | 5 min | Introductions, purpose, and the proposed DST read-only use of AQUARIUS | Shared picture of what the DST will and will not do |
| 2 | 5 min | Test environment (items 1-3) | Yes/no on a non-production instance, who hosts it, how it is populated |
| 3 | 10 min | Publish API scope, access and limits (items 4-10) | Endpoints available to a read-only account, credential model, rate limits, data-use terms |
| 4 | 5 min | Polling and change detection (items 11-13) | Recommended polling pattern, event options, expected data lag |
| 5 | 5 min | Support and contract terms (items 14-15) | Who supports a third-party consumer, and whether license terms allow DST use |
| 6 | 10 min | Authentication and identity (items 16-22) | First answers on service credentials, identity provider and federation, network requirements, access logging (D-02) |
| 7 | 15 min | Lower-priority items as time allows (items 23-45) | Capture answers or assign follow-ups |
| 8 | 5 min | Actions, owners and dates | Follow-up list agreed |

## High priority questions

### A. Test environment (D-06; field-notes Q-01)
1. Can a non-production AQUARIUS instance exist for DST development and testing? Notes D and E disagree ("likely" versus "does or can exist"); neither is confirmed.
2. If so, who hosts and pays for it, and can it be seeded with copies of CSKT's real stations, ratings and approval states?
3. If not, is there another safe way to test against a representative dataset without touching production?

### B. Publish API scope and access (D-03; Q-03)
4. Does CSKT's Publish API endpoint expose everything the DST needs: time series, field visits and measurements, rating curves, location groups?
5. Does a read-only account see unpublished data, such as new pump SCADA series? Elijah indicated user groups can grant this; please confirm how.
6. How is DST backend access kept separate from CSKT staff access? Can the account be scoped to specific locations or groups, and does it survive a user-group change?
7. What are the rate limits, quotas and throttling, and what happens when they are exceeded?
8. May the DST store AQUARIUS data in its own database indefinitely, or does the license limit caching, retention or redistribution? (Feeds D-25.) *Candidate new decision if the answer is not clean.*
9. The field-trip prototype reads the CSKT Web Portal through a proxy that accepts the provisional-data disclaimer and calls the portal's chart endpoint. Is that tolerable for prototyping, or should it stop? Is the Publish API enabled on CSKT's tenant, and what are its base URL and version? (The DST must use the Publish API, not the portal; C-04.)
10. The portal holds daily RDA diversion series for 15 of the 17 RDA areas (none for areas 06 and 13) and an annual "Normal Year RDA" value on each. Are these computed in AQUARIUS or loaded, who maintains them, and does the Publish API expose both the series and the annual values? (The DST administers RDAs itself, so this decides whether it reads or duplicates them.)

### C. Polling and change detection (P-06, C-05)
11. What polling pattern is recommended (incremental by last-modified time, a changes endpoint, or time-range queries), and what interval is practical?
12. Confirm there are no webhooks or event notifications. Is anything on the roadmap, or do alerts offer a supported outbound path?
13. What is the expected lag from a field reading to AQUARIUS Connect ingest to API availability, and does it vary by station type (GOES, DADDS, logger download)?

### D. Support and licensing (D-03)
14. What is the support path when the integration breaks? Does a third-party consumer get support through CSKT's contract?
15. Are there contractual or license terms for third-party applications using CSKT's API access, particularly once FIIP owns the DST? (Q-02 found no known licensing issue for GEI.)

### E. Authentication and identity (D-02, C-12)
No authentication question has been answered yet, so this block is high priority.

16. Are credentials service-style (token or service account) or tied to a named user? Do they expire or need rotation?
17. Does AQUARIUS Cloud share an identity provider with other FIIP/CSKT systems? Our assumption is that AQUARIUS authentication is not reusable by the DST (C-12).
18. Can a credential be rotated without an outage?
19. Are there IP allow-list or network requirements for the DST host once it moves from GEI test hosting to BIA production hosting (D-01, D-22)?
20. Does the Publish API support OAuth or token-based service authentication, and can a service credential be limited to read-only on a defined set of locations?
21. Does AQUARIUS Cloud support federation with an external identity provider such as Microsoft Entra ID (a candidate, not confirmed, for the DST; C-07)? This matters only if the DST ever needs to act on behalf of an individual user.
22. Is API access logged and auditable by CSKT, so a service credential's use can be reviewed?

## Lower priority questions

### F. Location model and mapping (P-15, D-29)
23. How are location groups (for example the five in Mission South) exposed, and can they be read programmatically?
24. The prototype keys on the portal's numeric dataset IDs and six-digit station IDs. Confirm those are permanent (not reissued if a series is rebuilt or renamed), and how they map to the identifiers the Publish API uses (location identifier, time series unique ID). (P-15.)
25. Can parameter and unit metadata (discharge in cfs, stage in feet, datums) be read, including unit changes on a series?
26. Which decision points fall outside the AQUARIUS location groups, and can the groups be extended?

### G. Ratings, derived data and time conventions
27. Are rating curves and shift history accessible, including the curve as it applied on a past date (D-04 in field notes)? Is the maximum defined rating point readable?
28. Can computed series (daily mean, maximum, minimum) be pulled directly, or should the DST derive them?
29. Can USGS-sourced series be read through the same API?
30. The portal stamps RDA daily values at 00:01 in a fixed UTC-6 offset, while reservoir readings are sub-daily. How does the Publish API express time zones and daily boundaries (fixed offset or local with daylight saving), and are those conventions the same across series?

### H. Alerts and MEF data
31. How do AQUARIUS alerts and thresholds work, and can they be read as a signal? (The DST keeps its own instream flow thresholds.)
32. MEF values are entered manually each month (34 MEFs). Does AQUARIUS hold them as series or threshold attributes, and could the API read them? (The DST administers MEFs itself, so this avoids duplication.)

### I. Operations and observability
33. Is there an uptime or maintenance schedule for CSKT's environment, including batch windows and weekend or holiday processing behavior, and how are outages announced? (The DST must flag stale data; D-09.)
34. Does the API give a staleness signal such as last-point time per series?
35. Is there a health-check endpoint or call log we can use to diagnose our own call patterns?
36. Does the API return distinguishable errors for permission failures versus "no data yet"?

### J. Roadmap, versioning and data entry
37. Is the Publish API versioned? What is the deprecation policy and notice period, and who gives notice (CSKT, Aquatic Informatics, release notes)? Low risk for the first development cut, but it sets the maintenance buffer in the proposal estimate.
38. Confirm the API has no field-data write path (the DST is read-only toward AQUARIUS by design).
39. Are optional modules (for example HydroCorrect) or newer endpoints on the roadmap that would change C-05?
40. How would new telemetry (for example Crow pump flows via a GOES transmitter) appear in the series structure and API?

### K. Provisional data, revisions and historical reconstruction (D-03, D-09, D-18)
The DST is designed to be used daily on provisional data only, so these matter mainly when seasonal forecasting or planning features need approved or past-state data.

41. Can the API return approval level, grade and qualifier per point or time range, so the DST can show provisional status?
42. How does a hydrographer's correction (shift, edit, re-approval) reach a consumer? Is there a "changed since" feed or must time ranges be re-read? (P-06 reconciliation.)
43. Can we read the revision history of a series, meaning the value as of a past date? This decides whether the DST can reconstruct past inputs for finalized decisions or must store its own copies.
44. Is provisional data immutable once published? When a hydrographer re-runs or reprocesses data through the QA/QC process, is the earlier version kept, and are revisions recorded as separate series or approval-level versions that a consumer can read, or is the original overwritten? This decides whether the DST can reproduce the inputs behind a past decision or must snapshot them itself (D-18).
45. Does the API distinguish when a value was last changed from when it was measured?

## Pre-meeting items for CSKT
- Elijah to share the AQUARIUS workflow diagram and the telemetry flow diagram (field stations, NOAA and DADDS, AQUARIUS Connect, CSKT on-premises server).
- Confirm the AQUARIUS version and licensed modules in use at CSKT.
- Elijah to report on his checks: test instance, input re-run, read-only API account.

## Answers captured (provisional)

Provisional notes from the meeting, as stated by the participants. Not confirmed in writing. Promoted on 2026-12-09 to `architecture-reference.md` as P-19 to P-22 and D-33 (proposed or open, not established). Question numbers refer to the lists above.

| Items | Answer (who said it) | Effect on the architecture |
|---|---|---|
| 1-3, 7 | No separate AQUARIUS test instance is needed. Locations and time series can be zoned off so test data is clearly separate from production, and a test instance would not be worth its cost for the access the DST needs. No concern about rate limiting or performance impact on production use (Tom). | Narrows D-06 for AQUARIUS. Diagrams 11-13 assume separate test and production external systems; a zoned set of locations and series in CSKT's tenant is the alternative. Still to confirm in writing. |
| 38 | Writing DST-entered data back to AQUARIUS is possible: a store call, then calculations in AQUARIUS to keep computation uniform (Tom). Peter noted that centralizing the calculation rules in AQUARIUS would avoid rebuilding that tooling in the DST. Brian is concerned about FIIP-owned, manually entered data living in CSKT's system. | Conflicts with the current read-only assumption and with keeping manual measurements and overrides separate from synchronized data (C-08, C-17). Open: data ownership, and where calculation rules live. |
| 16, 20, 21 | AQUARIUS supports OpenID, username and password, and Azure sign-in (presumed to be Microsoft Entra ID; to confirm). The DST would call AQUARIUS with a machine-to-machine token (Tom). | Supports separating service credentials from interactive sign-in (C-12). |
| 17, 21 | DST users would not reuse the Microsoft login CSKT uses, because FIIP owns the DST. User sign-in would likely follow the Water Ticketing mechanism, through BIA's infrastructure. | Moves D-02 and C-07 (Entra as a candidate) toward the BIA identity path; still unconfirmed. |
| 43, 44 | A time series has only two versions: raw data (provisional or accepted) and corrected data, with no intermediate versions. The time series is therefore not immutable (Tom). | The DST must capture its own snapshots for audit and finalized decisions (D-18); AQUARIUS history cannot serve as the record. |

Still open from this list: all other questions; the last bullet of the notes was blank.

## Documented in the OpenAPI files (checked 2026-12-09)

CSKT's tenant publishes three API descriptions, all readable without signing in. The Acquisition API Tom mentioned is at `https://cskt.aquaticinformatics.net/AQUARIUS/Acquisition/v2/swagger-ui/` (description file: `.../Acquisition/v2/openapi`). The other two are `.../AQUARIUS/publish/v2/swagger-ui/` and `.../AQUARIUS/provisioning/v1/swagger-ui/`. This is what the files say; whether CSKT's DST account may use each operation is still D-03.

| Items | What the files document |
|---|---|
| 4 | Publish v2 reads locations, time series (raw and corrected), field visits, rating models and curves, units, parameters, tags, approvals, grades and qualifiers. |
| 7 | No rate limits or throttling are documented in any of the three APIs. |
| 11-13 | The time series list takes a changes-since token and a data or attribute change filter, which supports incremental polling. No webhook or event operations appear in any API (consistent with C-05). |
| 16, 20-21 | All three declare basic credentials; `POST /session` returns a session token (kept alive up to an hour; `GetAuthToken` is deprecated). Provisioning also manages OpenID Connect configuration and user types (OpenID Connect, Active Directory, AQUARIUS identity, password). A client-credential token flow is not described. |
| 22 | Provisioning's audit trail covers user, user-role and role records only; no log of data access is documented. |
| 23 | Provisioning has location folders and tags, and Publish lists tags; how CSKT's location groups map onto these is not verified. |
| 6 | Provisioning can assign user roles per location and per location folder, which could scope a DST account. |
| 35 | Time series reads accept a `UtcOffset` to force the offset of returned times; the portal's fixed UTC-6 convention is a configuration, not an API limit. |
| 38 | Acquisition v2 writes: append points (no existing points modified), overwrite points in a time range, update reflected series, append grades and notes, upload field visits and attachments. Provisioning can create basic, calculated (with a formula), reflected and statistical time series, so calculation rules could live in AQUARIUS. This bears on D-33. |
| 41-45 | Publish v2 lists approvals, grades and qualifiers, and has transaction lists for approvals, corrections and metadata changes. Raw and corrected signals are separate calls. Whether these let a past state be rebuilt is not assessed (P-22). |

## Actions to capture (fill in during the meeting)

| Action | Owner | Due |
|---|---|---|
| | | |

## After the meeting
Record answers against D-02, D-03, D-06 and D-09, and log any new decisions (for example data-use terms from item 9) in `architecture-reference.md` first, then update the affected diagrams (03, 11, 12, 13) per the `dst-diagram-change` workflow. Answers become established requirements only when confirmed in writing.