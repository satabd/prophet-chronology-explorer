# Architecture

## Core Modules

```
prophet-chronology-explorer
|
├── timeline-engine
├── calendar-engine
├── evidence-engine
├── hypothesis-engine
├── visualization
└── knowledge-base
```

## Timeline Engine

Responsible for:
- Solar date axis
- Hijri date representation
- Historical event positioning
- Confidence ranges

## Calendar Engine

Supports multiple hypotheses:

1. Lunar-only
2. Pre-Islamic calendar with Nasi'
3. Lunisolar approximation
4. Custom research model

## Evidence Engine

Each claim stores:

- Statement
- Source
- Category
- Confidence
- Supporting models
- Contradicting models

## Visualization

Planned:

- D3 interactive timeline
- Seasonal wheel
- Month drift animation
- Evidence graph

## Research Approach

The application compares models. It does not encode a predetermined conclusion.
