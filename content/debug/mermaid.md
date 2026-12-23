---
title: Mermaid
slug: mermaid
description: This page contains various Mermaid graphs
---

```mermaid
flowchart TD
  A[Push] --> B{Tests pass?}
  B -->|Yes| C[Deploy]
  B -->|No| D[Fix]
```
