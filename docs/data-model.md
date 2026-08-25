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
