<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/Logo_white.svg">
  <img src="assets/Logo_black.svg" alt="Forge" width="220">
</picture>

**A personality platform that lives entirely in your browser.**

Version 2.0.0 (public name: PersonaForge 2)

[Overview](#overview) · [How it works](#how-the-assessment-works) · [Results](#results) · [Structure](#project-structure) · [Run it](#running-locally) · [Privacy](#privacy)

</div>

---

## Overview

Most personality tests copy one framework and call it a day. Forge doesn't. It mixes several psychological frameworks into one adaptive system, so the result feels less like a label and more like a read on how you actually think, talk, decide, solve problems and connect with people.

Every assessment gives you a full profile:

| | |
|---|---|
| **Primary Archetype** | One of 12, plus your full archetype ranking |
| **Soul Type** | One of 6 |
| **Hidden Trait Radar** | The stuff that doesn't show up on the surface |
| **Career Matches** | Where your traits actually fit |
| **Relationships and Compatibility** | How you connect, and how you match with others |
| **Communication and Leadership** | How you talk, how you lead |
| **Growth Areas and Life Balance** | Where to push, where to rest |
| **Fantasy and Narrative Roles** | The fun part |
| **Confidence and Stability** | How sure the result is, and how steady it stays |
| **Personality Code** | A compact code you can share |

---

## How the Assessment Works

It's scenario based, not a boring survey. And it adapts. If your profile gets clear fast, the quiz ends sooner.

**1. The opening.** A fixed set of broad questions, the same for everyone on that pace, so every profile starts from the same ground.

**2. The adaptive part.** Each next question is picked from your whole answer history: what is still unclear, and what would separate your closest archetypes. When two questions are about equally useful, a small per-quiz seed picks between them, so a retake can take a slightly different path.

**3. Knowing when to stop.** Forge stops once the minimum number of questions is done, confidence is high enough, the same archetype has led for several answers in a row, and new answers barely change the profile. All of these have to hold together, so a high confidence number alone never ends the quiz.

You choose the pace before you start:

| Pace | Opening | Length |
|---|---|---|
| **Quick Read** | 5 questions | 10 to 20 |
| **Balanced** (recommended) | 15 questions | 15 to 50 |
| **Deep Dive** | 15 questions | Always 50 |

Everything runs client-side, with no server logic. The same questions with the same answers always give the same result.

<details>
<summary><b>How scores are calibrated</b></summary>

<br>

The question bank doesn't touch the 25 dimensions evenly. Humor appears in 9 of 120 questions, confidence in 73. Raw totals would always favour the common ones, so Forge reads each dimension by how far it stands above or below a typical quiz taker.

| Name | Where | What it does |
|---|---|---|
| `DIM_CALIBRATION` | `js/engine.js` | The typical level of each dimension |
| `SESSION_CALIBRATION` | `js/engine.js` | Moves a run of any length onto that same scale, since short runs have smaller totals |
| `ARCHETYPE_SPREAD` | `js/engine.js` | Stops archetypes whose traits rise together from winning too often |
| `FACET_CALIBRATION` | `js/forge/core.js` | The same idea for character matching |

All four are fitted to simulated sessions. Archetype matching reads `fullDims`, which runs up to +25, so a trait that many people score high on can still stand out. Almost everything else reads `normDims`, which stops at ±10.

</details>

---

## Results

The results page is a bento-style dashboard. You get a grid of short summary cards (traits, mind map, social style, career fits, values, growth timeline, relationships and more), and each one opens into a full detail view when you tap it.

Nothing is hardcoded per archetype except the archetype's own reference data. Every number and every chart is computed live from your 25 measured dimensions.

**Quick Read** gives a smaller report: primary archetype, soul type, confidence, top traits, a short summary and basic dimensions. It also nudges you to continue into the full assessment instead of starting over. **Balanced** and **Deep Dive** both give the complete report. Deep Dive just takes more questions to get there.

What you can do with a result:

- **Share it** as a compact `PF5-...` code or a direct link. (`PF5` is the internal code format version. Public copy calls this release "PersonaForge 2", and codes from the older PF4 format "PersonaForge 1". See the versioning note in `js/engine.js`.)
- **Compare it** with someone else, one on one or as a party of 3 to 10. A warning shows up if either profile is a Quick Read.
- **Export it** as a Story image, a Post image, or a scannable QR code.

---

## Compatibility

Put two Forge profiles side by side and see shared strengths, complementary traits and possible conflicts. It reads as one continuous article, told for Friendship, Romance or Everyday life, and each has its own score.

Party mode stretches this to a group of 3 to 10. Good for finding out who in your friend group is the problem. (Kidding. Mostly.)

---

## Project Structure

Plain static HTML, CSS and JS. No build step, no bundler, no framework.

| Path | What it does |
|---|---|
| `index.html` | Landing page |
| `quiz.html` | Onboarding and the adaptive assessment |
| `result.html` | Results dashboard |
| `compare.html` | One on one and party compare |
| `profile.html`, `growth.html`, `improve.html`, `journal.html`, `frameworks.html` | Your local profile, how you change over time, suggestions, a daily check-in, and the frameworks behind the model |
| `character.html` | One page for a character (`?c=`) or a world (`?w=`): why Forge matched it, with the evidence. With neither, the hub "Who are your fictional twins?": every character, shelved by movie, anime, game, TV, comic, book and myth |
| `legal.html` | Terms of Service and credits |
| `404.html` | Deep link and clean URL recovery (more below) |
| `css/global.css` | Shared tokens, resets, nav, buttons, theming |
| `css/pages.css` | Page specific layout and styling |
| `js/engine.js` | Question bank, archetype data, scoring, adaptive engine, encode and decode |
| `js/global.js` | Theme, sound, nav, toasts, custom scrollbar, clean URL handling |
| `js/home.js`, `js/quiz.js`, `js/result.js`, `js/compare.js`, `js/profile.js`, `js/growth.js`, `js/improve.js`, `js/journal.js`, `js/frameworks.js`, `js/character-ui.js`, `js/legal.js` | Per page rendering |
| `js/compatibility.js` | Compare rendering shared by `result.js` and `compare.js` |
| `js/compare-story.js`, `js/compare-experience.js` | The Compare article (13 chapters) and its page flow. Worlds, teams, organizations and situations show a few first and every other one on shelves (`js/browse-ui.js`, categories in `js/forge/browse.js`) |
| `js/nav.js` | Navigation context: Back returns to the exact page, scroll and state you left |
| `js/forge/` | The engines and data packs (characters, worlds, teams, organizations, scenarios, story text) that the pages read. Add entries, not code |
| `service-worker.js` | Offline caching |
| `manifest.json` | PWA install manifest |
| `assets/` | Images, audio, icons, per archetype artwork |

---

## Clean URLs

Quiz, Result, Compare and Legal all work at extensionless paths too: `/quiz`, `/result`, `/compare`, `/legal`.

Internal links still point at the real `.html` files, because that's one request and it's fast. Once a page loads, it rewrites its own address bar to the clean version. If someone loads or refreshes a clean path directly, `404.html` spots the route and redirects to the right file. Same trick GitHub Pages already needs for shared profile links. `service-worker.js` keeps its own copy of the route map, so all of this works offline as well.

---

## Offline and PWA

Forge installs as a Progressive Web App and works fully offline after your first visit. The service worker precaches every page, script, stylesheet and core asset. It serves the freshest version when you're online, and falls back to the cached one when you're not.

Your results, answers and history are never part of that cache. They stay in this browser's `localStorage` and `sessionStorage`, on this device, and that's it.

---

## Privacy

Your personality belongs to you. Simple as that.

- No accounts
- No analytics
- No ads
- No servers
- No tracking

Results are generated inside your browser. They only leave your device if you choose to share a code, link or QR image yourself.

Two optional network requests exist, and neither carries your results:

- **Fonts** come from Google Fonts and Fontshare when you're online.
- **Weather** on the Improve page asks open-meteo.com for conditions, only after you press "Use my local weather" (or if your browser already allowed location for the site).

Both are disclosed in the in-app Terms.

---

## Built, not wired yet

Five engines in `js/forge/` are finished and tested, but no page loads them yet. They cost visitors nothing and aren't cached.

| File | What it will do |
|---|---|
| `achievements.js` | Milestones earned from real activity |
| `ask.js` | Ask Forge: answers based on your profile, no model, no network |
| `manual.js` | An Operating Manual, "how to work with me" |
| `package.js` | A `.forge` archive to export, check and import everything you own |
| `state.js` | A short check-in for how you're doing today, separate from who you are |

---

## Running Locally

Nothing to install, it's just static files. Serve the project root with any static server and open it:

```bash
python -m http.server 8420
```

For clean URLs to also work on a direct load or refresh locally (not just through in-app navigation), your server needs to return `404.html` with a 404 status for unmatched paths, the way GitHub Pages does.

---

## Deployment

Deploy it as is to GitHub Pages or any static host. No build step, no server config, just a custom 404 page, which most static hosts (GitHub Pages included) support out of the box.

---

## Philosophy

Forge isn't here to put you in a box. It's here to help you see your own patterns, how you think, how you act, and how that lines up with the people around you.

Every result is a snapshot. People change, and Forge changes with them.

---

## License

All rights reserved.

Copyright © 2026 Golam Sayan Ahamed.
