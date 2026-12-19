---
title: "Teacher Welcome Videos 2026: AI-Assisted Production"
summary: "172 short teacher videos for parents, rebranded, captioned and published in five days using scripts and AI coding agents."
category: "work"
year: "2026"
order: 4
cover: "/covers/teacher-welcome-videos.jpg"
gallery: [{"src": "/img/look1.jpg", "alt": "Name caption over placeholder teacher footage", "caption": "Name caption that sizes itself to the text"}, {"src": "/img/look2.jpg", "alt": "Voice-over screen with animated bars", "caption": "Voice-over screen for staff not on camera"}, {"src": "/img/look3.jpg", "alt": "Generated YouTube thumbnail", "caption": "Thumbnail generated in Python"}]
slides: [{"dir": "videos_case", "count": 10, "title": "Case study", "portrait": true}, {"dir": "videos_build", "count": 13, "title": "How we built it (technical)", "portrait": true}]
files: [{"label": "Case study (PDF)", "href": "/files/teacher-welcome-videos-case-study.pdf"}, {"label": "How we built it (PDF)", "href": "/files/teacher-welcome-videos-how-we-built-it.pdf"}]
---
Each September, parents of new BHASVIC students receive a short video from each of their child's subject teachers. After the college rebrand in October 2026, I rebranded all 159 existing videos and added 13 new ones over five days, working with two AI coding agents (Claude and Codex).

### What it involved

- A script that builds the new brand intro, outro and name caption in After Effects, so design changes are made by editing the script and running it again.
- A script that reads a spreadsheet with one row per video and builds, trims, captions and queues each video for rendering, including 28 voice-over videos for staff who preferred not to appear on camera.
- Speech cleaned up on all 159 videos and put back without re-encoding the picture, with sync checked on every video (largest offset 4 ms).
- Transcripts made locally with NVIDIA's Parakeet model (92,381 words), used for YouTube captions, checking names and drafting descriptions.
- A video register as the single record of what is on YouTube, and rules for matching each parent to their child's teachers, with unclear cases sent for manual review. Personal data is kept out of the code repository.

### Outcome

All 172 videos rebranded, captioned and uploaded to YouTube within five days of the new brand design being chosen.