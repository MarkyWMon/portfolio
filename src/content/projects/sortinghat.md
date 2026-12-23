---
title: "SortingHat: modelling sixth form places"
summary: "A web app I built with an AI coding tool for modelling sixth form course allocations across about 3,300 applicants and 51 courses, with no student personal data stored."
role: "Designer and builder"
status: "In development, with initial user feedback"
tech: "Next.js, TypeScript, Firestore, Firebase App Hosting, Entra ID, Google Antigravity"
category: "work"
tags: ["ai", "data"]
year: "2026"
order: 4
cover: "/covers/sortinghat.jpg"
---

<div class="kpis">
<div><b>3,300</b><span>Year 11 applicants modelled each year</span></div>
<div><b>51</b><span>courses across five timetable blocks</span></div>
<div><b>0</b><span>student personal data stored</span></div>
<div><b>12/12</b><span>external code review findings fixed</span></div>
</div>

## The problem

Each year the college allocates places to about 3,300 Year 11 applicants across 51 courses and five timetable blocks, with limits on specialist rooms and different conversion rates from each feeder school. This was done in spreadsheets, which made it slow to test "what if" scenarios, hard to check fairness for applicants from schools outside the catchment, and open to timetable clashes and to personal data being copied around.

## What I built

SortingHat is a web app for modelling, running, governing and exporting admissions offers and the staffing they need, end to end, with no student personal data stored in it. I built it with Google Antigravity, an AI coding tool.

- **Allocation engine:** places priority applicants first (special consideration, students restarting, and the Brighton and Hove catchment), then allocates applicants from other areas with a seeded lottery that gives the same result whatever order applicants are loaded in. It runs fairness rounds for each school, meets partner-school targets, weights seats by expected conversion, and checks every programme against the timetable blocks, including pairing double qualifications across any two blocks.
- **Staffing planner:** shows the effect of adding one to ten extra classes on students' complete programmes. It takes account of rooms (flexible classrooms, capped specialist rooms, and fixed science labs and music studios) to find the staffing plan that gives the most students their full programme.
- **Planning and analysis:** scenarios that can be copied and compared, snapshots with automatic backups that never overwrite, locking of a final plan, maps of feeder schools, nine years of conversion data, and exports for the admissions mailing list, heads of department, school fairness reporting and Power BI.
- **Branding studio:** the college's visual identity built in, with an in-app studio for colours, logos and Google Fonts, previewed live.

## A decision that mattered: no personal data

- **No personal data:** when data is imported, student references are replaced with stable anonymous keys and postcodes are cut to the district, so the app never holds names or full addresses.
- **Hardening:** strict checks on sign-in tokens, security headers including a content security policy, and no known vulnerabilities in its dependencies at release.
- **Safe publishing:** an allocation run is published in one step, so staff never see a half-written result.

## What changed after testing

I had an external developer review the code. All 12 findings, 5 high priority and 7 on quality and function, were fixed and documented in release 1.7.0. The fixes included separating a student's priority entitlement from whether their programme fits the timetable, guaranteeing the lottery's result does not depend on applicant order, and stopping two people overwriting each other's changes.

### Testing and documentation

- 34 automated unit and API acceptance tests, and 8 end-to-end tests that drive the app in a browser.
- Printable user guides in PDF and Word, process diagrams and a full changelog.
## Results and limitations

SortingHat is still in development. Colleagues have started using it and giving initial feedback, which is shaping the next releases. It has not yet run a full admissions round, so there are no results to compare with the spreadsheet method yet.

## Technical detail

- **Stack:** Next.js 16 and TypeScript, with SQLite for local use and Google Cloud Firestore in production, deployed continuously from GitHub to Firebase App Hosting.
- **Sign-in and access:** staff sign in with their Microsoft college accounts (Entra ID single sign-on), with four levels of access. Production fails closed: if sign-in cannot be verified, nothing is shown.

