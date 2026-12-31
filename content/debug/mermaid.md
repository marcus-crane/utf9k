---
aliases:
  - /debug/mermaid/
title: Diagrams
slug: diagrams
description: This page contains various diagrams
---

This page is used to test out various [Pele](https://pele.run/) diagrams.

Most of these charts are ported from [Pele's examples page](https://pele.run/examples) in order to test out CSS.

## Flow Chart

```mermaid
flowchart TD
  A[Push] --> B{Tests pass?}
  B -->|Yes| C[Deploy]
  B -->|No| D[Fix]
```

## Mindmap

```mermaid
mindmap
  root((Hawaiʻi))
    History
      Old legends
      ::icon(fa fa-book)
      Voyaging
        Polynesian navigators who sailed by the stars
    Nature
      Mountains<br/>and volcanoes
      Ocean life
        Reef
            Sea turtles
            Monk seals
            Parrotfish
    Culture
      Hula and lei
      ʻUkulele
```

## Pie Chart

```mermaid
pie title Fish caught by the crew
    "ʻAhi" : 386
    "Mahimahi" : 85
    "Ono" : 15
```
