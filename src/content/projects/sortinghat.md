---
title: "SortingHat: AI-Built Admissions and Course Allocation App"
summary: "A web app for modelling and allocating sixth form places across about 3,300 applicants and 51 courses, with no student personal data stored."
category: "work"
year: "2026"
order: 4
cover: "/covers/sortinghat.jpg"
---
Each year the college allocates places to about 3,300 Year 11 applicants across 51 courses and five timetable blocks, with limits on specialist rooms and different conversion rates from each feeder school. This was done in spreadsheets, which made it slow to test "what if" scenarios, hard to check fairness for applicants from schools outside the catchment, and open to timetable clashes and to personal data being copied around.

SortingHat is a web app for modelling, running and exporting admissions offers and the staffing they need. I built it with Google Antigravity, an AI coding tool.

### What it does

- **Allocation:** places priority applicants first (special consideration, students restarting, and the Brighton and Hove catchment), then allocates applicants from other areas using a reproducible lottery with fairness rounds for each school, partner-school targets, seats weighted by expected conversion, and a timetable block check, including pairing double qualifications across any two blocks.
- **Staffing planner:** shows the effect of adding one to ten extra classes on students' complete programmes, taking account of rooms (flexible classrooms, capped specialist rooms, and fixed labs and music studios), to find the staffing plan that gives the most students their full programme.
- **Planning and analysis:** scenarios that can be copied and compared, snapshots with automatic backups, locking of a final plan, maps of feeder schools, nine years of conversion data, and exports for admissions, heads of department, school fairness reporting and Power BI.
- **Branding:** the college's visual identity built in, with settings for colours, logos and fonts.

### How it was built

- Built with Google Antigravity, using Next.js and TypeScript, with SQLite for local use and Google Cloud Firestore in production, deployed from GitHub to Firebase App Hosting. Staff sign in with their Microsoft college accounts, with four levels of access.
- No student personal data is stored: student references are replaced with anonymous keys when data is imported, and postcodes are cut to the district.
- An external developer reviewed the code. All 12 findings were fixed and documented in a release, including making the lottery give the same result whatever order applicants are loaded in.
- Covered by 34 unit and API tests and 8 end-to-end tests, with printable user guides, process diagrams and a changelog.
