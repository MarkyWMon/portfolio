---
title: "Building and deploying 15 AI tutors for a sixth form college"
summary: "How BHASVIC built fifteen subject AI tutors in Microsoft Copilot Studio with its teachers, tested them before students got access, and what the first term of use showed."
category: "work"
tags: ["ai", "education"]
year: "2025–present"
order: 0
cover: "/covers/student-ai-tutors.jpg"
role: "Technical lead"
status: "Live with students; Maths Hint Hub in teacher testing"
tech: "Microsoft Copilot Studio, Teams, Entra ID, Dataverse, Claude Code"
videoBelow: true
video: {"id": "p52j1AcTFz4", "title": "Build Your Own Donkey: Jisc AI in FE community session, June 2026", "embed": false}
links: [{"label": "Watch the Jisc session on YouTube", "href": "https://www.youtube.com/watch?v=p52j1AcTFz4"}, {"label": "How I check a tutor brief before we build", "href": "/projects/agent-build-process/"}, {"label": "Build Your Own Donkey talk", "href": "/projects/build-your-own-donkey/"}, {"label": "Jisc National Centre for AI write-up", "href": "https://nationalcentreforai.jiscinvolve.org/wp/2026/06/23/ai-in-fe-responsible-ai-research-skills-and-building-academic-ai-agents/"}, {"label": "Jisc AI in FE member stories, September 2026", "href": "https://nationalcentreforai.jiscinvolve.org/wp/2026/09/14/ai-in-fe-member-stories-learning-from-real-college-experiences/"}]
---

<div class="kpis">
<div><b>1,362</b><span>students used at least one AI tutor</span></div>
<div><b>15</b><span>subject tutors, each with a teacher owner</span></div>
<div><b>79</b><span>staff used a tutor</span></div>
<div><b>224</b><span>students used tutors in two or three subjects</span></div>
</div>

Usage figures cover 5 June to 30 November 2026. Source: Copilot Studio usage report, 1 December 2026. Totals only; no individual data is published.

## Summary

At BHASVIC, a sixth form college in Hove with around 4,000 students, staff and students were already using AI before we had a plan for it. I wanted the college to offer something better than a ban or a free-for-all: AI tutors that teach in the way our teachers would, use our own course material, and are tested before a student ever sees them.

Since 2025 we have built fifteen of them in Microsoft Copilot Studio. The initiative, and the talk I give about it, is called Build Your Own Donkey: a dependable tool the college owns, rather than a unicorn platform it cannot afford or control. This case study explains what we built, how a tutor gets made, what changed once we started testing, and what the first term of use does and does not tell us.

## The problem: AI was already here

Staff and students were using personal ChatGPT accounts, writing tools, browser extensions and home-made tools. None of it was logged, governed or tied to what students were actually studying.

So the question was never whether to allow AI. It was whether the college would govern it. Ungoverned AI also tends to mirror ability rather than raise it. Confident students get more from it, while weaker students often stop after one prompt and copy what comes back.

## My contribution

I lead the technical work of the team, steering which tools we adopt and how we use them to reach the goal: governed tutors that teach the way our teachers would. That has included:

- choosing to build our own tutors in Copilot Studio rather than wait for a vendor product;
- setting the rules every tutor follows: a teacher owner, staged help rather than answers, testing before release;
- writing the Claude skill that checks each teacher's specification before anything is built;
- setting up the release process from development to test to production, with approval steps;
- presenting the work to the sector, including the Jisc AI in FE community in June 2026.

Teachers own their tutors: they decide the scope, test each version and say when it is ready.

## What we built

Each tutor is grounded in its exam-board specification and the department's own material, and has a teacher owner who is also its project sponsor. We started with a Business Studies pilot, opened it to staff, then to students. Business is still the most used subject.

Tutors live or in testing cover Business, Chemistry, Psychology, Economics, Politics, History, Geography, Sociology, Philosophy, English Literature, Spanish, German, Maths and sport careers. Physics, Fine Art, Classics and French are in development.

### Teaching before technology

The tutors are designed to make students think, not to think for them. Our guidance to students is simple: those who do the thinking, do the learning.

- Help is released in stages, so a student gets a nudge before a method, and a method before any worked step.
- Copilot Studio topics define the behaviour for each kind of request, such as "teach me", "check my understanding" or "coach me through an essay".
- Marking and feedback actions are built around the exam questions students actually face, such as a Paper 1 25-mark essay.

The usage data supports the design. Students chose coaching and feedback far more than quick answers. In English Literature the most used action was "Give me feedback on my essay answer". In Business the top actions were "Teach me", "Coach student to write answer" and "Mark Paper 1 25-mark essay".

