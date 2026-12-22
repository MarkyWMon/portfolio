---
title: "How I check an AI tutor brief before we build"
summary: "A Claude skill I wrote checks a teacher's specification for a new AI tutor against 18 requirements, and gives practical feedback on the gaps before any build starts."
category: "work"
tags: ["ai"]
year: "2025–present"
order: 2
cover: "/covers/agent-build-process.jpg"
role: "Author of the skill and the release process"
status: "In use for new tutors and staff agents"
tech: "Claude skill, Claude Code, Copilot Studio, Power Platform CLI, GitHub Actions"
links: [{"label": "AI tutors case study", "href": "/projects/student-ai-tutors/"}]
---

## The problem

When a teacher asks for an AI tutor, the first description is usually short: a subject, a few things it should help with, perhaps a worry about cheating. Building from that means guessing, and the result often isn't what the teacher had in mind. Fixing it after the build is slower than getting the brief right first.

## My contribution

I wrote the skill (copilot-agent-spec-evaluator), designed the specification it checks, and set up the release process that follows it.

## What we built

- **A specification** that a teacher completes for each new agent.
- **The skill**, which scores the specification against an 18-field checklist in six sections. It produces a build-readiness report for the build team and a feedback document for the teacher, with example wording for each gap.
- **BHASVIC Agent Architect**, a Copilot Studio agent that helps staff plan a new tutor's topics, knowledge sources and compliance checks.
- **A release process** from development to test to production, using the Power Platform CLI and GitHub Actions with approval steps, and a release guide for colleagues.

## A decision that mattered: feedback, not a gate

The skill could simply have passed or failed a brief. Instead it explains each gap and suggests wording, so the teacher can fix the brief themselves in one round. That keeps the teacher as the owner of what the tutor does, rather than handing the thinking to the build team.

## How it fits the build

1. The teacher completes the specification.
2. The skill checks it. Incomplete briefs go back with suggested wording.
3. The agent is built with Claude Code, using the Copilot Studio and Power Automate plugins and the Microsoft Learn MCP server.
4. It is red-teamed and accepted by the teacher before release.

## Results and limitations

The same process has been used for the subject tutors and for staff agents, such as a UCAS Reference Assistant with a ten-scenario test plan. We have not measured build time before and after the skill was introduced, so we cannot put a number on the saving.

## Technical detail

The skill is a set of instructions and a checklist that Claude follows. It reads the teacher's completed specification, checks it against the 18 fields, and writes two documents: a build-readiness report and feedback for the teacher. Because it is written as a skill, the same checks run the same way every time, whoever starts them.
