# Functional Explorer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the research skeleton into a runnable bilingual chronology explorer with traceable evidence, model comparison, and an interactive timeline.

**Architecture:** A Next.js App Router interface consumes typed, source-linked research data. Pure TypeScript selectors and scoring functions remain independent of React; presentational components render the timeline and evidence graph from those stable interfaces.

**Tech Stack:** Next.js, React, TypeScript, Radix Tabs, D3 scales, Vitest, Testing Library.

---

### Task 1: Research data contracts

- [ ] Write failing tests for event/source integrity and graph construction.
- [ ] Expand source-linked events and evidence records.
- [ ] Implement typed data selectors and verify tests pass.

### Task 2: Explorer interaction model

- [ ] Write failing tests for model filtering and event selection.
- [ ] Implement the timeline, controls, evidence graph, and detail panel.
- [ ] Verify component tests pass.

### Task 3: Application shell and documentation

- [ ] Add the bilingual App Router shell and responsive research-tool styling.
- [ ] Update methodology and README with scope and evidence caveats.
- [ ] Run test, lint, and production build checks.
