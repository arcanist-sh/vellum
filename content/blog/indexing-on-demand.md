+++
title = "Indexing on demand, measured"
description = "How long the first query takes, and why the second one is fast."
date = 2026-09-12
[extra]
category = "Engineering"
author = "The acme authors"
+++

The numbers in this post are placeholders; acme does not exist. The post shows how vellum
sets tables, code and headings in a longer article.

## The setup

| Logs | Size | First query | Second query |
|---|---|---|---|
| One day | 1.2 GB | 2.1 s | 40 ms |
| One week | 8.4 GB | 2.3 s | 45 ms |
| One year | 410 GB | 2.4 s | 52 ms |

The first query only builds segments for the range it asks about, which is why the year costs
about the same as the day.

## The code path

```rust
fn segments_for(range: TimeRange, index: &Index) -> Vec<Segment> {
    range
        .days()
        .map(|day| index.get(day).unwrap_or_else(|| index.build(day)))
        .collect()
}
```
