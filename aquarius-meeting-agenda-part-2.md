# AQUARIUS Follow-on Meeting: Part Two Questions

**Purpose:** Additional questions for the follow-on meeting with Aquatic Informatics. This is a separate document from the initial agenda, `aquarius-meeting-agenda.md`, which keeps its own questions AQ-01 to AQ-45 and its own status tracking. Nothing here changes those questions or their answers.
**Status:** Proposed. Questions are drawn from the 2026-12-09 call report (source I), the provisional meeting notes (source G), open decisions D-03, D-06, D-18, D-25, D-26, D-33 and D-36, and the informal inputs in diagram 16 (sources J, K). Nothing here is a requirement.
**Numbering:** Part two questions use the prefix `AQ2-` so they cannot be confused with the initial list. Statuses follow the initial agenda: Open, Partly answered, Answered, Answered (provisional), Answered (tacit).
**Timing note:** Tom Jurenka is on leave from 2026-12-15 to 2027-01-03, so the first group is the questions only he can answer.

## Priority 1: questions only Aquatic Informatics can answer

| ID | Question | Why it matters | Status | Answer or note |
|---|---|---|---|---|
| AQ2-01 | Is the "Alert portal API" a separate API from Publish v2, Provisioning v1 and Acquisition v2? If so, which one is it and can CSKT's DST account use it? | The call report says thresholds come through it. It is not among the three API files we recorded. That it reads thresholds is inferred (AQ-31), so only its identity and access remain. | Open | |
| AQ2-02 | Open action item: we would like access to the documentation discussed on 2026-12-09, before Tom leaves on 2026-12-15. Is the OpenAPI documentation for Publish v2, Provisioning v1 and Acquisition v2 the documentation he meant, or is there more (the listing of common APIs, the Python and R wrapper libraries such as `timeseries_client.py`, the configuration tool, product guides)? If there is more, where is it and how do we get it? | The call report lists "a listing of the common AQUARIUS APIs" as a follow-up for Elijah and Tom, and wrapper libraries and a configuration tool were mentioned. The three OpenAPI descriptions are already readable on CSKT's tenant (C-18). | Open | |

## Priority 2: write-back and new data (D-33, D-36)

| ID | Question | Why it matters | Status | Answer or note |
|---|---|---|---|---|
| AQ2-03 | Does an Acquisition write enter the QA/QC workflow? Does it trigger calculated or statistical series? Does the audit trail record which account wrote the point? | Tom said AQUARIUS could run the calculations. We need to know what a write triggers and who it affects (D-33). | Open | |
| AQ2-04 | Can location folders or tags give CSKT a Mission South group and a separate DST test group, given a location can be in only one folder? | The one-folder rule conflicts with both test zoning (P-19) and location groups (AQ-23, AQ-24). | Open | |

## Priority 3: new data, scale and handover

| ID | Question | Why it matters | Status | Answer or note |
|---|---|---|---|---|
| AQ2-05 | Does AQUARIUS hold or ingest NRCS/SNOTEL data, snow or flow outlooks, or CSKT's flow estimates? If so, how are they stored (future-dated series, notes, reports) and can the Publish API read them? | The informal NRCS/CSKT Hydrologic Outlooks (J, K) and bankfull scaling (D-26) may already be in AQUARIUS. Weather stays informational and outside the water balance. | Open | |
| AQ2-06 | How does AQUARIUS support ensemble time series, meaning a set of forecast or scenario traces for one series, such as probabilistic streamflow or snowmelt outlooks? Can ensembles be stored, and can the Publish API read each member, the issue time of the forecast and summary traces such as the median or percentile bands? | The three recorded API descriptions contain no ensemble, forecast or scenario terms (searched 2026-12-14). Relates to AQ2-05 (outlooks) and D-26. Forecast and outlook inputs are informational today; this does not assume the DST will read them. | Open | |
| AQ2-07 | Can reservoir elevation become storage volume in AQUARIUS (a rating or lookup), or does the DST hold the capacity tables? | D-26 asks where capacity tables and reservoir reference data live. | Open | |
| AQ2-08 | Is there a programmatic way to know about planned maintenance, an upgrade in progress or an outage, such as a status or maintenance endpoint, a status feed or a server version or build call, so the DST can display a warning or banner? | AQ-33 and AQ-37 covered the schedule and the notice process. The API files show no status or health operation (AQ-35), so this asks whether one exists outside them. The DST must flag stale data (D-09). | Open | |

## If time is short

Ask AQ2-01 to AQ2-02 first. AQ2-03 comes next, because it bears on D-33.

## Questions for CSKT and internal items (not for Aquatic Informatics)

- The second type of manually entered data was not recorded in the call report. Check with Peter Morris or Bryan Thoreson.
- Elijah Cahoon's AQUARIUS workflow diagram and telemetry flow diagram are still outstanding (initial agenda, actions table).
- For CSKT: when FIIP or BIA runs the DST in production, whose account does it use, who is the contract party for AQUARIUS access, and who owns support? Aquatic Informatics is not the party to ask, and no additional licensing concern is expected (project team, 2026-12-14). Related to AQ-14, AQ-15, D-01 and D-24.
- For CSKT: pump data (Crow and Flathead), what is the simplest supported path into the DST? Options are a GOES transmitter into AQUARIUS Connect, an Acquisition append from FIIP's SCADA server, or a series CSKT keeps unpublished or restricted. Also open: whether the Flathead plant reports to SCADA and the unit of pump volumes. Related to D-36, D-33 and AQ-40.
- Service credential: Tom said a username and password is not required (JWT or OpenID instead), so GEI designs expiry and rotation with CSKT (Elijah, Cody) around how CSKT operates. Agree the approach with them; not a question for Aquatic Informatics (AQ-16 to AQ-18, P-20, D-03).
- Brian Hogenson asked for a Monday meeting time at the end of the 2026-12-09 call; this follow-on may be that meeting.

## After the meeting

Record answers in the Answer column above and log any new or changed decisions in `architecture-reference.md` first (D-03, D-06, D-18, D-25, D-26, D-33, D-36), then update affected diagrams per the `dst-diagram-change` workflow. Answers become established requirements only when confirmed in writing.
