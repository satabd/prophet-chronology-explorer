# Data Model

## Event

```json
{
  "id": "tabuk",
  "name": "Tabuk",
  "traditionalDate": "9 AH Rajab",
  "sources": [],
  "constraints": []
}
```

## Source

```json
{
  "id": "source-id",
  "title": "Reference title",
  "type": "hadith|history|astronomy",
  "confidence": "high|medium|low"
}
```

## Hypothesis

```json
{
  "calendarModel": "nasi",
  "birthCandidate": "569-06",
  "assumptions": [],
  "results": []
}
```

## Design Rule

Never store only a conclusion. Store the reasoning path:

Evidence -> Interpretation -> Calculation -> Result

## Runtime contract

The runnable interface uses the typed contract in `src/lib/research.ts`. Every event must include one or more valid `sourceIds`, a confidence label, compatible calendar models, and a short explanation of uncertainty. `data/events.json` remains the portable research-data export and mirrors the same event identifiers.

An evidence graph contains event, source, and model nodes. Its edges mean “informs” or “evaluated under”; they never mean that a source independently proves a calculated result.
