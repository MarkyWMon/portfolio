---
title: "AI Agent Specification and Build Process"
summary: "How BHASVIC specifies, builds, tests and releases Copilot Studio agents, using Claude Code and a Claude skill I wrote."
category: "work"
year: "2025–present"
order: 2
cover: "/covers/agent-build-process.jpg"
---
A process for specifying, building and releasing Copilot Studio agents at BHASVIC (2025–present).

### What it involves

- A spec sheet that a teacher completes for each new agent.
- A Claude skill I wrote (copilot-agent-spec-evaluator) that scores each spec against an 18-field checklist and produces a build-readiness report and written feedback for the teacher.
- BHASVIC Agent Architect, a Copilot Studio agent that helps staff plan new tutoring agents: topic structure, knowledge sources and compliance checks.
- Agents built with Claude Code, using the Copilot Studio and Power Automate plugins and the Microsoft Learn MCP server.
- A release process (development, test, production) using the Power Platform CLI and GitHub Actions with approval steps, and a release guide for colleagues.
- A UCAS Reference Assistant for staff, built the same way, with a ten-scenario test plan.

The aim is for agents to be built from complete specifications, so that they match what the teacher asked for.