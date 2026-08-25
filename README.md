# Prophet Chronology Explorer

An interactive digital humanities research platform for exploring historical chronology, calendars, seasons, evidence, and competing reconstruction models.

## Vision

This project is not a simple timeline. It is a research laboratory combining:

- Interactive historical timelines
- Calendar simulation
- Seasonal analysis
- Evidence and source tracking
- Hypothesis comparison

## Planned Architecture

- Next.js + TypeScript
- D3.js timeline visualization
- Structured JSON/SQLite knowledge base
- RTL Arabic + English support

## Research Principles

- Separate historical evidence from interpretation
- Compare competing models
- Show uncertainty instead of forcing conclusions
- Keep sources attached to claims

## Initial Models

- Lunar-only model
- Nasi'/intercalation model
- Lunisolar approximation models

## Run locally

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm test
npm run lint
npm run build
```

## Current scope

- Bilingual Arabic/English overview dashboard and global navigation
- Interactive 550–650 CE timeline with selectable source-linked events
- Calendar laboratory for month drift, seasonal position, uncertainty ranges, and assumptions
- Hypothesis evaluator for 569/570/571 CE candidates using five weighted criteria
- Searchable evidence library with model/source graph inspection
- Searchable source catalogue with linked-event provenance
- Responsive layouts for desktop, tablet, and mobile
- Automated data-integrity, interaction, calendar, and scoring tests

## Routes

- `/` — research dashboard
- `/timeline` — interactive chronology
- `/calendar` — calendar simulator
- `/models` — hypothesis evaluator
- `/evidence` — evidence library
- `/sources` — source catalogue

Candidate dates and scores are research hypotheses, not declarations of historical fact. Every displayed event links to the sources or studies that inform it, and the interface keeps evidence, interpretation, calculation, and result as separate layers.
