Meeting Report – FIIP Decision Support Tool (DST): IT Data Call

| Meeting Date: | December 2, 2026 |
|---|---|
| Meeting Time: | Not recorded |
| Project: | FIIP Decision Support Tool (DST), Phase 1 |
| Attendees: | Elijah Cahoon, Cody Goklish, and Brian Hogenson (CSKT); Peter Morris (GEI) |

Purpose:
Follow-up to the November 12 data call, with Elijah Cahoon, to review GEI's open questions on AQUARIUS data access, telemetry, data quality, and how DST will use CSKT data.
Discussion:
Introductions
Elijah Cahoon is CSKT's data management specialist for AQUARIUS and hydrology. The annual water measurement report to the CITT, which Cody first prepared, has been handed over to Elijah.
Hosting
It is not yet known where DST will be hosted. FIIP has an office that could host it, or BIA could host it; BIA's regional office is in Portland, and Denver was also mentioned. FIIP also has a water-ticketing system in development, which was discussed on the December 3 call.
Data access and test environment
CSKT uses AQUARIUS Connect for field data, AQUARIUS Time Series for time series, field measurements, and ratings, and the AQUARIUS web portal for display. Provisional data has approval levels and is not all public; CSKT can choose to make it public.
DST will pull the input data it needs through a read-only API account. View groups will be set up to give different groups different levels of data access. An AQUARIUS test instance does or can exist.
CSKT will be the initial point of contact with Aquatic Informatics. After that, GEI will be able to contact Aquatic Informatics directly.
Telemetry and processing
Data travels from the field stations through NOAA and DADDS to AQUARIUS Connect, which decodes it onto the CSKT on-premises server. Elijah has a flow diagram of this path. AQUARIUS Time Series does the computations. Ratings are also held on the transmission devices. Whether input data can be re-run will be checked.
DST will need access to provisional data, because operating decisions are made on the data available at the time. The USGS data import was also discussed.
AQUARIUS alerts are well established and notify the hydrographer assigned to each stream. DST could make use of these alerts; how they would work with DST is still to be worked out. DST could replace FIIP's current use of dashboards and become the daily driver.
Data quality and approval
CSKT uses a three-step process. The hydrographer responsible for a stream applies corrections in the field and uploads the measurement. If drift is greater than 8%, the hydrographer applies a shift, revises the time series record to use it, and fills gaps. Once the record meets the standard, a second person reviews it, it returns to the hydrographer for corrections, and then it goes to a final approver. USGS uses two steps: the hydrographer works the record, and it then goes to final approval.
Data starts with a grade of "undefined," and the hydrographer assigns USGS-style grades such as "fair." A status bar shows approval by timestamp. Gage height is converted to discharge, and daily average, maximum, and minimum values are computed.
Gaps are filled by linear or logarithmic interpolation, or estimated from adjacent gage records. Past the end of the period of record, the last known good value is repeated. Flashy values are smoothed with a period average. Where sensors are removed over the winter, year-round records are used as proxies.
Canal data, demand, and data age
Instantaneous data works for canals. Demand is treated as constant over a 24-hour period and revised as orders are received; the last value carries forward until a new one arrives.
For each site, DST should show the time of the latest AQUARIUS value and flag sites whose data is older than a set limit. This will encourage ditch tenders to enter data manually. The key is to record each change when it is made: a change sets a value that holds until the next change, and regular-interval data can be derived from it.
Manual overrides happen daily. It is not yet clear what happens to an override when the next import arrives; today it may have to be repeated each day. Weekend (Saturday and Sunday) processing also needs to be addressed. Forecasting will help with decision making.
Locations and system view
AQUARIUS can group locations; five are in Mission South. Some decision points fall outside these groupings.
When DST is fully assembled, users want to see the whole system rather than separate sub-areas. DST could highlight the objects involved in one area and fade the others while still showing the whole system. The daily workflow may follow site type: reservoirs first, then canal demands. Reservoirs and instream flow (MEF) violations were raised, including whether DST will help manage MEF violations.
Follow-up:
- Elijah to share the telemetry flow diagram.
- Check whether input data can be re-run in AQUARIUS.
- Set up read-only API access and a test instance for GEI.
- Open questions: how AQUARIUS alerts will work with DST; what happens to manual overrides at the next import; weekend processing; which decision points fall outside the AQUARIUS location groups; whether DST will help manage MEF violations; and where DST will be hosted.
- The demand and water-ticketing discussion with BIA followed on December 3.