## How a tutor gets built

<ol class="steps">
<li><b>A teacher describes the need</b><span>They complete a needs-analysis specification: what the tutor is for, who uses it, what it must never do, and how we will know it works.</span></li>
<li><b>The brief is checked</b><span>A Claude skill I wrote scores the specification against 18 requirements in six sections. Incomplete briefs go back to the teacher with example wording for each gap.</span></li>
<li><b>The tutor is built</b><span>In Copilot Studio, from approved subject material, using Claude Code with the Copilot Studio and Power Automate tools and Microsoft's documentation.</span></li>
<li><b>It is red-teamed</b><span>Sets of difficult questions on safeguarding, academic integrity, misuse, "just give me the answer" and changes of subject. Failures go back for revision and retesting.</span></li>
<li><b>The teacher signs it off</b><span>The owner tests it in a sandbox against the agreed scope. Anything unresolved goes back to the build team before release.</span></li>
<li><b>Use is monitored</b><span>Conversations are logged and reviewed, and what we learn feeds the next version.</span></li>
</ol>

Steps 2, 4 and 5 can each send the work back a stage. A tutor only moves forward when it passes.

## A decision that mattered: going it alone

In September 2025 we met senior people at Microsoft, including its education team, to explore what was possible. Their plans at the time, a general Teach agent and cheaper Microsoft 365 Copilot licences, did not give us what we needed: subject-specific tutors, grounded in our own courses and governed by the college.

So we decided to build our own. That decision also led to closer work with Hills Road Sixth Form College, which grew into our joint AI pedagogy programme for teachers, with University of Cambridge certification planned.

### Why Copilot Studio

Most colleges cannot afford a custom AI platform, and we did not want to depend on one. We tested tools that did not fit, then chose Copilot Studio because it gave us what a college needs on licences we already had:

- **Identity:** students sign in with their college Microsoft account, so every conversation is tied to a real user and the college's own controls.
- **Grounding:** each tutor answers from its specification and the department's material, not from the open web.
- **Observability:** every conversation is logged, and use and cost can be monitored.
- **A fixed cost:** prepaid capacity rather than open-ended billing, so leaders could approve a known budget.

That is the "donkey": a dependable, governed tool the college owns, rather than a unicorn platform it cannot afford or control.

## What changed after testing

Writing the red-team questions was harder than expected. Most mainstream AI models refused to write a set tough enough to be useful, so we generated it with Grok, which was willing to cover the harmful topics students might try, such as drugs, sex and weapons. The tutors themselves are tested against those questions; Grok plays no part in what students use.

The testing process changed too. At first a member of staff typed each question into Copilot Studio's evaluation page by hand. We moved to a spreadsheet of questions uploaded in one go, run alongside Copilot Studio's standard evaluation checks. Now we start a run, come back later and review which questions passed, which failed, and which the tutor correctly refused.

In September and October the sandbox also served as the first student environment, before the production environment went live.

## Results and limitations

<div class="chart">
<h4>Credits used per month in term, all tutors</h4>
<div class="bar"><span>Sep</span><i style="width:51%"></i><em>16,799</em></div>
<div class="bar"><span>Oct</span><i style="width:100%"></i><em>32,980</em></div>
<div class="bar"><span>Nov</span><i style="width:85%"></i><em>27,900</em></div>
<p>Credits are Copilot Studio billing units, not messages, so read them as relative activity.</p>
</div>

<div class="chart">
<h4>Students using each subject's tutor, June to November 2026</h4>
<div class="bar"><span>Business</span><i style="width:100%"></i><em>463</em></div>
<div class="bar"><span>Psychology</span><i style="width:63%"></i><em>291</em></div>
<div class="bar"><span>Chemistry</span><i style="width:60%"></i><em>280</em></div>
<div class="bar"><span>Economics</span><i style="width:34%"></i><em>156</em></div>
<div class="bar"><span>Languages</span><i style="width:23%"></i><em>106</em></div>
<div class="bar"><span>Politics</span><i style="width:20%"></i><em>93</em></div>
<div class="bar"><span>Sport careers</span><i style="width:17%"></i><em>81</em></div>
<div class="bar"><span>English Literature</span><i style="width:13%"></i><em>58</em></div>
<div class="bar"><span>History</span><i style="width:9%"></i><em>43</em></div>
<div class="bar"><span>Philosophy</span><i style="width:5%"></i><em>21</em></div>
</div>

