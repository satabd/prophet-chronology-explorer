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

- Bilingual Arabic/English research interface
- Interactive 550–650 CE timeline
- Lunar-only and experimental Nasiʾ model comparison
- Source-linked event detail and evidence graph
- Explicit confidence labels and compatibility scores

Candidate dates and scores are research hypotheses, not declarations of historical fact. Every displayed event links to the sources or studies that inform it, and the interface keeps evidence, interpretation, calculation, and result as separate layers.
