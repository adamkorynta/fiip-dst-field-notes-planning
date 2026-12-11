Meeting Report – FIIP Decision Support Tool (DST): Aquatic Informatics Call

| Meeting Date: | December 9, 2026 |
|---|---|
| Meeting Time: | 11:00 AM to 12:00 PM |
| Project: | FIIP Decision Support Tool (DST), Phase 1 |
| Attendees: | Brian Hogenson (organizer), Cody Goklish, and Elijah Cahoon (CSKT); Tom Jurenka (Aquatic Informatics); Bryan Thoreson, Peter Morris, and Adam Korynta (GEI) |

Purpose:
To review with Aquatic Informatics how DST can integrate with CSKT’s AQUARIUS system: API options, access and authentication, test versus production environments, and keeping DST data separate from CSKT data.
Discussion:
Introductions
Tom Jurenka is a Systems Engineer with Aquatic Informatics. He has been with Aquatic Informatics for 8 years as a product specialist. As a solutions engineer, he is available to meet in the future to work on prototypes and similar work.
Topics raised at the start were events, the different levels of API access, and which AQUARIUS modules are used at CSKT.
DST overview
DST will support FIIP operations staff. Decisions are made at the main canal using information from CSKT. DST will pull data from CSKT and display it. The demand system will also play into DST, as will forecast information.
Sites that are not in the CSKT system will have manual data entry. Telemetry for these sites might later be brought into CSKT. The architecture and systems environment were discussed: DST will have its own separate database and system, and FIIP owns its data.
Manual data entry
Manual data entry goes into DST (FIIP) and is kept apart from CSKT; FIIP owns the data. ISOs and ditch riders will do the manual data entry. There are two types of data. One is intermittent readings, which are irregular; the second type is not recorded in the notes.
AQUARIUS integration approaches
Tom described the generic integration approaches: the Publish API, which has a rich set of requests; the Acquisition API; and the Provisioning API, which does creation. The Provisioning API was shown in its Swagger page, which lists resources including approval levels, audit trail, computation periods and types, dropdown lists, extended attributes, field data plugins, grades, interpolation types, location folders, locations, location types, monitoring methods, OpenID Connect, parameters, and qualifier groups.
Wrapping tools are available, including a configuration tool (a Windows executable) that uses the APIs, with CSV as the exchange format. R and Python wrapper libraries are also available, for example timeseries_client.py.
Tom asked what integrations GEI plans, and how version changes are handled was discussed. The APIs are backward compatible. The Publish API is on version 2; the others are on version 1. Generating client code from the OpenAPI definitions is standard practice. Aquatic Informatics releases quarterly.
Change detection
There is no event system tied into AQUARIUS. Changes are detected by polling for time-series changes.
Authentication and access
AQUARIUS supports JWT, OpenID, and Azure authentication, with API access to time series. Machine-to-machine access to CSKT’s AQUARIUS needs to be through a user ID and password. Rating curves have read API access. Thresholds are available through the Alert portal API. Elijah and Tom can provide a listing of the common APIs.
Test and production environments
A test environment and contractor licensing were discussed. Tom might recommend using the production environment instead. Locations can be placed in a folder, with user IDs that only have access to that folder; this isolates test data from production data. A location can be in only one folder at a time.
GEI’s usage should not impact the performance of DST, and there is no need for a separate test system. For GEI’s integration, GEI data would be kept apart from production data by this bucketing.
Revisions and approvals
AQUARIUS keeps the raw and the latest revisions of a time series: a baseline and a top of stack. Data can be inserted with override. Data becomes immutable through approval.
Follow-up:
Elijah and Tom to provide a listing of the common AQUARIUS APIs.
Tom is available for future prototype work. He is on leave from December 15 to January 3.
Brian left the meeting early and asked the group to schedule a possible Monday meeting around everyone’s schedules, and to let Brian, Elijah, and Cody know the time.
Open questions: a test environment versus a production folder with contractor licensing; the machine-to-machine account for DST; which AQUARIUS modules CSKT uses; and the second type of manually entered data.
