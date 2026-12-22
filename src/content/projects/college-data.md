---
title: "Redesigning data services at BHASVIC"
summary: "How the college gave every dataset a named owner, set up a Data Quality Team and began building a governed data warehouse, working with Jisc."
category: "work"
tags: ["data", "leadership"]
year: "2025–present"
order: 3
cover: "/covers/college-data.jpg"
role: "Senior lead; chair of the Data Quality Team"
status: "In progress: operating model in place, warehouse being built"
tech: "Unit-e MIS, Microsoft Fabric, Power BI, Claude Code"
links: [{"label": "Jisc case study: data transformation at BHASVIC", "href": "https://www.jisc.ac.uk/case-studies/from-understanding-to-change-data-transformation-at-bhasvic"}, {"label": "Talk: If you don't own your data, who will?", "href": "/projects/real-mis-2026/"}]
---

<div class="kpis">
<div><b>2.6/5</b><span>overall data maturity at the start (Jisc, 2025)</span></div>
<div><b>1.4/5</b><span>for realising the value of data</span></div>
<div><b>3</b><span>data teams, with a named owner for each dataset</span></div>
<div><b>603</b><span>measures in the leadership dashboard model</span></div>
</div>

Scores are from Jisc's data maturity discovery assessment, 2025. The college has not yet been reassessed.

## The problem

Demand for data to support teaching and learning was growing, but reporting focused narrowly on compliance and self-assessment. Data was spread across systems and spreadsheets, and teams used different definitions and had different ideas about who owned what. Jisc's 2025 assessment put the college at 2.6 out of 5 overall: 3.6 for senior leadership engagement, 2.2 for data governance and 1.4 for realising the value of data.

## My contribution

I am the senior leader responsible for data. I lead the work for the senior leadership team, chair the Data Quality Team and oversee the leadership dashboards, which are built with Claude Code. I presented the work with Jisc at the AoC annual conference in November 2026 and at the Real MIS Senior Leadership Conference in December 2026.

## A decision that mattered: ownership before tools

The senior leadership team agreed Jisc's picture of where we were and took sponsorship of the changes. Every dataset now has a named owner, steward and custodian, so when two figures disagree there is someone whose job it is to settle it. That is the point of the talk title: if you don't own your data, who will?

## What we built

- **An operating model** with three teams: Information and Compliance; Data and Reporting; Digital Development.
- **A Data Quality Team**, which I chair, meeting fortnightly to agree data definitions and systems of record. Data requests go through a helpdesk with service levels.
- **A medallion data warehouse** (bronze, silver, gold), supported by Jisc, taking data from the Unit-e MIS, with a Microsoft Fabric capacity for pipeline work.
- **Senior leadership dashboards** in Power BI, built with Claude Code and Power BI MCP servers. The current model has 22 pages, 49 tables and 603 DAX measures.

## What changed as we went

As the dashboard model grew, more of the college's logic was living inside one Power BI file. We have written a specification to move that logic into the warehouse, so that each figure is defined once and every report uses the same definition.

## Results and limitations

- The senior leadership team agreed the current state and now leads the work on data roles, governance, processes and reporting.
- Jisc published a case study on the first stage in September 2026.
- The warehouse is still being built and we have not yet been reassessed against the framework, so we cannot yet claim a change in the maturity score.

## Technical detail

The warehouse follows a medallion pattern: raw extracts from the MIS land in bronze, are cleaned and joined in silver, and are shaped for reporting in gold. Power BI will read from gold, replacing measures that currently sit in the report.

See also: [Jisc case study: data transformation at BHASVIC](/projects/jisc-case-study/).
