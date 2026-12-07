# FIIP DST field-trip notes — processed

Combined, de-duplicated and organized by theme from two sets of raw notes taken during the FIIP field trip, 2026-12-01 to 2026-12-03 (Montana). These are **what we heard and saw**, not confirmed requirements: nothing here changes the architecture until it is promoted into [architecture-reference.md](../architecture-reference.md).

## How to read this document

| Tag | Source (raw, unedited) |
|---|---|
| **A** | Adam Korynta, Teams notes-to-self: [adam-teams-notes-2026-12-01_to_03.md](raw/adam-teams-notes-2026-12-01_to_03.md) |
| **B** | Bryan Thoreson, reMarkable handwriting: [converted text](raw/bryan-thoreson-remarkable-CSKT-converted-text.md) and [handwritten PDF](raw/bryan-thoreson-remarkable-CSKT-handwritten.pdf) |
| **C** | Adam Korynta, outcomes of the Wednesday meeting on the 2026-11-16 data-call questions, relayed in chat (no raw file) |

- Items tagged **A, B** were captured independently by both note-takers. Items with one tag come from one source only.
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
| Wed 2026-12-02 | Field trip, starting at Tabor dam (A). Discussion of target reservoir levels, the DC pool decision point, Post Creek, Crow Creek pumps and secretarial ditches (B). Data-management session on the AQUARIUS web portal, QA/QC and site setup (B). Notes on measurements work by ITRC at Cal Poly (A). Meeting reviewing the 2026-11-16 data-call questions (C; see [6.5](#65-data-call-question-review-wednesday-2026-12-02)). |
| Thu 2026-12-03 | Walk-through of recorded operations meetings: a flood-event day and a normal day (A, B). Separate session with BIA staff on demand and Water Ticketing (A, B). Hosting discussion; IT time scheduled after lunch (A). Reservoir-capacity and BiOp details (A, B). |

Day assignments are reconstructed from note timestamps and date headings, not from an agenda.

## 2. People and organizations

Roster read from Bryan's photo of the handwritten attendee list ([IMG_7731.jpg](images/IMG_7731.jpg); emails omitted here). Names, organizations and titles are as handwritten.

| Name | Organization | Role as written |
|---|---|---|
| Bryan Thoreson | GEI | Project manager for the DST project; Senior Agricultural Engineer (from his email signature) |
| Adam Korynta | GEI | Software developer tech lead for the DST project |
| Ginger Gillin | GEI | Project consultant; Env. Sci. (as handwritten on the roster) |
| Caleb | GEI | Assistant project manager and engineering lead (surname not recorded; named in B as part of the GEI team) |
| Brian Hogenson | CSKT | Member of the CITT (Compact Implementation Technical Team); contract manager. Contact for data and reservoir-capacity records (A, B) |
| Casey Ryan | CSKT | |
| Seth (surname read as "Makeplace") | CSKT | Contact for modernization efforts (A). Holds a lot of institutional knowledge |
| Matt Shaughnessy | CSKT | GIS Analyst |
| Liz Dempsey | CSKT | I&E Program Manager |
| Shane Hendrickson | CSKT | Water Management and Planning. Showed strong interest in the DST; holds a lot of institutional knowledge |
| Elijah Cahoon, Cody Goklish | CSKT | Technical contacts at CSKT for AQUARIUS; expected to be instrumental in the AQUARIUS API integration. Data management (B); questions to be forwarded to Elijah (A) |
| Sam Gabrielson | MSU Extension | New to the team; worth keeping involved but not a lead. Launching an efficiency effort through MSU Extension (A) |
| Pat Lauridson | DNRC | CSKT Compact Coordinator |
| Maya Rao Singer | DNRC | Hydrologist; member of the CITT. Heavily interested in the DST, has many follow-up ideas and a clear view of high- versus low-priority items. Wants to be involved in testing (B) |
| Nick Belcourt | FIIP-BIA | Acting Project Manager; member of the CITT. Primary user of the tool: works with the water masters to give decisions to the ISOs |
| Gordon Wind | FIIP-BIA | Contract Engineer (B: needs water delivered on a schedule) |
| Jon Monasmith | FIIP-BIA | Senior Hydrologist. Appears to be actively trying to take workload off Nick (Adam's observation) |
| Koshon LaCounte, Brian Healy | FIIP | Water masters |
| Martin | Not stated | Not a water master. The notes say he would receive new orders and update the DST (A); role to be confirmed. Appears to be actively trying to take workload off Nick (Adam's observation) |
| Dan Lozar | BIA | Member of the CITT. Lead for BIA initiatives; first-level contact, along with Craig Eller and Riley Berry |
| Craig Eller, Riley Berry | BIA | Technical integration contacts for the Water Ticketing system and likely the GIS database. Demand and Water Ticketing session; Craig Eller can host the web app on BIA infrastructure (A, B) |

## 3. Operating context

### 3.1 Daily and seasonal rhythm

- Nick's team meets three times a week in the irrigation season (more in high water) around the AQUARIUS screen. The meeting opens with reservoir elevations, then decides where to move water (south to north) and what instream flows need. Day-to-day management is continuous: "knobs constantly turning" at McDonald, Mission and Tabor. **(A)**
- Planning is daily. In the morning the team plans the week; the DST could pre-populate decisions from the day before. **(A)**
- Water orders from irrigators begin to arrive in late April to June depending on the spring; main laterals (Mission B, C, 6C, Jocko) start up from demand. FIIP avoids delivering water for a single user because of the conveyance needed. **(A, B)**
- The operators follow the water from the top down, starting at upper Jocko, and check in and re-adjust halfway through the day. **(A)**
- Decisions are not normally changed on Fridays or over the weekend; only major shifts. **(A, B)**
- Nick asked how the DST plays into the weekend (open question). **(A)**
- Travel times differ with conditions. Examples noted: about 14 hours from the North Fork diversion to the Pablo drop at higher flows; about 6 hours from A canal to Post and Pablo, so changes at A canal are made early in the day. After a decision, someone is sent out (perhaps 6 hours later) and the effect downstream may take two days. **(A, B)**
- FIIP requires about 48 hours notice for a turn-on. **(A, B)**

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
- MEFs must be met at all times regardless of year type. TIFs apply only once RDAs are met. Article 4 of the Compact is the rule set. **(A, B)**
- Instream flows are not meant to draw on storage. The senior water right must be met at all times. **(A, B)**
- If MEFs are not met at a location not controlled by FIIP, FIIP would make a call. **(A)**
- **BiOp flows** apply on **three reaches in B** and **five reaches in A**; the two accounts differ and need checking. Listed sites: Middle Fork, North Fork, Jocko, Jocko below the K, Mission. **(A, B)**
  - BiOp is not the same consideration as an MEF. It is considered mainly toward the tail end of the season, and is set aside when the team is not in control of the water (flood). **(A)**
  - The BiOp flow schedule can change significantly, so it must be highly adjustable. FIIP would supply a list of BiOp nodes (likely manual entry) and prescribed flows come from a memo, then adjust to a hand-written schedule. Martin would receive new orders and update the DST. **(A, B)**
  - The DST could pull up the BiOp memo that must be enforced. **(A)**
  - Post Creek is no longer critical habitat; there is an aspiration to restore trout there. **(A)**
  - BiOp flushing flows at McDonald exceed what the outlet works can pass (350 cfs cited); meeting them can require a full McDonald reservoir and substantial storage. **(A, B)**
  - A site on Jocko labelled S14 (read as "514" in B) has a BiOp flow and does not need to be in the DST. **(A, B)**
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
- The system cannot handle emptying both Tabor and Mission at the same time; Lower Crow fills too slowly. Start with Placid and work as the water flows. **(B)**
- Stagger fills by timing: South Mission runoff comes 3–4 weeks earlier, so focus on Tabor earlier in the year and Mission later. **(A)**
- Tabor: constant inflow makes it hard not to overflow the Tabor feeder; start taking water out of the feeder if it will go big. There are no spillway restrictions at Tabor, and the spillway reaches the DC pool over a concrete channel. Tabor feeder changes are limited to roughly 40–50 per day *(unit unclear, B)*. Never run water past the spillway; shut down feeder in stages. **(A, B)**
- Leakage: Lower Jocko leaks through the dam when full (about 50 cfs) and is always slowly depleting; the Middle Fork gage measures this leakage. Leakage from Tabor to Falls Creek also noted. **(A, B)**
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
- **Ashley Creek:** untracked contributor (a weir, no good gage; up to 300 cfs sometimes; has overtopped the canal). A gage is being added; a signal at Ashley and flume measurement would help. As flow drops at the flume, the operator needs to know because it affects the South Crow and Pablo feeders. Ashley adds about 8,000 ac-ft and can be added later. Currently manual entry. **(A, B)**
- **Other unmetered or manual locations:** Ninepipes outlet, Kicking Horse outlet, Tabor outlet (all manual entry; telemetry requested), Dry Creek, Marsh flumes across the Kicking Horse feeder, two secretarial ditches at McDonald (about 10–12 cfs combined). **(A, B)**
- **Mission South** contains the information needed for its decisions, including Pablo Reservoir; Pablo feeder decisions affect Mission North, South and Jocko. **(A, B)**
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

On Wednesday the team met to go through the questions in the *DRAFT FIIP DST: Data Call Action Items, Data Requests, and Questions* document (2026-11-16, follow-up to the 2026-11-12 AQUARIUS call). Outcomes as relayed by Adam **(C)**; the date is inferred as the Wednesday of the trip and not stated in the source. More outcomes may be added as they are relayed.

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

## 7. Reference documents received

Sent to Bryan on 2026-12-01 by Maya Rao Singer (DNRC Compact Implementation Program), with Brian Hogenson (CSKT) copied, and forwarded to the project team on 2026-12-06:

- [2021-08 CITT Reservoir Capacity Results](reference/2021-08_CITT-Reservoir-Capacity-Results.pdf) (71 pages): updated capacity tables and curves for fourteen FIIP reservoirs from the 2018–2020 bathymetry and survey work, prepared by the CSKT-Montana Compact Implementation Technical Team.
- [2023-11 Mission Reservoir Capacity Table and Curve Update](reference/2023-11_Mission-Reservoir-Capacity-Table-and-Curve-Update.pdf) (8 pages): amends the Mission Reservoir interim minimum pool level to **3,377.0 ft** (763 ac-ft), correcting an earlier 3,370.0 ft value. Staff should use the October 2023 table. The memo itself states the figure inconsistently in places (it also prints "3,770.0" and "3,777.0"); use the PDF.

These answer the notes' requests for updated capacity tables and curves. They are source data, not architecture; if capacity tables become DST reference data they would be a candidate for an open decision.

## 8. Possible effects on the architecture (not yet applied)

None of this has been added to [architecture-reference.md](../architecture-reference.md) or the diagrams. Each item needs a decision on whether to promote it.

| Observation | Where it may touch the architecture |
|---|---|
| Demand order states: requested, active, completed; "scheduled" deferred to year 2 | Water Ticketing integration (diagram 04), daily decision workflow (06); demand retrieval open items D-07, D-08 |
| BIA staff say they can host the web app long-term; hosting discussed on 2026-12-03 | Hosting and ownership (diagrams 11–13); production hosting remains proposed, not approved (C-03, D-01) |
| Event messages / queue and "how often to grab data" | Message queue (D-08), retrieval (P-04, D-07) |
| Pump flows entered manually; unit (cfs vs ac-ft) unsettled; Crow pump data path unsettled | Manual entry (C-08), measurement inputs (diagram 05) |
| Secretarial ditches: separate right, counts toward RDA, red flag | New concept; not in the reference. Mass balance (diagram 05), data model |
| Wasteways, tail-end readings, known-and-accepted warning flags | Mass balance inputs (diagram 05), decision workflow (06) |
| BiOp nodes as manual entries with an adjustable schedule and memo reference | New concept distinct from MEF/TIF; reference data and administration (diagram 02) |
| Water year type changes at any time; RDA cut-off date undecided | D-11 (compact applicability), C-10 |
| Result shown some hours after a decision | Decision workflow (06), ISO instructions (09) |
| Turnouts and GIS layer update process | Shared GIS (D-12) |
| Alert 2–3 weeks before a reservoir target elevation | Mass balance outputs (05) |
| Possible test AQUARIUS instance for dev/test, pending Elijah's check with Aquatic Informatics | GEI test environment and AQUARIUS Publish API integration (diagrams 11–13); not confirmed, so nothing to promote yet |
| AQUARIUS user groups scoped to DST backend queries; new pump SCADA data possibly unpublished until integrated | AQUARIUS Publish API integration and service credentials (diagrams 03, 13); SCADA-to-AQUARIUS path undecided |
| Naming aliases resolving AQUARIUS vs Water Ticketing names | New concept; not in the reference. Reference data and administration (diagram 02), demand retrieval (04) |
| Back-calculated flows with manual-entry fallback; manual losses/spill; values reusable from earlier decision records | Manual entry (C-08), mass balance inputs (05); decision snapshots (06) |
| No decision log or change-event record exists today | Decision records and annotations (06, 09); D-09 |
| BiOps and natural-flow mimicry are lower-priority rules | Sequencing of operating rules; no change to the reference |

## 9. Open questions and conflicts in the notes

- BiOp reach counts: **A** records five reaches, **B** records three.
- Flathead pump SCADA: **A** says none; **B**'s converted text is ambiguous.
- Phases: three, then four (with "conveyance") are recorded; confirm the canonical list.
- Whether Tabor feeder rate-of-change limit is in cfs per day; units unreadable in B.
- Attributions of several Wednesday statements (field-trip stops) cannot be matched to speakers.
- Several B passages could not be converted reliably (for example, target levels expressed as percentages of water from Placid and Jocko, and "stay 18k in reservoir"); they are omitted until checked against the PDF.
- 39 field photos are indexed in [images-index.md](images-index.md); they have no GPS, so they are not tied to the places named in these notes. The one image attachment in A (2026-12-03 20:26Z) was not separately identified.
