---
title: "Build Your Own Donkey: How a Sixth Form College Built 15 Governed AI Tutors"
summary: "Case study: fifteen subject-specific AI tutors built in Microsoft Copilot Studio, each owned by a teacher, tested before release and used by over 1,000 students."
category: "work"
year: "2025–present"
order: 0
cover: "/covers/student-ai-tutors.jpg"
role: "Programme lead"
video: {"id": "p52j1AcTFz4", "title": "Jisc AI in FE Community Session: BHASVIC, Mark Monahan, June 2026", "embed": false}
links: [{"label": "Watch the Jisc session on YouTube", "href": "https://www.youtube.com/watch?v=p52j1AcTFz4"}, {"label": "AI agent specification and build process", "href": "/projects/agent-build-process/"}, {"label": "Build Your Own Donkey talk", "href": "/projects/build-your-own-donkey/"}]
---

<div class="kpis">
<div><b>1,362</b><span>students used a tutor, June to November 2026</span></div>
<div><b>15</b><span>subject tutors, each with a teacher owner</span></div>
<div><b>79</b><span>staff using the tutors</span></div>
<div><b>1,051</b><span>students used a tutor more than briefly</span></div>
</div>

Usage figures are measured, from the Copilot Studio usage report for 5 June to 30 November 2026, and are shown as totals only.

### At a glance

BHASVIC is a sixth form college in Hove with around 4,000 students. Since 2025 we have built a set of AI tutors in Microsoft Copilot Studio, one for each subject that wanted one. Each tutor is grounded in its exam-board specification and the department's own material. Each has a teacher owner who decides what it should do, and none reaches students until it has been red-teamed and accepted by teachers.

I lead the programme. This case study explains what we built, why we built it this way, and what the first term of real use showed.

### The problem: AI was already here

Before the programme, staff and students were already using AI: personal ChatGPT accounts, writing tools, browser extensions and home-made tools. None of it was logged, governed or tied to what students were actually studying.

So the question was never whether to allow AI. It was whether the college would govern it. Ungoverned AI also tends to mirror ability rather than raise it. Confident students get more from it, while weaker students often stop after one prompt and copy what comes back.

### Going it alone

In September 2025 we met senior people at Microsoft, including its education team, to explore what was possible. Their plans at the time, a general Teach agent and cheaper Microsoft 365 Copilot licences, did not give us what we needed: subject-specific tutors, grounded in our own courses and governed by the college.

So we decided to build our own. That decision also led to closer work with Hills Road Sixth Form College, which grew into our joint AI pedagogy programme for teachers, with University of Cambridge certification planned.

### Why Copilot Studio: the donkey, not the unicorn

Most colleges cannot afford a custom AI platform, and we did not want to depend on one. We tested tools that did not fit, then chose Copilot Studio because it gave us what a college needs on licences we already had:

- **Identity:** students sign in with their college Microsoft account, so every conversation is tied to a real user and the college's own controls.
- **Grounding:** each tutor answers from its specification and the department's material, not from the open web.
- **Observability:** every conversation is logged, and use and cost can be monitored.
- **A fixed cost:** prepaid capacity rather than open-ended billing, so leaders could approve a known budget.

That is the "donkey": a dependable, governed tool the college owns, rather than a unicorn platform it cannot afford or control.

### Pedagogy first

The tutors are designed to make students think, not to think for them. Our guidance to students is simple: those who do the thinking, do the learning.

- Help is released in stages, so a student gets a nudge before a method, and a method before any worked step.
- Copilot Studio topics define the behaviour for each kind of request, such as "teach me", "check my understanding" or "coach me through an essay".
- Marking and feedback actions are built around the exam questions students actually face, such as a Paper 1 25-mark essay.

The usage data supports the design. Students chose coaching and feedback far more than quick answers. In English Literature the most used action was "Give me feedback on my essay answer". In Business the top actions were "Teach me", "Coach student to write answer" and "Mark Paper 1 25-mark essay".

### One owner for every tutor

Every tutor has a teacher owner, who is also its project sponsor. The owner sets the scope and the success criteria, tests each version and decides when it is ready. We started with a Business Studies pilot, opened it to staff, then to students. Business is still the most used subject.

### From specification to build

Teachers start by completing a needs-analysis specification for their tutor. A Claude skill I wrote scores the specification against an 18-field checklist in six sections, then produces a build-readiness report and a feedback document for the teacher, with example wording for each gap. A complete specification leads to a faster build that is closer to what the teacher wanted.

The builds themselves use Claude Code with the Copilot Studio and Power Automate tools and Microsoft's documentation, and a meta-agent in Copilot Studio helps staff plan a tutor's topics and knowledge. Releases move from development to test to production through a pipeline with approval gates, so nothing reaches students without sign-off.

### Evaluation and release

Every tutor goes through the same four stages.

<ol class="steps">
<li><b>Scope</b><span>The teacher owner sets what the tutor does and the success criteria.</span></li>
<li><b>Red team</b><span>Adversarial testing with sets of difficult questions: safeguarding, academic integrity, misuse, "just give me the answer", and changes of subject mid-conversation.</span></li>
<li><b>Teacher acceptance</b><span>The owner tests it in a sandbox against the agreed scope, and their feedback drives each new version.</span></li>
<li><b>Release</b><span>Rollout to students, then refinement from real use.</span></li>
</ol>

Writing the red-team questions was harder than expected. Most mainstream AI models refused to write a set tough enough to be useful, so we generated it with Grok, which was willing to cover the harmful topics students might try, such as drugs, sex and weapons. The tutors themselves are tested against those questions; Grok plays no part in what students use.

The testing itself changed as we went. At first a member of staff typed each question into Copilot Studio's evaluation page by hand. We then moved to a spreadsheet of questions uploaded in one go, run alongside Copilot Studio's standard evaluation checks. Now we start a run, come back later and review which questions passed, which failed, and which the tutor correctly refused.

In September and October the sandbox also served as the first student environment, before the production environment went live.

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

### Rollout and use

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

- 1,362 students used at least one tutor, and 1,051 used one more than briefly. 224 used tutors in two or three subjects.
- Use built up through the autumn term as the tutors reached students from September, and peaked in October.
- About 61% of use came through Microsoft Teams and 37% through Microsoft 365 Copilot.
- Use is uneven: the median student used 12 credits and the mean was 50, so a group of heavy users does a lot of the work.

Tutors live or in testing cover Business, Chemistry, Psychology, Economics, Politics, History, Geography, Sociology, Philosophy, English Literature, Spanish, German, Maths and sport careers. Physics, Fine Art, Classics and French are in development.

### Cost and what comes next

The tutors work well but are not cheap to run. In November, use went past our prepaid allowance for the first time. That is why we are now evaluating Microsoft Foundry agents as a lower-cost route for some of the work.

Next steps are graphing and calculation for maths and science through the code interpreter, image understanding, and a memory of each student's progress held securely in Dataverse.

### What we learned

- **Pedagogy before technology.** Decide how the tutor should teach before deciding how to build it.
- **Govern rather than ban.** Students and staff were already using AI. Giving them a governed alternative was more effective than prohibition.
- **Give every tutor an owner.** Teacher ownership kept each tutor tied to real teaching and gave it a route to improve.
- **A complete specification makes a faster build.** Time spent on the specification saved more time in the build.
- **Better models change what is possible.** Each improvement in the models let us do more, such as Maths Hint Hub's graphing.
- **Keep a human route.** Even good agents sometimes fail, so there must always be a person to turn to.
