# FIIP DST field-trip notes — processed

Combined, de-duplicated and organized by theme from raw notes taken during the FIIP field trip, 2026-12-01 to 2026-12-03 (Montana). These are **what we heard and saw**, not confirmed requirements: nothing here changes the architecture until it is promoted into [architecture-reference.md](../architecture-reference.md).

## How to read this document

| Tag | Source (raw, unedited) |
|---|---|
| **A** | Adam Korynta, Teams notes-to-self: [adam-teams-notes-2026-12-01_to_03.md](raw/adam-teams-notes-2026-12-01_to_03.md) |
| **B** | Bryan Thoreson, reMarkable handwriting: [converted text](raw/bryan-thoreson-remarkable-CSKT-converted-text.md) and [handwritten PDF](raw/bryan-thoreson-remarkable-CSKT-handwritten.pdf) |
| **C** | Caleb DeChant (GEI colleague who also attended), notes for the same days plus clarifications added 2026-12-07: [raw notes](raw/dechant-raw-notes-2026-12-01_to_03.md) and [reconciling items](raw/dechant-reconciling-items.md). Each reconciling item says whether it adds to or corrects the earlier combined notes |
| **D** | Adam Korynta, outcomes of the Wednesday meeting on the 2026-11-16 data-call questions, relayed in chat (no raw file) |
| **E** | Peter Morris (GEI), meeting report for the 2026-12-02 IT data call with CSKT (Elijah Cahoon, Cody Goklish, Brian Hogenson): [converted text](raw/peter-morris-2026-12-02-it-data-call-report.md) and [original Word document](raw/peter-morris-2026-12-02-it-data-call-report.docx) |
| **F** | Peter Morris (GEI), meeting report for the 2026-12-03 Data Call 2 with BIA (Craig Eller, Riley Berry) on demand and Water Ticketing: [converted text](raw/peter-morris-2026-12-03-data-call-2-report.md) and [original Word document](raw/peter-morris-2026-12-03-data-call-2-report.docx) |
| **H** | Bryan Thoreson (GEI), "Examples from FIIP" email of 2026-12-10 with a scanned PDF of current daily-decision-meeting artifacts: a blank green-sheet Water Orders form and a page of handwritten ISO notes (pages 2 and 3 only, kept in [raw/bryan-2026-12-10-green-sheet-and-iso-notes.pdf](raw/bryan-2026-12-10-green-sheet-and-iso-notes.pdf)). Page 1 of the PDF is the attendee roster already indexed as IMG_7731, so it is not repeated (it carries email addresses) |
| **G** | Adam Korynta, provisional notes from the 2026-12-09 meeting with Aquatic Informatics (Tom Jurenka), relayed in chat (no raw file), plus the OpenAPI documents CSKT's AQUARIUS tenant publishes (checked 2026-12-09) |
| **J** | Adam Korynta, a note on current operations relayed in chat on 2026-12-11 (no raw file): the daily process is informal on weather, forecasts and flow estimates |
| **K** | Brian Hogenson (CSKT Water Resources Officer), email of 2026-12-11 forwarding his marked-up copy of Appendix B ("Development and Recommendation for Bankfull Discharge Flow Schedules", CSKT Water Management Program, February 2017) of the Amended Biological Assessment for FIIP O&M, adopted as a term and condition for FIIP. Not stored in this repository. Read by OCR from a scan (24 pages), so the flow table on page B-16 and the figures are unverified, and his handwritten mark-ups were not captured |
| **K** | Caleb DeChant (GEI), a chat reply on 2026-12-11 (no raw file) naming the informal inputs "Weather Forecast" and "NRCS/CSKT Hydrologic Outlooks" and placing both ahead of the reservoirs-first step |
| **I** | Peter Morris (GEI), meeting report for the same 2026-12-09 meeting with Aquatic Informatics (revision 2): [converted text](raw/peter-morris-2026-12-09-aquatic-informatics-call-report-r2.md) and [original Word document](raw/peter-morris-2026-12-09-aquatic-informatics-call-report-r2.docx). Reconciled with G in [6.9](#69-meeting-with-aquatic-informatics-2026-12-09-g-i); I is the fuller written record and G keeps points I does not mention |

- Items tagged **A, B** (or with **C**) were captured independently by more than one note-taker. Items with one tag come from one source only.
- **B is machine-converted handwriting and is heavily garbled.** B items are used only where the converted text is legible and consistent with A or with other B passages. Numbers or units that could not be read reliably are marked *(unit unclear)* or left out. Check the handwritten PDF before relying on any B-only number.
- Terms follow [architecture-reference.md](../architecture-reference.md) §9. Where a note names something the reference does not yet define, it is flagged "not in the reference".
- Names are as typed or as read from handwriting; spellings are not verified.
- A few attributions of *who said what* are not recoverable from the notes; they are attributed to the session, not a person.

## Background information

### Who is who

| Party | Role in this work | Where the notes and documents show it |
|---|---|---|
| **FIIP** (Flathead Indian Irrigation Project) | The irrigation project the DST supports. FIIP staff make the daily operational decisions: the project manager works with the water masters, who pass instructions to the ISOs who change gates in the field. FIIP is the intended DST owner. | The roster lists Nick Belcourt, Gordon Wind and Jon Monasmith as "FIIP-BIA" and the water masters as "FIIP". The reference doc names FIIP as intended owner and operational business owner. |
| **BIA** (Bureau of Indian Affairs) | The federal agency whose staff run FIIP (the "FIIP-BIA" roster entries). BIA also has its own staff outside FIIP (Dan Lozar, Craig Eller, Riley Berry) who lead BIA initiatives and the IT side: BIA develops and hosts the Water Ticketing system, and BIA hosting of the DST in production is proposed but not approved (C-03, D-01). | The roster and Thursday's demand session (A, B). Reservoir documents cite BIA operating guidelines and standard operating procedures for FIIP facilities. |
| **CSKT** (Confederated Salish and Kootenai Tribes) | The Tribes of the Flathead Reservation. CSKT contracts for AQUARIUS and its water-measurement staff manage the hydrologic data and its QA/QC, which FIIP uses every day. CSKT staff in water management, GIS and data management attended. | Reference doc §2; the roster; the AQUARIUS discussion (B). |
| **State of Montana** | Represented through the Department of Natural Resources and Conservation (DNRC), whose Compact Implementation Program staff (Pat Lauridson, Maya Rao Singer) took part. Montana is a party, with CSKT, to the water rights settlement. | Roster; Maya's email signature ("Compact Implementation Program", DNRC). |

### How they fit together

- **The Compact ties them together.** The CSKT water rights settlement (the Compact) sets the rules FIIP must operate within: minimum enforceable flows (MEFs), target instream flows (TIFs), RDAs, and minimum reservoir pool elevations. The notes cite Article 4 as the rule set and Appendix 13 for minimum pools. FIIP does the daily water management that has to meet these obligations; the DST is meant to help it do so. **(A, B; reservoir documents)**
- **CITT is the shared technical body.** The CSKT-Montana Compact Implementation Technical Team prepares joint technical products, for example the reservoir capacity tables from the bathymetry work (see [section 7](#7-reference-documents-received)), and approves amendments to them. Brian Hogenson, Maya Rao Singer, Nick Belcourt and Dan Lozar are CITT members (Adam's information), so CSKT, the State and BIA/FIIP all sit on it. Several CITT members are also the people who will use or test the DST. **(documents; Adam)**
- **Data flows one way into FIIP's decisions.** CSKT measures and reviews the data in AQUARIUS; FIIP and the DST read it. BIA holds the demand side (Water Ticketing). So the DST depends on CSKT for measurements and on BIA for demand and, possibly, GIS and hosting. **(reference doc §2–3; A, B)**
- **Several bodies hold parts of the picture.** FIIP and CSKT keep their own maps and systems, and the DST is hoped to close the gap between them. Who owns and hosts the shared GIS is not settled (D-12). **(A)**
- **Why this matters for the architecture.** Ownership, hosting, data stewardship and operational authority belong to different organizations, which is why the reference keeps them as separate responsibilities. See [architecture-reference.md](../architecture-reference.md) §2.

> **Verification.** The roles of FIIP and BIA, CSKT's data role and the State's DNRC representation come from the notes, the roster and the reference doc. That the settlement is between the Tribes, the State and the United States, and the exact legal structure of the Compact, is general background and was not stated in the notes; confirm before quoting it elsewhere.

## 1. Trip at a glance

| Day | What the notes show |
|---|---|
| Tue 2026-12-01 | Kickoff and introductions. FIIP/BIA staff walk through a typical operating season, instream flows, reservoirs, quota and RDAs, pumping, canals and the reservoir-fill spreadsheet. A: Nick opens with the AQUARIUS screen. |
| Wed 2026-12-02 | Field trip, starting at Tabor dam (A). Discussion of target reservoir levels, the DC pool decision point, Post Creek, Crow Creek pumps and secretarial ditches (B). Data-management session on the AQUARIUS web portal, QA/QC and site setup (B). Notes on measurements work by ITRC at Cal Poly (A). Meeting reviewing the 2026-11-16 data-call questions (D; see [6.5](#65-data-call-question-review-wednesday-2026-12-02)). The IT data call with CSKT is also reported in E (see [6.7](#67-it-data-call-with-cskt-wednesday-2026-12-02-e)). |
| Thu 2026-12-03 | Walk-through of recorded operations meetings: a flood-event day and a normal day (A, B). Separate session with BIA staff on demand and Water Ticketing (A, B). Hosting discussion; IT time scheduled after lunch (A). Reservoir-capacity and BiOp details (A, B). The BIA demand and Water Ticketing session ("Data Call 2") is also reported in F (see [6.8](#68-data-call-2-with-bia-demand-and-water-ticketing-thursday-2026-12-03-f)). |

Day assignments are reconstructed from note timestamps and date headings, not from an agenda.

## 2. People and organizations

Roster read from Bryan's photo of the handwritten attendee list ([IMG_7731.jpg](images/IMG_7731.jpg); emails omitted here). Names, organizations and titles are as handwritten.

| Name | Organization | Role as written |
|---|---|---|
| Bryan Thoreson | GEI | Project manager for the DST project; Senior Agricultural Engineer (from his email signature) |
| Adam Korynta | GEI | Software developer tech lead for the DST project |
| Ginger Gillin | GEI | Project consultant; Env. Sci. (as handwritten on the roster) |
| Caleb DeChant | GEI | Assistant project manager and engineering lead (named in B as part of the GEI team; author of source C) |
| Brian Hogenson | CSKT | Member of the CITT (Compact Implementation Technical Team); contract manager. Contact for data and reservoir-capacity records (A, B) |
| Casey Ryan | CSKT | |
| Seth Makepeace (C corrects the earlier reading "Makeplace") | CSKT | Contact for modernization efforts (A). Holds a lot of institutional knowledge |
| Matt Shaughnessy | CSKT | GIS Analyst |
| Liz Dempsey | CSKT | I&E Program Manager |
| Shane Hendrickson | CSKT | Water Management and Planning. Showed strong interest in the DST; holds a lot of institutional knowledge |
| Peter Morris | GEI | Attended the 2026-12-02 IT data call with CSKT and the 2026-12-03 Data Call 2 with BIA; wrote meeting reports E and F. Not on the handwritten roster |
| Elijah Cahoon, Cody Goklish | CSKT | Technical contacts at CSKT for AQUARIUS; expected to be instrumental in the AQUARIUS API integration. Data management (B); questions to be forwarded to Elijah (A) |
| Sam Gabrielson | MSU Extension | New to the team; worth keeping involved but not a lead. Launching an efficiency effort through MSU Extension (A) |
| Pat Lauridson | DNRC | CSKT Compact Coordinator |
| Maya Rao Singer | DNRC | Hydrologist; member of the CITT. Heavily interested in the DST, has many follow-up ideas and a clear view of high- versus low-priority items. Wants to be involved in testing (B) |
| Nick Belcourt | FIIP-BIA | Acting Project Manager; member of the CITT. Primary user of the tool: works with the water masters to give decisions to the ISOs |
| Gordon Wind | FIIP-BIA | Contract Engineer (B: needs water delivered on a schedule) |
| Jon Monasmith | FIIP-BIA | Senior Hydrologist. Appears to be actively trying to take workload off Nick (Adam's observation) |
| Koshon LaCounte, Brian Healy | FIIP | Water masters. C: Brian Healy is an operator with a smaller role in the meetings, helping on the site visits and as a technical reference for travel times and canal conveyance |
| Martin | Not stated | Not a water master. The notes say he would receive new orders and update the DST (A); role to be confirmed. C does not recall who he was; Bryan's handwritten notes may give a surname, read as "Martin Oakland", next to "water management scenarios" (C, unverified). Appears to be actively trying to take workload off Nick (Adam's observation) |
| Dan Lozar | BIA | Member of the CITT. Lead for BIA initiatives; first-level contact, along with Craig Eller and Riley Berry |
| Craig Eller, Riley Berry | BIA | Technical integration contacts for the Water Ticketing system and likely the GIS database. Demand and Water Ticketing session; Craig Eller can host the web app on BIA infrastructure (A, B); C heard likely BIA's AWS |

## 3. Operating context

### 3.1 Daily and seasonal rhythm

- Nick's team meets three times a week in the irrigation season (more in high water) around the AQUARIUS screen. The meeting opens with reservoir elevations, then decides where to move water (south to north) and what instream flows need. Day-to-day management is continuous: "knobs constantly turning" at McDonald, Mission and Tabor. **(A)**
- **Informal outside inputs (J).** "It's a bit informal." The team looks at the National Weather Service page, gets NRCS projections, and CSKT does some flow estimation for them. Caleb (K) names them "Weather Forecast" and "NRCS/CSKT Hydrologic Outlooks", feeding the reservoirs-first step; he has heard Shane describe snow left, and NRCS gives its flow outlooks at CITT meetings. Caleb adds that forecasts feeding the effects estimate would be flood forecasts, which FIIP does not have, so these inputs belong to the reservoirs-first check only (K). How often, who looks, and whether any of it is written down is not stated (D-37). Weather stays informational (C-06).
- Planning is daily. In the morning the team plans the week; the DST could pre-populate decisions from the day before. **(A)**
- Water orders from irrigators begin to arrive in late April to June depending on the spring; main laterals (Mission B, C, 6C, Jocko) start up from demand. FIIP avoids delivering water for a single user because of the conveyance needed. **(A, B)**
- The operators follow the water from the top down, starting at upper Jocko, and check in and re-adjust halfway through the day. **(A)**
- Decisions are not normally changed on Fridays or over the weekend; only major shifts. **(A, B)**
- Nick asked how the DST plays into the weekend (open question). **(A)**
- Travel times differ with conditions. Examples noted: about 14 hours from the North Fork diversion to the Pablo drop at higher flows; about 6 hours from A canal to Post and Pablo, so changes at A canal are made early in the day. After a decision, someone is sent out (perhaps 6 hours later) and the effect downstream may take two days. **(A, B)**
- FIIP requires about 48 hours notice for a turn-on. **(A, B)**
- Crops are mainly pasture and hay for livestock feed, with some grain; row crops such as potatoes were also mentioned. Dry years bring early irrigation to support hay growth. **(C)**
- Operators need a full day to make flow adjustments that start at Placid and run through the Tabor Feeder. **(C)**

### 3.2 Season phases

Three phases were first described, later extended to four (A, B):

1. **Collection:** maintain MEFs, catch spring runoff for storage, manage reservoirs, and prepare for flushing flows.
2. **Collection plus irrigation** (overlap).
3. **Irrigation:** distribute stored water to each division; demand may start in May unless it rains.
4. **Conveyance** if water is left at the end of the season.

Stock water is no longer a separate phase; it is part of irrigation. Pumping may need its own phase (open question; **A**). Pumped water counts toward RDAs, and fall pumping provides carryover water. **(A)**

### 3.3 Terminology the team wants adjusted

- "Mountain reservoirs" become **instream reservoirs**, versus **off-channel reservoirs** that need water pushed to them. Tabor is a hybrid. **(A, B)**
- "Reservoir" levels are discussed as operating level versus total storage. **(A)**

## 4. Water management rules and constraints

### 4.1 Instream flows, MEFs, TIFs and BiOp

- Instream flows are the first thing checked each day. AQUARIUS shows discharge at all gauges; red dots (below instream flow) are the first targets. Some are known issues (natural shortage, private diversions); others need a quick adjustment. **(A, B)**
- There are **34 MEFs** in the monthly pattern. MEF values are entered manually into AQUARIUS at the top of each month. The web portal had not caught up with the December MEF shift; it holds more up-to-date MEF location points. **(A)**
- MEFs must be met regardless of year type, with one stipulation: **C** heard that an MEF need not be met when natural flow cannot support it (this corrects the earlier "at all times" reading). How natural flow is calculated is unconfirmed; C's working assumption is inflow to Mission Reservoir for Mission Creek and inflow to McDonald Reservoir for Post Creek. The priority order heard was MEF, then RDA, then TIF. TIFs apply only once RDAs are met. Article 4 of the Compact is the rule set. **(A, B, C)**
- **MEF18** is also affected by secretarial demand that FIIP does not order or know about, so it can be missed even when FIIP has allocated enough flow on Mission Creek. The DST should flag when this is the likely cause: the water balance says the MEF should be met but it is not. **(C)**
- Instream flows are not meant to draw on storage. The senior water right must be met at all times. **(A, B)**
- If MEFs are not met at a location not controlled by FIIP, FIIP would make a call. **(A)**
- **BiOp flows** apply on **three reaches in B** and **five reaches in A**; the two accounts differ and need checking. Listed sites: Middle Fork, North Fork, Jocko, Jocko below the K, Mission. **(A, B)**
  - BiOp is not the same consideration as an MEF. It is considered mainly toward the tail end of the season, and is set aside when the team is not in control of the water (flood). **(A)**
  - The BiOp flow schedule can change significantly, so it must be highly adjustable. FIIP would supply a list of BiOp nodes (likely manual entry) and prescribed flows come from a memo, then adjust to a hand-written schedule. Martin would receive new orders and update the DST. **(A, B)**
  - The DST could pull up the BiOp memo that must be enforced. **(A)**
  - Post Creek is no longer critical habitat; there is an aspiration to restore trout there. **(A)**
  - BiOp flushing flows at McDonald exceed what the outlet works can pass (350 cfs cited); meeting them can require a full McDonald reservoir and substantial storage. **(A, B)**
  - A site on Jocko labelled S14 (read as "514" in B) has a BiOp flow and does not need to be in the DST. **(A, B)**
- Flushing flows are targeted every year and run on a 20-day schedule when all parties agree supply can support them. **(C)**
- **Appendix B bankfull flow schedules (K).** The 20-day flushing-flow schedule is defined in Appendix B of the Amended Biological Assessment, a term and condition for FIIP. Peaks (cfs): Middle Fork Jocko 85, North Fork Jocko 270, Jocko below K Canal 740, Mission Creek 400 (schedule peak 385, shared with Post Creek), Post Creek below F Canal 385. Each year's schedule is scaled by the forecast April to September volume against the 30-year average and triggered about 10 days before the estimated peak; the technical teams (CSKT, FIIP, USFWS) set the timing. The five regulated points are Middle Fork, North Fork, Jocko below K, Mission and Post, which supports A's five reaches (B's three are not matched); the Post Creek 385 cfs peak against the 350 cfs McDonald outlet figure above is unexplained. **Promoted 2026-12-11** as C-19, P-30 and an extension of D-26.
- Streamflows should mimic the natural hydrograph, avoiding spikes caused by emptying reservoirs. This supports fishery objectives, though it is a lower priority than irrigators. **(A, B)**

### 4.2 RDAs, quota and water year type

- **RDAs** are still being defined. Until RDAs are met, FIIP meets MEFs and then diverts toward the RDA. RDAs change by **water year type** (which can change at any time) and are distinguished by region; each RDA may have its own timeline. **(A)**
- Undecided: when the RDA year cuts off (January 1?). This will affect decisions. **(A)**
- Rulesets for diversion periods may be issued that do not align with the Compact tables. The DST should show red flags when diversions fall outside an RDA's diversion period. **(A)**
- The RDA goal is equity: each division receives the same amount of water, spread over the season, and shortage is spread equally. Equity is over time, not at each moment. **(A, B)**
- Useful DST calculations: roll up RDAs and show burn-down; show how much of each RDA has been used, by division and with trendlines. RDA tracking used to be driven by reservoir elevations rather than RDAs. **(A, B)**
- Example horizon: RDA used up by about August 10 if demand continues; could be extended if irrigators rotate. FIIP could ask irrigators to rotate to stretch the water. **(A)**
- RDA on the North Fork is about 10,000 ac-ft; Placid takes as much as it can given its position at the top of the system. **(A)**
- Placid water is operationally in Mission South, but its RDA is not. **(A)**
- The canal RDA is the administrative point. **(A)**
- **Quota** is contingent, not set aside. It is very conservative early because no one knows when the water will arrive. FIIP wants a pre-season quota and to adjust in May or early June; quota is prorated because reservoirs cannot hold all of it, and is based on RDA use per sub-lateral. Many irrigators want a preseason quota. Quota is tracked at tract level in ordering and delivery accounting, and adjusted at the end of the season. **(A, B)**
- Water is diverted, not necessarily delivered. Pasture demand is effectively unlimited; the DST should help meter out the RDAs. **(A, B)**

### 4.3 Reservoirs

- Reservoir capacity changed after the CITT bathymetry survey (2018–2020, published August 2021): about 100,000 ac-ft was the rule of thumb, with roughly 20% lost after assessment. Updated storage curves and a bankfull memo exist. **(A, B)**. See [reference documents](#7-reference-documents-received).
- Mission dam has a two-stage fill restriction: 3 ft below spillway in spring, 1 ft after runoff. Fill upper reservoirs on the descending limb, usually around the first week of July. **(A)**
- Avoid "fill and spill" (it has happened often and diminishes the water supply) and "panic filling" on the ascending limb. Double-peak hydrographs and rain create the biggest technical challenge; manage on the descending limb to avoid spikes. Spring 2026 was a "wild use-case". **(A, B)**
- Valley reservoirs have lost storage. Water supply varies from 70% to 130% of median. Continuous record exists from 1992 to present but no firm water supply. **(A, B)**
- Higher reservoirs must not be depleted too far; leave water there late in the season so higher demand (still downstream) is not dried out. After July 1 Jocko is managed very differently; Jocko is connected to Tabor only until the Tabor feed ends. **(A, B)**
- Filling McDonald and Mission reservoirs at the same time is a concern: it leaves less flexibility to manage floodwater, and a spill in a big storm could exceed channel capacity. **(C)**
- The system cannot handle emptying both Tabor and Mission at the same time; Lower Crow fills too slowly. Start with Placid and work as the water flows. **(B)**
- Stagger fills by timing: South Mission runoff comes 3–4 weeks earlier, so focus on Tabor earlier in the year and Mission later. **(A)**
- Tabor: constant inflow makes it hard not to overflow the Tabor feeder; start taking water out of the feeder if it will go big. The spillway reaches the DC pool over a concrete channel. **C corrects an earlier reading of "no spillway restrictions":** Tabor has an earthen spillway that FIIP avoids and uses only in an emergency. Tabor feeder changes are limited to roughly 40–50 per day *(unit unclear, B)*. Never run water past the spillway; shut down feeder in stages. **(A, B)**
- Leakage: Lower Jocko leaks through the dam when full (about 50 cfs) and is always slowly depleting; the Middle Fork gage measures this leakage. Leakage from Tabor to Falls Creek also noted. **(A, B)** Tabor also has uncontrollable leakage into Dry Creek that depends on reservoir storage; John is working on a leakage-versus-elevation curve. **(C)**
- Tabor has a complex guide curve: levels are specified at different times of year, including a narrow band in certain periods to support upstream bull trout spawning habitat. A staff gage sits just below the outlet in the canal; it would be entered manually at first, and FIIP is considering an automated gage. **(C)**
- Mission Reservoir's spillway is damaged, so it is used only in emergencies. C's clarification: this is likely the spillway FIIP avoids, not Tabor's. **(C)**
- Lower Crow has a discharge restriction (400 cfs, B). Kicking Horse discharge goes into Ninepipes. **(A, B)**
- Rating curves are not defined at higher flows (not enough points); use change in reservoir elevation instead. Use reservoir elevation changes to infer discharge in lieu of gages. **(A)**
- Reservoir targets are seasonal target elevations, not a single minimum pool; leakage rate calculations feed these. An alert 2–3 weeks before reaching a target was proposed. **(A)**

### 4.4 Pumping

- **Crow Creek:** 4 pumps, about 10 cfs each, on frequency drives (automated), each with a flow magmeter. **(A, B)**
- **Flathead:** 60–65 cfs *(B: 3 pumps at 60 cfs each)*. A says no SCADA; B's converted text mentions VFDs on SCADA without clearly saying where. **Needs confirmation.** **(A, B)**
- About 19,000–20,000 *(unit unclear, probably ac-ft)* was transferred to Pablo in 2026. Flathead pumping depends on lake elevation. **(B)**
- Pump SCADA data currently goes to the FIIP office rather than CSKT; a SCADA integrator from Helena is involved; adding Crow pumps to AQUARIUS would need a GOES transmitter. **(A, B)**
- For the DST, pump entry could be manual; the units must be settled (cfs or ac-ft; if ac-ft, FIIP must calculate). **(A)**
- Options discussed: pull pump flow from CSKT data, or put pump flow into CSKT data, with a private option. **(B)**

## 5. System geography (as described)

- **Divisions and canals:** Mission (A, B, C, 6C canals; roughly 27 gravity feeds off Mission A), Mission South and Mission North, Jocko, Pablo feeder, South Crow feeder, Kicking Horse feeder, Post Creek and Post canals (A–G), Hillside. **(A, B)**
- **DC pool decision point** (administrative): controls how much goes into Mission from Tabor; "DC pool started back at Tabor"; Tabor, DC pool and Mission timings can pile up. Mission releases are set to meet A, B and 6C; direct demand is B, C, 6C and the Mission Creek TIF. **(A, B)**
- **Kicking Horse and Ninepipes:** Post A and G are served only from Kicking Horse; Post C and E are heads of decision points; Post B demand at Ninepipes includes Post C, and Post D includes Post E. The notes later propose taking Post D/E and B/C **off** the decision points because the ISO handles them. Leave enough in Kicking Horse for A and G canals. **(A, B)**
- **Post F** is tailwater; water is pushed to Hillside from Post F. Hillside reservoir and ditch are one decision point; Moiese A is fed by Hillside if available; "lower creek reservoir" (as typed; probably Lower Crow) must be in the Mission South system for the Moiese A decision. Hillside was designed as a buffered reservoir but is not necessarily operated that way. Only certain acres can be served from Hillside. **(A, B)**
- **Post Creek:** may be run from McDonald; no Mission A water in Post Creek; potential to add Post Creek water to the Pablo feeder. A flume over Post Creek is calculated, diverted from Post Creek to the Pablo feeder. **(A, B)**
- **Ashley Creek:** untracked contributor (a weir, no good gage; up to 300 cfs sometimes; has overtopped the canal). A gage is being added; a signal at Ashley and flume measurement would help. As flow drops at the flume, the operator needs to know because it affects the South Crow and Pablo feeders. Ashley adds about 8,000 ac-ft (A, B; **C heard about 5,000 AF**, to confirm) and can be added later. Currently manual entry. **(A, B)**
- **Other unmetered or manual locations:** Ninepipes outlet, Kicking Horse outlet, Tabor outlet (all manual entry; telemetry requested), Dry Creek, Marsh flumes across the Kicking Horse feeder, two secretarial ditches at McDonald (about 10–12 cfs combined). **(A, B)**
- **Mission South** contains the information needed for its decisions, including Pablo Reservoir; Pablo feeder decisions affect Mission North, South and Jocko. **(A, B)**
- **Coleman Coulee** flows from Hillside into Mission Creek; FIIP has tried to manage those flows and the DST should account for them. **(C)**
- **Pressure pipes** are also outfitted with measurements. There is a capacity issue at the flume. **(A)**

## 6. Data, tools and processes

### 6.1 AQUARIUS and CSKT data

- AQUARIUS shows provisional data; data teams validate later. The display limits itself to perennial streams and major canals. **(A, B)**
- Hydrographers apply a shift when a measurement differs by more than 8%; in winter they often download from the data logger. Review is in steps (data logger download, first reviewer, final reviewer); the hydrographer works the record, and data in AQUARIUS is always provisional. Matches reference C-16 and C-17. **(B)**
- The AQUARIUS **web portal** can make sites private by site; a follow-up meeting with Aquatic Informatics was proposed after the first meeting, with email exchanges to Bryan, Brian and Cody. **(B)**
- The DST would **not** import AQUARIUS site alerts; the DST stores instream flow thresholds. USGS sites can be pulled from AQUARIUS. **(B)**
- CSKT and FIIP maintain their own maps and infrastructure; the DST is hoped to close the gap between the two applications. **(A)**
- The DST is not public facing. About 4,000 users were mentioned *(context unclear)*. Public education is a lower priority. **(A)**
- Calibration checks are monthly or as needed. **(A)**
- Public warning: there is no flood-control project; public communication runs through emergency broadcast systems, the Lake County emergency office, CSKT's public site and Mission Valley Power's robo-calls. The DST does not communicate to the public directly. **(A)**

### 6.2 Water ordering and delivery accounting

- Orders are entered through an **ArcGIS notebook**. An order becomes active when water is available, with a requested start day (often afternoon); green sheets may not be entered until the afternoon or next day. **(A)**
- The ordering states discussed: **requested, active, completed**. A fourth tier, **scheduled** (so unmet demand can be pushed to the future), is **deferred to year 2**, not part of the initial scope. CRIT uses a four-tier process and FIIP decided to use it. **(A, B)**
- Demand must be overridable; some demand is unknown and entered manually; the DST should allow revising demand. Reconciliation between what happened and what was recommended is wanted. **(A)**
- At least 48 hours is needed for demand. How often to retrieve data (on demand or scheduled import) and a message queue for events were discussed. **(A)**
- The ISO decides how to supply when water is short; this is outside the DST. **(A)**
- Losses: operators know they may have only 30 cfs at a headgate but need more to get there. Ideas: default losses table tweakable day-to-day, trending losses and gains as data accrues, a fictitious order as an entry point. Estimated "each gate at 5% more". **(A)**
- The DST would start at headworks and roll up to the main canal. How much granularity to bake in is open. **(A)**
- Wasteways: unmeasured wasteways would be manual entry (optional input), not carried forward "until changed" because the check is a one-time reading; their exact location does not affect DST calculation and would appear as a layer, not in the default schematic. **(A)**
- **21A subsidizes the tail end of C** (a sublateral of B) fairly often; a flume would be needed to know how much goes to C. The proposal should call out the granularity concern in the foundation so a lateral-level DST is possible later. **(A)**
- Delivery point and acreage: 1870s-era "61 maps" record original delivery points per farm unit and are used when a user needs acreage or delivery point; the O&M manual lists acres by division. Whether the DST needs total acres per canal is open. **(A)**
- Green sheets: FIIP is getting them back online (work in progress); 2026 green sheet data was good for some users; water is given by number of pivots or wheel lines. FIIP wants red flags for diversions out of season. **(A, B)**
- Soil moisture: carry-over differed on the northwest side in water year 2026 (ground not frozen, moisture to 27 inches); the previous year was the opposite. **(A)**

### 6.3 Secretarial ditches

- "Secretarials" are ditches from the 1870s, built under the Secretary of the Interior by indigenous peoples. They carry a wholly separate water right with a different priority date and are not impacted or controlled by FIIP; C-acres were mapped per tract. Water delivered to C-acres counts against the RDA, so ordering and accounting must record it. **(A, B)**
- Proposed treatment: a **red flag** to tell the operator a secretarial is on (a water-balance red flag with A, B, C unchanged probably means a secretarial ditch); an entry point for additional demand; extra logic to identify when a secretarial is on; or defer the consideration if too complicated. Establishing the framework early may pay off because Mission North and Jocko have the same issue. **(A, B)**
- Areas named as having secretarial issues (as typed): north Crow Creek, "mud crow creek", Finley Creek, Post Creek. **(A)**

### 6.4 Weather, forecast and operator tools

- Weather is looked at closely (7-day and 3-day forecasts, last 6 hours of rain, temperature differentials). There is a liaison at the National Weather Service. The question "what data will we schedule retrieve? weather?" was left open. Weather remains informational (reference C-06). **(A, B)**
- SNOTEL and SWE data are tracked to analyze filling. **(A)**
- The **reservoir fill estimate spreadsheet** (yellow = data entry; includes the max of the rating curve) is used in weekly meetings; the DST does the reservoir balance. Add a column for yesterday's volume. **(A, B)**
- Color codes matter. Tabular, schematic and GIS views are all wanted: a tabular spreadsheet view, a schematic, and a GIS view like the one FIIP and BIA already use. **(A, B)**
- Red check-mark: flag known and accepted warnings with a note. **(A)**
- A capacity-and-operating-capacity table ("tables to fill") and design versus actual ditch capacity, to expose chokepoints. **(A)**
- Show computed (back-calculated) flows to avoid hand calculation. **(A)**
- Backup reservoir data from BIA Safety of Dams may appear in the web portal during outages; no need to flag backup-sourced data when it arrives via the portal. **(A)**
- Manual elevation measurements were needed during an outage when a bubbler was loose. **(A)**
- Staff gage in flume versus stilling well; staff measure up to 10 times a day in spring. **(A)**
- Historical post-mortems and archival are needed. **(A)**
- Show the result of a decision on the schematic, and some time after the decision (4 hours, 6 hours, and so on). **(B)**
- Meeting recordings serve as the action list. **(A)**
- Mass-balance computation speed was asked about; percentage adjustments should toggle up and down smoothly. **(A)**
- Ability to add decision points; this should be configurable. **(A)**
- Only FIIP can change FIIP parameters. CSKT may lack access but could hold admin roles. The DST should record institutional knowledge at decision points and print/memorialize decisions for supervisors. **(A, B)**
- FIIP and BIA have updated turnout layers; open question when and how to update ArcGIS layers. **(B)**
- The shared GIS includes kmz files such as `flathead_dwp_map.kmz`. **(A)**
- Operations models were judged "too much black box"; efficiency and demand are hard to model (earlier dummy demands needed). Soil recharge and return flows are assumptions to document. **(A)**
- Turnover has lost institutional knowledge; SOPs are old (2008 manuals); designs do not match as-built. Document the source of every number. **(A)**

### 6.5 Data-call question review (Wednesday 2026-12-02)

On Wednesday the team met to go through the questions in the *DRAFT FIIP DST: Data Call Action Items, Data Requests, and Questions* document (2026-11-16, follow-up to the 2026-11-12 AQUARIUS call). Outcomes as relayed by Adam **(D)**; the date is inferred as the Wednesday of the trip and not stated in the source. Peter Morris's meeting report **(E)** dates the IT data call 2026-12-02 and covers much of the same ground in more detail (see [6.7](#67-it-data-call-with-cskt-wednesday-2026-12-02-e)); it is not stated that D and E describe the same meeting. More outcomes may be added as they are relayed.

- **Test AQUARIUS instance (Q-01, A-03).** There is likely a way to set up a test instance of AQUARIUS for DST development and testing without affecting production systems. Elijah Cahoon (CSKT) will check with the Aquatic Informatics representative. Not yet confirmed.
- **AQUARIUS workflow diagram (Q-07, D-02).** Elijah is getting a diagram of the AQUARIUS workflow and will send it to GEI. It should inform the reconstructed AQUARIUS functional view.
- **Licensing (Q-02).** No known issues with GEI needing an AQUARIUS license.
- **Access and permissions (Q-03, D-05).** Elijah/Cody can set up AQUARIUS user groups with exact permissions for DST backend queries. Those groups provide access to any needed unpublished data. Notably, SCADA data from the new pumps may be unpublished; the decision and the SCADA-to-AQUARIUS integration are not yet finalized.
- **Communication (D-08, A-03).** Elijah/Cody will establish a communications pipeline from GEI to Aquatic Informatics. No issues foreseen with GEI communicating with them directly.
- **QA/QC (Q-13, D-03).** The three-step process is similar to USGS's two-step process, with an additional hydrologist review.
- **Rating curves (Q-10, D-04).** Rating curves are available through AQUARIUS. Whether shift history and as-of-date expanded curves are available was not reported.
- **Demand (Q-06, A-02).** Irrigation orders will come from the Water Ticketing system developed by BIA.
- **Decision logs (D-09).** Operating decisions are not currently captured. They are sometimes on handwritten paper notes; the notable record is the Teams meeting call recordings.
- **Missing measurements (Q-15).** The DST will try to calculate flows at unmeasured locations by back-calculation. Where that is not feasible, values are entered manually in the DST, and manual values can be filled in from previous decision records.
- **Change events (G-04).** Headgate, check and reservoir-outlet changes and pump on/off are not recorded as events. The only record is the resulting flow measurements.
- **Canal losses and spill (G-06).** ISOs usually know losses and spill from diversions; these will be entered manually in the DST.
- **Naming (G-11).** The DST should provide naming aliases and resolve names that differ between AQUARIUS and Water Ticketing.
- **Operating-rule priority.** BiOps and mirroring natural flows are lower-priority operating rules.

### 6.6 Design ideas and data-quality flags from the DeChant notes (C)

- **Display.** FIIP was interested in a teacup diagram for reservoirs. For Mission North, show every reservoir and its storage status, and every MEF point (Mud Creek, Middle Crow, South Crow) with the status of its flow. Also plots of fill date and draw-down date, and color-coded canal percent of capacity.
- **Model extent.** Go all the way up to Placid Creek for the Tabor Feeder, which also needs Upper and Lower Jocko Reservoirs and the diversions on the Middle Fork and North Fork Jocko. Include Crow Reservoir storage and Crow pump flows. Add Pablo to complete reservoir balancing.
- **Aliases.** CSKT and FIIP name some locations differently. Display FIIP names and keep the CSKT names available (extends the naming item in [6.5](#65-data-call-question-review-wednesday-2026-12-02)).
- **Calibration.** Calibrate at multiple flow levels: dry, normal and wet years, using data from 1992 to present. Aggregate canal efficiency of 18-20% was heard; consider letting users override it.
- **Flow-point types.** Calculated (show the equation, allow override), telemetered (can be wrong, so allow override) and manual (canal flows and tailwater, not measured regularly). Manual and carried-forward values are color coded by time since entry.
- **Data-quality flags.** Flag input data that is questionable or out of date, and alert when a data point was recently overridden. Overrides are needed for flows pulled from AQUARIUS, flows at ungaged points, and operational (as opposed to design) capacities.
- MEF18 and secretarial demand are covered in [4.1](#41-instream-flows-mefs-tifs-and-biop) and [6.3](#63-secretarial-ditches).

### 6.7 IT data call with CSKT (Wednesday 2026-12-02) (E)

Source: Peter Morris's meeting report **(E)**. Attendees: Elijah Cahoon, Cody Goklish and Brian Hogenson (CSKT); Peter Morris (GEI). Meeting time not recorded. A follow-up to the 2026-11-12 data call, reviewing GEI's open questions on AQUARIUS data access, telemetry, data quality and how the DST will use CSKT data. Overlaps with [6.5](#65-data-call-question-review-wednesday-2026-12-02) (D); items below are new or add detail.

**People and hosting**
- Elijah Cahoon is CSKT's data management specialist for AQUARIUS and hydrology. The annual water measurement report to the CITT, first prepared by Cody, has been handed to Elijah.
- DST hosting is **not yet known**. FIIP has an office that could host it, or BIA could (BIA's regional office is in Portland; Denver was also mentioned). The BIA water-ticketing discussion followed on 2026-12-03 ([6.8](#68-data-call-2-with-bia-demand-and-water-ticketing-thursday-2026-12-03-f)).

**Data access and test environment**
- CSKT uses AQUARIUS Connect for field data, AQUARIUS Time Series for time series, field measurements and ratings, and the AQUARIUS web portal for display.
- Provisional data has approval levels and is not all public; CSKT can choose to make it public.
- The DST would pull its input data through a **read-only API account**. View groups give different groups different levels of access. An AQUARIUS test instance "does or can exist" (D says "likely"; still not confirmed).
- CSKT is the initial point of contact with Aquatic Informatics; after that GEI can contact them directly.

**Telemetry and processing**
- Data goes from field stations through NOAA and DADDS to AQUARIUS Connect, which decodes it onto the CSKT on-premises server. Elijah has a flow diagram of this path and will share it. AQUARIUS Time Series does the computations. Ratings are also held on the transmission devices.
- Whether input data can be **re-run** in AQUARIUS will be checked.
- The DST will need **provisional data**, because operating decisions are made on the data available at the time. The USGS data import was also discussed.
- AQUARIUS alerts notify the hydrographer assigned to each stream. The DST could use them; how is to be worked out. The DST could replace FIIP's current dashboards and become the daily driver.

**Data quality and approval**
- CSKT uses a three-step process: the hydrographer for a stream applies corrections in the field and uploads the measurement; if **drift is greater than 8%** the hydrographer applies a shift, revises the time series to use it and fills gaps; a second person reviews, it returns to the hydrographer for corrections, then goes to a final approver. USGS uses two steps (hydrographer, then final approval).
- Data starts with grade "undefined"; the hydrographer assigns USGS-style grades such as "fair". A status bar shows approval by timestamp. Gage height is converted to discharge, and daily average, maximum and minimum are computed.
- Gap filling: linear or logarithmic interpolation, or estimation from adjacent gage records. Past the end of the period of record, the last known good value is repeated. Flashy values are smoothed with a period average. Where sensors are removed over winter, year-round records serve as proxies.

**Canal data, demand and data age**
- Instantaneous data works for canals. Demand is treated as constant over 24 hours and revised as orders arrive; the last value carries forward until a new one arrives.
- The DST should show the time of the latest AQUARIUS value for each site and flag sites whose data is older than a set limit, to encourage ditch tenders to enter data manually. Record each change when it is made: a change sets a value that holds until the next change, and regular-interval data can be derived from it.
- Manual overrides happen daily. **Unclear what happens to an override when the next import arrives**; today it may have to be repeated each day. Weekend (Saturday and Sunday) processing also needs to be addressed. Forecasting will help decisions.

**Locations and system view**
- AQUARIUS can group locations; five are in Mission South. Some decision points fall outside the groupings.
- Users want the whole system in one view rather than separate sub-areas, highlighting the objects in one area and fading the others. The daily workflow may follow site type: reservoirs first, then canal demands. Whether the DST will help manage MEF violations was raised.

**Follow-up (E):** Elijah to share the telemetry flow diagram; check whether input data can be re-run; set up read-only API access and a test instance for GEI. Open: how AQUARIUS alerts work with the DST; what happens to manual overrides at the next import; weekend processing; which decision points fall outside the AQUARIUS location groups; whether the DST helps manage MEF violations; DST hosting.

### 6.8 Data Call 2 with BIA: demand and Water Ticketing (Thursday 2026-12-03) (F)

Source: Peter Morris's meeting report **(F)**. Attendees: Craig Eller and Riley Berry (BIA); Peter Morris (GEI); others to confirm. Meeting time not recorded. Purpose: understand the demand and water-ticketing system BIA is developing for FIIP and how its data will reach the DST. Overlaps with the Thursday demand session in A and B ([6.2](#62-water-ordering-and-delivery-accounting)).

**Hosting**
- The DST website **can be hosted on Amazon AWS** (consistent with C hearing likely BIA's AWS). Production hosting remains proposed and not approved.

**Demand data and access**
- Topics: how to retrieve demand data; short- versus long-term demand. The ticketing system is a GIS deployment; demand comes over at the canal or heading level as a tabular import.
- Access is through a **REST service with a headless (service) account**, one record per canal.
- Demands are ticket based: each ticket is tied to a delivery point and ditch and rolled up to the canal. Python can supply requested and active demand at the canal level, and a **trigger in the data set can signal a change in demand**. The DST would access the data every day and as changes are made.
- BIA can provide **test demand data**, produced by Python scripting; the format is still to be worked out.

**How water orders work**
- **Active** ticket: water is being delivered. **Requested** ticket: delivery has not started. A request must be filled within 48 hours and can have a start time; hourly timing is sufficient (a 15-minute schedule was also mentioned).
- Some ISOs have an iPad and receive calls for water directly. A landowner can also call the main office, which records the request and dispatches it to the ISO. The ISO either enters the request or delivers right away, so the ticket becomes a request or goes active. If water is not available it stays a request.
- On delivery the ISO fills out a **green sheet**; it is the completed ticket, and the water ticket is updated from it before flowing into the DST. Craig and Riley are designing the new electronic system to capture this.
- Time is a hard variable. A Colorado example uses four phases (request, scheduled, active, completed); FIIP uses three, without "scheduled". The four-step process and what the DST needs to support scheduling later will be looked at in **year two**.
- Application views shown: ticket counts and flows by status, a tract list with operators and requested flows, a map, a dashboard (demand, compliance, transfers and losses, infrastructure, flow, storage, weather) and demand by canal.

**Operating decisions on demand**
- Decisions on demand orders have been left to the ISO, who determines the water need and can shut one delivery down to start another. The need is to know potential demand, negotiate requests to determine what can be met, then do a demand true-up. The DST should show how many orders exist now and how much water is available. Handling of active requests for tomorrow that are on deck is open.
- Getting all demand tickets into the system will be a challenge and unknown demand has to be accepted. Active demand is known once the green sheet is entered. Without an iPad an ISO cannot report operations, so there is a **gap between an active ticket being created and the physical operation**. An override is needed when record keeping has not caught up. A snapshot will have trouble capturing the changing state of demand.

**Overrides, losses and water balance**
- Demand is pulled from ticketing; the DST should be able to **override it, recording who and when**.
- Losses are shown explicitly: the DST shows expected losses per reach, defaulted from the trend of actual losses calculated from real data, and these can be overridden. The DST should support demand adjustments in both directions (gains and losses), project forward from actuals, and compare demands, gains and losses with the water balance between gages.

**Reservoir operations and daily decisions**
- Reservoir operations do not need ticketing; they are recorded in the DST. All decisions from the Wednesday morning meeting should be recorded in the DST. Each morning operators reconcile the previous day's decisions, then make the day's decisions, starting with reservoirs. The DST should replicate the spreadsheet that was observed. Reservoir levels are carried into the DST. A **15-day marching order** is entered and can be adjusted daily.

**Manual data and tail-end sites**
- The DST must make available records held in no system, such as DC2. Morning measurements at critical sites are entered before or during the morning meeting; changes are logged. The DST timestamps these entries and **color-codes them by age**, and distinguishes values it queries from values entered by hand (for example DC2 and 6C).
- The canal **tail end** is critical: operations change based on it. Where unmeasured, the ISO would have to enter it daily (labor-intensive). About **3% could be modeled as an operational loss**. The tail end is checked before demand goes active, by manual measurement or telemetry, which will help refine the operational loss. Critical laterals should have the same option. Tail-end entries are made when an operator is present, not with every change, and vary widely.
- Ditch-rider practice: check the tail end first. If there is no water there, ask whether there are enough orders, where the water is going, and whether the canal failed. Do not turn the flow up until you know; check the tail end and work up.
- The DST will have **two types of manually entered sites**. Exact location is not needed; association with the canal is enough, and exact location can be supported as a map layer. Whether operations must be recorded explicitly, or observing them in the data is enough, is open.

**Scope and future work**
- Demand at the canal heading comes into the DST for the ISO to use in deciding operations. Ditch riders should be trained to use the data; the simpler the interface, the more it will be used.
- **Turnout detail stays out of the DST.** For example, the 8 people on canal F who ordered water have individual turnout values and a canal total in ticketing, but the DST has only the canal total. A **lateral-level DST** could follow as a separate application depending on the DST, 2 to 3 years after the DST is in operation. Automation is not planned.
- Questions for the use case: how the DST helps new staff with varying knowledge as conditions change; concern about meeting buyout time constraints; the DST needs to support dynamic operations.

**Follow-up (F):** BIA to provide test demand data and its format. Craig and Riley return to the Program Review and asked to be kept in the loop (contact emails are in the raw report). Open: on-deck requests for tomorrow; the gap between tickets and field operations where ISOs have no iPad; whether operations must be recorded explicitly; which canals and laterals need tail-end sites; scheduled demands in year two; DST hosting.

### 6.9 Meeting with Aquatic Informatics (2026-12-09) (G, I)

Source: Adam Korynta's provisional notes **(G)**. Attendees: Tom Jurenka (Aquatic Informatics); Elijah Cahoon, Cody Goklish and Brian Hogenson (CSKT); Bryan Thoreson, Peter Morris and Adam Korynta (GEI). Agenda and question list: [aquarius-meeting-agenda.md](../aquarius-meeting-agenda.md). The notes end with an empty bullet; only the four written items are recorded. Peter Morris's report **(I)** covers the same meeting (11:00 AM to 12:00 PM; Brian Hogenson organized it and left early) and was reconciled with G on 2026-12-10: where the two agree the G text below stands; additions and differences from I are in the sub-sections marked *(I)* and in the reconciliation table at the end of this section.

**Test environment and load**
- Tom did not think a separate AQUARIUS test instance is needed. Locations and time series can be zoned so production data stays clearly separate, and the cost of a test instance would not be worth the access the DST needs. He had no concern about rate limiting or about affecting production performance.

**Writing back to AQUARIUS**
- Brian is concerned about storing DST-entered manual data in AQUARIUS, because FIIP would own that data and CSKT owns the AQUARIUS system.
- Tom said it is possible to store that data back to AQUARIUS, possibly with a call to store, then run calculations there to keep computation uniform. Peter noted that holding the math rules in AQUARIUS would reduce redundancy from building that tooling in the DST.

**Authentication**
- AQUARIUS handles OpenID, username and password, or Azure (presumed Microsoft Entra ID).
- The DST would call AQUARIUS with a machine-to-machine token. DST users would not reuse the Microsoft login CSKT uses, because FIIP owns the DST. DST user sign-in would likely use the same mechanism as Water Ticketing, through BIA's infrastructure.

**Versions of the data**
- A time series has two versions only: raw data (provisional or accepted) and corrected data. There are no intermediate versions, so an AQUARIUS time series is not immutable for audit purposes and the DST must capture snapshots.

**Network, mobile entry and location groups**
- AQUARIUS is available publicly, so it places no IP allow-list or network requirement on the DST host. Whether the DST itself is public stays open (D-34).
- The idea of ISOs entering measurements from their phones, instead of phoning them in or bringing them to the daily meeting, was raised in discussion. Adam's recommendation is a later phase (regional Phase 3 or later); recorded as F-64 in the feature inventory.
- Elijah handles the AQUARIUS location grouping. A location cannot be added to more than one group. The manual data points the DST needs are not in AQUARIUS today.

**MEFs**
- CSKT updates the current MEFs in AQUARIUS manually on the first of every month. The DST was asked to track MEFs separately because of this.

**Support contact**
- GEI can connect openly with Tom as needed to stand up the DST, and he is the point of contact for support. He is out of office from 15 December 2026 through early January 2027.

**API stability**
- Tom said the endpoints the DST is likely to use have been stable for a long time and he has never seen a backwards-incompatible break. Endpoint policy is that they stay backwards compatible, with only added functionality or bug fixes. AQUARIUS applications are updated quarterly and CSKT is issued changelogs when versions change.

**Push and events**
- Tom confirmed there is no push from AQUARIUS; it is designed as read-only for consumers, so the DST has to poll.

**Licensing, access and snapshot copies**
- Aquatic Informatics raised no licensing concern or restriction on GEI's access to CSKT's AQUARIUS. GEI needs permissions made available, and CSKT does that. The DST would not need a license of its own, because CSKT provides the access (project team).
- No concern was raised about Aquatic Informatics owning the CSKT data, so the DST holding snapshot copies internally has tacit approval (no objection). Brian (CSKT) also raised no objection to snapshotting the data into the DST database. Both are tacit, not stated and not in writing.

**Follow-up (G):** Elijah still owes the AQUARIUS workflow diagram and the telemetry flow diagram. From I: Elijah and Tom to send a list of the common AQUARIUS APIs; possible Monday meeting to be scheduled.

**Added by the Aquatic Informatics call report (I)**
- *Who Tom is.* Systems (solutions) engineer at Aquatic Informatics, 8 years there, previously a product specialist. He is available to work on prototypes. Leave: 15 December 2026 to 3 January 2027 (G: "through early January").
- *Topics raised at the start.* Events, the levels of API access, and which AQUARIUS modules CSKT uses (the modules question was not answered in the report; open).
- *API families.* Tom described three: the **Publish API** (a rich set of read requests), the **Acquisition API** and the **Provisioning API** (creation). The Provisioning Swagger page was shown; its resources include approval levels, audit trail, computation periods and types, dropdown lists, extended attributes, field data plugins, grades, interpolation types, location folders, locations, location types, monitoring methods, OpenID Connect, parameters and qualifier groups. This matches the OpenAPI files read on 2026-12-09 (C-18).
- *Wrapping tools.* A Windows configuration tool that uses the APIs and exchanges CSV, plus R and Python wrapper libraries (for example `timeseries_client.py`). Generating client code from the OpenAPI definitions is standard practice. Tom asked what integrations GEI plans.
- *Versions.* Report says the Publish API is on version 2 and the others on version 1; the files read on 2026-12-09 show Acquisition on v2 (see the table below).
- *Authentication.* AQUARIUS supports JWT, OpenID and Azure, with API access to time series. **Machine-to-machine access to CSKT's AQUARIUS needs to go through a user ID and password** (G recorded "a machine-to-machine token"; see the table below). Rating curves have read API access. Thresholds are available through the Alert portal API. Elijah and Tom can provide a listing of the common APIs.
- *Test versus production.* Tom might recommend using production rather than a test environment. Locations go in a folder, and user IDs can be limited to that folder, which isolates test data from production data; a location can be in only one folder at a time. GEI's integration data would be kept apart from production data this way. Contractor licensing was discussed and is listed as an open question.
- *Revisions and approvals.* AQUARIUS keeps the raw and the latest revision of a time series (a baseline and a "top of stack"). Data can be inserted with override. **Data becomes immutable through approval.**
- *DST context given to Tom.* The DST has its own separate database and system and FIIP owns its data. Manual entry (by ISOs and ditch riders) goes into the DST, kept apart from CSKT data. Sites outside the CSKT system get manual entry, and their telemetry might later be brought into CSKT. There are two types of manual data: intermittent, irregular readings, and a second type the report does not record (open).
- *Follow-up (I).* Elijah and Tom to provide a list of the common AQUARIUS APIs. Brian asked the group to schedule a possible Monday meeting and tell Brian, Elijah and Cody the time.

**Reconciliation of G and I (2026-12-10)**

| Topic | G | I | Treatment |
|---|---|---|---|
| Machine-to-machine access | Machine-to-machine token | User ID and password; also lists JWT, OpenID, Azure | **I is more specific and fits the OpenAPI files** (session sign-in with credentials, no OAuth flow). Read as a service user account with a password until Tom or Elijah confirm otherwise. Narrows D-03 and AQ-17; P-20 wording adjusted 2026-12-10 |
| Immutability | Two versions only; **not** immutable for audit; DST must snapshot | Raw and latest revision; **data becomes immutable through approval** | Not resolved. Both can be true (approved ranges locked, corrected version otherwise changeable), but this was not stated. The snapshot approach (P-22) stays, since approval may not be applied to the data behind a given decision. Confirm with Tom or Elijah how approval locks data and whether the corrected version of an approved range can change |
| Test environment | Zoned locations and series; no separate instance | Folder with restricted user IDs; Tom may recommend production; contractor licensing listed as open | Consistent in substance. I also lists "test environment versus a production folder with contractor licensing" as **open**, whereas G records no licensing concern. Treat the folder approach as proposed (P-19) and the contractor-licensing question as open |
| Locations in groups | A location cannot be in more than one group | A location can be in only one folder | Consistent. The OpenAPI files list primary and secondary folders per location (AQ-24 note), so "folder" and "group" may not be the same thing; confirm with Elijah |
| Acquisition API version | Acquisition v2 (files) | "The others are on version 1" | The files are the authority for CSKT's tenant; keep v2 (C-18). Tom's remark is probably general |
| Write-back of DST manual data | Brian concerned; Tom said storing back is possible, with calculations then run in AQUARIUS | Manual data goes into the DST and is kept apart from CSKT; write-back not mentioned | Not a conflict (I omits it), but I reflects the working assumption of separation. D-33 stays open |
| Polling, no push | No push; DST polls | No event system; changes detected by polling for time-series changes | Agree |
| API stability and quarterly releases | Backwards compatible; quarterly updates | Backward compatible; quarterly releases; Publish v2 | Agree |
| Alerts and thresholds | Not covered | Thresholds available through the Alert portal API | New (I). The OpenAPI files show thresholds on series and no alert operations (AQ-31); confirm the "Alert portal API" |
| Rating curves | Not covered | Read API access | New (I); matches the files (AQ-27) |
| Points only in G | Monthly manual MEF update on the first; phone entry by ISOs (F-64); AQUARIUS is public (no IP allow-list); DST user sign-in through BIA; tacit non-objection to snapshots and to GEI access; no licence needed for the DST | Not mentioned | Kept from G as provisional. I does not contradict them; it is a shorter record and Brian left early |
| Oddity in I | | "GEI's usage should not impact the performance of DST" | Read as **AQUARIUS** performance, matching G (no concern about production performance). Confirm with Peter |

**APIs available at CSKT**
- Tom pointed to the Swagger (OpenAPI) pages for the Publish and Provisioning APIs and mentioned an acquisition API. The files were read on 2026-12-09: Publish v2, Provisioning v1 and Acquisition v2 are all published on `cskt.aquaticinformatics.net` (see C-18). Findings and the questions they answer are in the agenda's "Documented in the OpenAPI files" table.

### 6.10 Current paper artifacts: green sheet and ISO notes (2026-12-10) (H)

Two scans from today's daily decision process, sent by Bryan. Handwriting was read from the scan, so abbreviations and units below are readings, not confirmed. See [the scan](raw/bryan-2026-12-10-green-sheet-and-iso-notes.pdf) (pages 1 and 2).

**Green sheet (page 1, "Water Orders", marked "GREEN OFFICE COPY", printed in landscape).** The irrigators' current demand request form, to be phased into Water Ticketing (F: FIIP is getting green sheets back online; 6.2).

- Header: **Ditchrider** and **Date**. One row per order (about 20 rows per sheet).
- Columns: **Operator**, **Tract number**, **Type**, **Delivery date**, **Time**, **Flow**, **Lateral or canal**, **Turnout number**, **Comments**.
- **Type** codes printed on the form: **1-ON** (total flow currently being delivered to the tract), **2-CHANGE FLOW** (total flow currently being delivered to the tract), **3-OFF** (no flow, written "0.0"). So Flow is always the **total flow to the tract after the order**, not the increment, and an order has a type separate from the requested/active/completed state (P-10).
- The sheet is addressed by tract, lateral or canal and turnout, which are GIS-side identifiers (D-12). The tract-level key supports quota tracking at tract level (D-35). The form is a blank example; no real orders are shown.

**Handwritten ISO notes (page 2, dated "6/29" and "7/1", year not written).** The sheet the team takes to the ISOs after the morning decision.

- **Readings block.** Seven labeled values, each as a 6/29 value with a number in parentheses, then a 7/1 value: `9 3009.95 (10)` then `3009.96`; `KH 3058.93 (60)` then `3059.63`; `Mac 3597.97 (98)` then `3597.43`; `Mis 3405.19 (65)` then `3405.64` (an intermediate `3405.63` is also written); `Tab 4022.8 (24.6)` then `4024.47`; `Jac 4311.80 (40)` then `4311.44`; `Blk 4428.50 (0)` then `4427.79`. These are read as **reservoir surface elevations in feet** (McDonald "Mac" 3597.97 sits inside the 3,592.5 to 3,598.0 ft band in P-24; Tabor about 4,022; "9" is read as Ninepipe, "KH" as Kicking Horse, "Mis" as Mission, "Tab" as Tabor, "Jac" and "Blk" unidentified). The parenthetical is **not identified**: possibly the outflow in cfs (Blk 0, Tab 24.6) *(unit unclear)*. This matches the meeting opening with reservoir elevations (3.1) and the fill spreadsheet that P-27 would replace.
- **Instructions below the readings** (several carry a slash in the margin, possibly meaning done; not confirmed):
  - "Cut flow into 9 pipes in half"; "Take the rest late afternoon / leave".
  - "Push Mission out. Put up 450 cfs".
  - "Close KH feeder / Post Creek side 85.75 cfs. Put in creek".
  - "Pull couple boards at Post & Pablo flume".
  - Gate settings in percent with a flow per gate: "15% to 20%: 20 cfs per gate", "22%: 30 cfs per gate", "15% to 24%: 3 gates later afternoon (now), 2 gates late afternoon".
  - "Gan 120 cfs" ("Gan" not identified).
  - "7/1 stage down 50 cfs at a time. Tabor 1st (afternoon)". This agrees with the Tabor feeder change limit of about 40 to 50 cfs (P-24, unit unconfirmed): it is the first handwriting evidence of that rate.
- What the instructions show about content: each line names a **structure or reach** (reservoir outlet, feeder, flume, gate group), an **action** (cut, put up, close, pull boards, open or adjust gates, stage down) with a **flow target in cfs or a gate setting in percent**, and often a **timing or order** ("now", "late afternoon", "Tabor first", "50 cfs at a time"). Setpoints can be a rate of change as well as a level.

The current daily process these notes describe is drawn in diagram 16 (see [architecture-reference.md](../architecture-reference.md) §5.1); details still to confirm with FIIP are D-37.

## 7. Reference documents received

Sent to Bryan on 2026-12-01 by Maya Rao Singer (DNRC Compact Implementation Program), with Brian Hogenson (CSKT) copied, and forwarded to the project team on 2026-12-06:

- [2021-08 CITT Reservoir Capacity Results](reference/2021-08_CITT-Reservoir-Capacity-Results.pdf) (71 pages): updated capacity tables and curves for fourteen FIIP reservoirs from the 2018–2020 bathymetry and survey work, prepared by the CSKT-Montana Compact Implementation Technical Team.
- [2023-11 Mission Reservoir Capacity Table and Curve Update](reference/2023-11_Mission-Reservoir-Capacity-Table-and-Curve-Update.pdf) (8 pages): amends the Mission Reservoir interim minimum pool level to **3,377.0 ft** (763 ac-ft), correcting an earlier 3,370.0 ft value. Staff should use the October 2023 table. The memo itself states the figure inconsistently in places (it also prints "3,770.0" and "3,777.0"); use the PDF.

Received 2026-12-11 from Brian Hogenson (CSKT), source **K**: Appendix B of the Amended Biological Assessment for FIIP O&M (bankfull discharge flow schedules, February 2017), 24 pages, a marked-up scan. It is not stored here; ask CSKT for the original before redistributing. Its contents are promoted as C-19 and P-30.

These answer the notes' requests for updated capacity tables and curves. They are source data, not architecture; if capacity tables become DST reference data they would be a candidate for an open decision.

## 8. Possible effects on the architecture (not yet applied)

Rows marked **promoted 2026-12-10** (H) became P-28 and P-29 and extended D-07 and D-19; the row from I extended P-19, P-20, P-22, D-03 and D-06. Rows marked **promoted 2026-12-09** (G, or the draft field trip report) became C-18, P-19 to P-27 and D-33, D-35 and D-36. Rows marked **promoted 2026-12-07** were added to [architecture-reference.md](../architecture-reference.md) as proposed approaches (P-14 to P-17, with open decisions D-28 to D-30) and to diagrams 02 and 05 as explanation text. Other rows have not been applied; each needs a decision on whether to promote it. Earlier promotions (P-08 to P-13) are recorded in the reference and `feature-inventory.md`.

| Observation | Where it may touch the architecture |
|---|---|
| Demand order states: requested, active, completed; "scheduled" deferred to year 2 | Water Ticketing integration (diagram 04), daily decision workflow (06); demand retrieval open items D-07, D-08 |
| BIA staff say they can host the web app long-term; hosting discussed on 2026-12-03 | Hosting and ownership (diagrams 11–13); production hosting remains proposed, not approved (C-03, D-01) |
| Event messages / queue and "how often to grab data" | Message queue (D-08), retrieval (P-04, D-07) |
| Pump flows entered manually; unit (cfs vs ac-ft) unsettled; Crow pump data path unsettled | Manual entry (C-08), measurement inputs (diagram 05). **Promoted 2026-12-09** as open decision D-36 and F-69 |
| Secretarial ditches: separate right, counts toward RDA, red flag | New concept; not in the reference. Mass balance (diagram 05), data model |
| Wasteways, tail-end readings, known-and-accepted warning flags | Mass balance inputs (diagram 05), decision workflow (06) |
| BiOp nodes as manual entries with an adjustable schedule and memo reference | New concept distinct from MEF/TIF; reference data and administration (diagram 02) |
| Water year type changes at any time; RDA cut-off date undecided | D-11 (compact applicability), C-10 |
| Result shown some hours after a decision | Decision workflow (06), ISO instructions (09) |
| Turnouts and GIS layer update process | Shared GIS (D-12) |
| Alert 2–3 weeks before a reservoir target elevation | Mass balance outputs (05) |
| Possible test AQUARIUS instance for dev/test, pending Elijah's check with Aquatic Informatics | **Promoted 2026-12-09** as P-19 (zoned test locations and series, no separate instance; provisional); narrows D-06 |
| AQUARIUS user groups scoped to DST backend queries; new pump SCADA data possibly unpublished until integrated | AQUARIUS Publish API integration and service credentials (diagrams 03, 13); SCADA-to-AQUARIUS path undecided |
| Naming aliases resolving AQUARIUS vs Water Ticketing names (and FIIP vs CSKT names, source C) | **Promoted 2026-12-07** as P-15, open decision D-29 |
| Back-calculated flows with manual-entry fallback; manual losses/spill; values reusable from earlier decision records | Manual entry (C-08), mass balance inputs (05); decision snapshots (06) |
| No decision log or change-event record exists today | Decision records and annotations (06, 09); D-09 |
| BiOps and natural-flow mimicry are lower-priority rules | Sequencing of operating rules; no change to the reference |
| MEF not required when natural flow cannot support it; natural-flow definition unconfirmed | **Promoted 2026-12-07** as P-14, open decision D-28. MEF administration (diagram 02) and mass balance rules (05) |
| MEF18 flag when secretarial demand is the likely cause of a miss | **Promoted 2026-12-07** as an extension of P-11 and D-27 |
| Wider extent: Placid Creek, Upper/Lower Jocko, Crow Reservoir and pumps, Pablo; Mission North reservoir and MEF display | **Promoted 2026-12-07** as P-17, open decision D-30 |
| Data-quality and recent-override flags; overrides for AQUARIUS flows, ungaged flows and operational capacities | **Promoted 2026-12-07** as P-16 (uses D-09, D-10) |
| Tabor guide curve and storage-dependent leakage; staff gage entered manually | **Promoted 2026-12-07** as an extension of P-08 (D-26); the gage uses manual entry (C-08) |
| BIA AWS hosting heard from Craig; FIIP office, BIA Portland or Denver as other options | **Noted 2026-12-07 and 2026-12-09** under P-07 only; deployment technology stays open (D-22) and production hosting is not approved (C-03, D-01) |
| Read-only AQUARIUS API account, view groups, provisional data needed because decisions use data available at the time (E) | AQUARIUS Publish API integration and service credentials (diagrams 03, 13). **Updated 2026-12-09:** P-20 (machine-to-machine credential), P-22 (raw and corrected versions only); D-03 narrowed |
| Manual overrides: unclear behavior at next import; weekend processing (E) | Override handling (C-08, diagram 05); may need a stated rule for overrides repeated daily, given synchronization never overwrites active overrides |
| Per-site data age with stale-data flag; entries color-coded by age; queried versus hand-entered values distinguished (E, F) | Extends P-16 (data-quality and recent-override flags); mass balance inputs (05), decision workflow (06) |
| DST overrides of demand recording who and when; expected reach losses defaulted from actual loss trend, overridable; gains and losses both ways (F) | Water Ticketing integration (04), mass balance (05), decision records (07); overrides stay separate from synchronized data |
| Tail-end check and about 3% operational loss; two types of manually entered sites, tied to a canal rather than an exact location (F) | New concept not in the reference; manual entry (C-08), mass balance inputs (05), shared GIS layer (D-12) |
| Green-sheet completed ticket updates the water ticket before reaching the DST; gap between ticket and physical operation (F) | Water Ticketing integration (04), demand retrieval (P-04, D-07, D-08); snapshot timing in decision records (07) |
| 15-day marching order for reservoirs entered and adjusted daily (F) | **Promoted 2026-12-09** as P-25 and F-65 (diagrams 02 and 06) |
| Calibrate for dry, normal and wet years from the 1992-to-present record; overridable canal efficiency (C, draft report) | **Promoted 2026-12-09** as P-26 and F-66; tied to D-14 |
| Teacup diagrams for reservoirs; replace the fill spreadsheet with previous-day storage (A, C, draft report) | **Promoted 2026-12-09** as P-27 and F-68 |
| Mission two-stage fill, McDonald 2.0 ft/day drawdown, Lower Crow 400 cfs and level schedule, Tabor Feeder 40 to 50 cfs/day (B, C, draft report) | **Promoted 2026-12-09** as P-24 and F-67 (values unverified; D-26) |
| Quota tracked at tract level in ordering and delivery accounting (A, B, draft report) | **Promoted 2026-12-09** as open decision D-35 (F-33) |
| Turnout detail excluded; lateral-level DST as a later separate application; no automation (F) | Scope statement; consistent with the DST never controlling infrastructure; no diagram change |
| DST website can be hosted on AWS (F); otherwise hosting unknown (E: FIIP office, BIA Portland or Denver) | Hosting and ownership (11 to 13); still proposed and not approved (C-03, D-01, D-22) |
| Telemetry path: field stations, NOAA and DADDS, AQUARIUS Connect, CSKT on-premises server (E) | AQUARIUS reconstructed functional view (03); Elijah's flow diagram is pending |
| Whole-system view with one area highlighted and the rest faded; workflow ordered reservoirs first (E) | Tabular, GIS and schematic views share operational state (02, 06) |
| Appendix B bankfull (flushing-flow) schedules per reach, scaled by forecast volume and timed from the peak date (K) | **Promoted 2026-12-11** as C-19 and P-30; D-26 extended (BiOp reference data, diagrams 02, 05; F-25, diagram 14) |
| Green sheet: orders typed 1-ON, 2-CHANGE FLOW, 3-OFF, with flow as the total to the tract; addressed by tract, lateral or canal and turnout (H) | **Promoted 2026-12-10** as P-29; D-07 extended; keys tie to D-12 and D-35 (Water Ticketing integration, diagram 04) |
| Handwritten ISO sheet: per-structure actions with a flow target or gate percent and a timing or order; opens with reservoir elevations (H) | **Promoted 2026-12-10** as P-28; D-19 extended (ISO instructions, diagram 09; decision record, 06 and 07) |
| Network exposure of the DST; ISO phone entry of measurements recommended for a later phase (G) | **Promoted 2026-12-09** as open decision D-34 and feature F-64 (feature inventory, diagram 14) |
| Writing DST-entered data back to AQUARIUS; calculations run in AQUARIUS; ownership concern (G) | **Promoted 2026-12-09** as open decision D-33 (conflicts with a read-only assumption; C-08, C-15, C-17) |
| Machine-to-machine token for the DST; DST user sign-in through BIA like Water Ticketing, not CSKT's Microsoft login (G) | **Promoted 2026-12-09** as P-20 and P-21; D-02 narrowed, C-07 unchanged |
| Time series have raw and corrected versions only; not an immutable audit record (G); no objection to snapshot copies or to GEI access (tacit) | **Promoted 2026-12-09** as P-22 (tacit non-objection noted) and P-20; D-03 and D-18 |
| Publish, Provisioning and Acquisition OpenAPI documents at CSKT (G) | **Promoted 2026-12-09** as C-18 (documented fact); P-06 extended |
| Prototype needed a proxy to call the Web Portal; the Publish API allows cross-origin requests; browser app should not call AQUARIUS (G) | **Recorded 2026-12-09** as P-23 (backend-only AQUARIUS access) |
| Machine-to-machine access to CSKT's AQUARIUS is by user ID and password; approved data becomes immutable; Provisioning, Acquisition and Publish APIs, CSV configuration tool and R/Python wrappers; thresholds via the Alert portal API (I) | **Promoted 2026-12-10** (I): P-20 now assumes a service user account (user ID and password), P-22 notes approval immutability as unconfirmed, P-19 notes folder placement and the contractor-licensing question, D-03 and D-06 extended. AQUARIUS Publish API integration and service credentials (03, 13) |

## 9. Open questions and conflicts in the notes

- BiOp reach counts: **A** records five reaches, **B** records three. Appendix B (**K**) lists five regulated points (Middle Fork, North Fork, Jocko below K, Mission, Post), which fits A's count; the list in A names "Jocko" and "Jocko below the K" separately and omits Post.
- Flathead pump SCADA: **A** says none; **B**'s converted text is ambiguous.
- Phases: three, then four (with "conveyance") are recorded; confirm the canonical list.
- Whether Tabor feeder rate-of-change limit is in cfs per day; units unreadable in B.
- Attributions of several Wednesday statements (field-trip stops) cannot be matched to speakers.
- Several B passages could not be converted reliably (for example, target levels expressed as percentages of water from Placid and Jocko, and "stay 18k in reservoir"); they are omitted until checked against the PDF.
- 70 images are indexed in [images-index.md](images-index.md). Adam's 39 field photos have no GPS. Bryan's 31 field photos (2026-12-02) have GPS and capture times, but they are not yet matched to the places named in these notes. The one image attachment in A (2026-12-03 20:26Z) was not separately identified.
- Ashley Creek volume: **A, B** record about 8,000 ac-ft, **C** about 5,000 AF. Peaks of about 300 cfs agree.
- Whether MEFs must always be met: **A, B** say at all times; **C** heard an exception when natural flow cannot support them. Confirm, and confirm how natural flow is calculated.
- Which spillway FIIP avoids: **A, B** place an earthen spillway at Tabor; **C** adds that Mission Reservoir's spillway is damaged and is likely the one FIIP avoids using. Both may be true; confirm.
- "Martin": **C** does not recall who he was; the handwritten PDF may name a surname.
- AQUARIUS test instance: **D** says one is "likely" possible; **E** says one "does or can exist". **G** (2026-12-09, Aquatic Informatics) says none is needed: zoned test locations and series in CSKT's tenant instead (P-19, provisional).
- AQUARIUS machine-to-machine access: **G** says a token; **I** says user ID and password. The OpenAPI files support **I** (session sign-in, no OAuth flow). Confirm the mechanism (AQ-17).
- AQUARIUS immutability: **G** says a time series is not immutable for audit (raw and corrected versions only); **I** adds that data becomes immutable through approval. Confirm how approval locks data and whether the corrected version of an approved range can still change.
- AQUARIUS contractor licensing and test setup: **G** records no licensing concern and no need for a test instance; **I** lists "a test environment versus a production folder with contractor licensing" as an open question.
- Acquisition API version: **I** says the APIs other than Publish are on version 1; the OpenAPI files show Acquisition v2 (C-18).
- **I** is a second-hand report; its odd sentence about GEI's usage and "the performance of DST" is read as AQUARIUS performance. **I** does not name the second type of manual data or the modules CSKT uses.
- **D** and **E** both describe a 2026-12-02 data-call meeting with CSKT; whether they are the same meeting is not stated. D's QA/QC summary and E's (hydrographer, second reviewer, final approver) are consistent; E adds the 8% drift rule.
- Water order phases: **F** says FIIP uses three (request, active, completed) with "scheduled" deferred to year two; earlier notes recorded three, then four with "conveyance". Confirm the canonical list.
- Hosting: **F** says the DST can be hosted on AWS; **E** says where it will be hosted is not known. Both are consistent with production hosting being unapproved.
- **E** and **F** are second-hand summaries by one writer; **F** lists attendees as "others to confirm" and neither records a meeting time. Spellings are not verified.
- Handwritten ISO notes (H): the number in parentheses after each reservoir elevation is unidentified (possibly outflow in cfs); "Gan", "Jac" and "Blk" are not identified; the year of the 6/29 and 7/1 dates is not written; the slash marks beside some instructions are unexplained. Ask Bryan or the water masters.
- Page 1 of the 2026-12-10 PDF repeats the field-trip attendee roster (IMG_7731), so it is not a separate meeting's attendance sheet; the "199" written above the first name is unexplained.