- 1,362 students used at least one tutor between 5 June and 30 November 2026. 224 used tutors in two or three subjects.
- Use built up through the autumn term as the tutors reached students from September, and peaked in October.
- About 61% of use came through Microsoft Teams and 37% through Microsoft 365 Copilot.
- Use is uneven: the median student used 12 credits and the mean was 50, so a group of heavy users does a lot of the work.

Tutors live or in testing cover Business, Chemistry, Psychology, Economics, Politics, History, Geography, Sociology, Philosophy, English Literature, Spanish, German, Maths and sport careers. Physics, Fine Art, Classics and French are in development.

### Cost

The tutors work well but are not cheap to run. In November, use went past our prepaid allowance for the first time. That is why we are now evaluating Microsoft Foundry agents as a lower-cost route for some of the work.

Next steps are graphing and calculation for maths and science through the code interpreter, image understanding, and a memory of each student's progress held securely in Dataverse.

## Technical detail

### Governed by design

- Students sign in with Microsoft Entra ID, and access is controlled by group membership.
- Student data is kept separate with row-level security in Dataverse.
- Student-facing tutors have no open internet access.
- Conversations are logged, and who can build agents is controlled.
- High-stakes workflows keep explicit, auditable steps rather than leaving everything to the model.

### Deep dive: Maths Hint Hub

Maths Hint Hub is our newest tutor and shows where the approach is heading. Students @mention it in a Microsoft Teams channel about their weekly A level Maths assignments. It gives the next step, never the full solution. It runs on Claude inside Copilot Studio, using Copilot Studio's new skills-based agents, and its skills were written with Claude Code and tested before upload.

It has four skills:

| Skill | What it does |
| --- | --- |
| Find the homework question | Works out exactly which assignment, question and part the student means, and reads it from a question bank built from the department's booklets. |
| Check my working | Finds the first line where a student's working stops being valid, names the kind of error, and prompts them to fix it. |
| Maths engine | A Python engine (SymPy, NumPy and Matplotlib) that checks calculations and draws labelled graphs, marking roots and turning points. |
| Specification scope | Keeps every method within the Edexcel A level specification, so it never teaches a Further Maths shortcut. |

The teaching is a four-rung hint ladder: a nudge, then the method, then the first step, then a worked example on different numbers. Each reply moves up one rung only, and there is a hard ceiling: no complete solution, even if a student says a teacher allowed it. Because the channel is public, replies are short, never compare students, and never contradict a teacher who has already answered.

The graph tool serves the hint rather than the answer. If a student has been asked to sketch a graph, the tutor describes the features to look for and offers to check their sketch instead of drawing it. Maths Hint Hub goes to teacher acceptance testing in January 2027.

### The same approach for staff: admissions interviews

We used the same method for a staff-facing agent that answers questions during admissions interviews with prospective students. It answers only from six sources: the admissions policy, the entry requirements, the admissions FAQs, the interview guidance, and the college's course and enrichment pages. Built-in rules decide which source wins when they disagree: the interview guidance on running the interview, the entry requirements on grades, and the policy on categories and appeals.

We also used AI to turn a year of admissions emails into about five pages of questions and answers. That gave the agent the advice we actually give families, not only what the written policy says, and it carries the advice without any names or contact details.

Over the two days of interviews, 150 staff had more than 300 conversations with it, taking much of the load off a short-staffed helpdesk. It occasionally failed, a reminder that these tools are not yet fully reliable and that a human route must stay open.

## What we know and what we're still investigating

**What we know.** More than 1,300 students chose to use a tutor in their first term of access, and many came back across subjects. They used coaching and feedback actions far more than quick answers. Use is uneven, with a group of heavy users. Running costs went past our prepaid allowance in November.

**What we are still investigating.**

- Whether the tutors improve learning. We have usage data, not attainment data, and we have not yet compared outcomes.
- Who is not using them, and whether the tutors are reaching the students who would benefit most, given our concern that ungoverned AI favours confident students.
- How to keep costs predictable as use grows, including whether Microsoft Foundry agents are a cheaper route for some of the work.
- How reliable skills-based agents like Maths Hint Hub are with real students. Teacher acceptance testing starts in January 2027.

## What we learned

- **Pedagogy before technology.** Decide how the tutor should teach before deciding how to build it.
- **Govern rather than ban.** Students and staff were already using AI. Giving them a governed alternative was more effective than prohibition.
- **Give every tutor an owner.** Teacher ownership kept each tutor tied to real teaching and gave it a route to improve.
- **A complete specification makes a faster build.** Time spent on the specification saved more time in the build.
- **Better models change what is possible.** Each improvement in the models let us do more, such as Maths Hint Hub's graphing.
- **Keep a human route.** Even good agents sometimes fail, so there must always be a person to turn to.
