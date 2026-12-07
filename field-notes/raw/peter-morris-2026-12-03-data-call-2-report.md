Meeting Report – FIIP Decision Support Tool (DST): Data Call 2

| Meeting Date: | December 3, 2026 |
|---|---|
| Meeting Time: | Not recorded |
| Project: | FIIP Decision Support Tool (DST), Phase 1 |
| Attendees: | Craig Eller and Riley Berry (BIA); Peter Morris (GEI); others to confirm |

Purpose:
To understand the irrigation demand and water-ticketing system that BIA is developing for FIIP, and how its data will come into DST.
Discussion:
Hosting
The DST website can be hosted on Amazon AWS.
Demand data and access
Topics included how to retrieve demand data, and short-term versus long-term demand. The ticketing system is a GIS deployment, with collaboration between like systems to bring demand over at the canal or heading level as a tabular import. Access will be through a REST service with a headless (service) account, with one record for each canal.
Demands are ticket based. Each ticket is tied to a delivery point and ditch and rolled up to the canal. Python can supply requested and active demand at the canal level, and a trigger in the data set can signal a change in demand. DST would access the data every day and as changes are made. Test demand data can be provided to GEI; Python scripting will be used to produce it, and the format is still to be worked out.
The daily morning workflow is to pull the system up, review conditions, and make the decisions for the day.
How water orders work
An "active" ticket is one where water is being delivered. A "requested" ticket is one where delivery has not started. A request must be filled within 48 hours and can have a start time; hourly timing is sufficient. A 15-minute schedule was also mentioned.
Some ISOs will have an iPad and receive calls for water directly. A landowner can also call the main office, which records the request and dispatches it to the ISO. The ISO either enters the request or delivers right away, so the ticket becomes a request or goes active. If water is not available, it stays a request. When the delivery is made, the ISO fills out a green sheet with the details; the green sheet is the completed ticket, and the water ticket is updated from it before flowing into DST. Craig and Riley are designing the new electronic system to capture this.
Time is a hard variable. A Colorado example uses four phases (request, scheduled, active, completed). FIIP uses three, without "scheduled." The four-step process, and what DST needs in order to support scheduling later, will be looked at in year two.
The application views shown during the call include ticket counts and flows by status, a tract list with operators and requested flows, a map, a dashboard (demand, compliance, transfers and losses, infrastructure, flow, storage, and weather), and demand by canal.
Operating decisions on demand
Operating decisions on demand orders have been left to the ISO. With water ticketing, the ISOs determine the water need, and an ISO can shut one delivery down to start another. The need is to know potential demand, then negotiate requests to determine what can be met, followed by a demand true-up. DST should show how many orders there are at the current time and how much water is available. How to handle active requests for tomorrow that are on deck is still open.
Getting all demand tickets into the system will be a challenge, and unknown demand has to be accepted. Once the green sheet is entered, active demand is known. Without an iPad, an ISO cannot report operations, so there is a gap between an active ticket being created and the physical operation of the system. An override is needed when record keeping has not caught up. Timing is a concern: a snapshot will have trouble capturing the changing state of demand.
Overrides, losses, and water balance
Demand is pulled from the ticketing system, and DST should be able to override it, recording who made the override and when. Losses are shown explicitly: DST shows expected losses for each reach, defaulted from the trend of actual losses calculated from real data, and these can be overridden. DST should support demand adjustments in both directions (gains and losses), project forward from actuals, and compare demands, gains, and losses with the water balance between gages.
Reservoir operations and daily decisions
Reservoir operations do not need ticketing; they will be recorded in DST. All decisions made at the Wednesday morning meeting should be recorded in DST. Each morning, operators reconcile the decisions made the day before and then make the day's decisions, starting with the reservoirs. DST should replicate the spreadsheet that was observed. Reservoir levels are carried into DST. A 15-day marching order will be entered into DST and can be adjusted each day.
Manual data and tail-end sites
DST needs to make available records that are not held in any system, such as DC2. Morning measurements at critical sites are made first thing and entered into DST before or during the morning meeting, and changes are logged in DST. DST timestamps these entries and color-codes them by age. DST should distinguish values it queries from values entered by hand (for example, DC2 and 6C).
What happens at the tail end of canals is critical: operations change based on it. Where it is not measured, the ISO would need to enter it manually each day, which is labor-intensive. About 3% could be modeled as an operational loss. The tail end is checked before demand goes active, either by manual measurement or by telemetry, which will help refine the operational loss. Critical laterals should have the same option. These manually entered tail-end sites are entered when an operator is present to measure, not with every change, and they will vary widely with irrigation operations and needs.
The ditch rider tends to check the tail end first. If there is no water at the tail end: are there enough orders, where is the water going, did the canal fail? Don't turn the flow up until you know what is happening; check the tail end and work your way up.
DST will have two types of manually entered sites. DST does not need a site's exact location; associating it with the canal is enough. An exact location is useful for GIS and can be supported as a map layer. Whether operations need to be recorded explicitly, or whether observing them in the data is enough, is still open.
Scope and future work
Demand data at the canal heading will be brought into DST, and the ISO should be able to use it to decide operations. Ditch riders should be trained to use the data. The simpler the interface, the more it will be used.
Turnout detail stays out of DST. For example, the 8 people on canal F who ordered water will have individual turnout values and a canal total in the ticketing system, but DST will not have the individual values. A lateral-level DST could be added later to help ISOs with lateral operations, as a separate application that depends on DST, 2 to 3 years after DST is in operation. Automation is not going to be built at this time.
A question for DST's use case is how it will help new staff with varying knowledge as operations and conditions change. There is a concern about meeting buyout time constraints, and DST should help with this. DST needs to support dynamic operations based on conditions.
Follow-up:
- BIA to provide test demand data and its format.
- Craig and Riley are returning to the Program Review. They asked to be kept in the loop and contacted for any needs: Riley.Berry@bia.gov and Craig.Eller@bia.gov.
- Open questions: handling on-deck requests for tomorrow; covering the gap between tickets and field operations where ISOs have no iPad; whether operations must be recorded explicitly; which canals and laterals need tail-end sites; scheduled demands in year two; and DST hosting.
