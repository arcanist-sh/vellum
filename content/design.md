+++
title = "Design notes"
description = "Why acme reads logs in place and builds its index on demand."
[extra]
eyebrow = "Design"
headline = "Read in place, index on demand."
lead = "A page of placeholder prose that shows vellum's article layout: an eyebrow, a headline, a lead and an \"On this page\" rail."
+++

## The problem

Most log tools start with ingestion: ship every line somewhere, then search the copy. That is
the right design for a fleet. For one machine, or one incident, it is a lot of moving parts
before the first answer.

## Reading in place

acme reads files where they are. A source is a path and a format, nothing more. The index lives
next to the files and can be deleted at any time; the next query rebuilds what it needs.

> The index is a cache, not a database. Losing it costs time, never data.

## Indexing on demand

The first query over a time range builds index segments for that range only. A question about
last night touches last night's files. A year of logs you never ask about costs nothing.

## What it does not do

- Alerting. Use the tools you already have; acme answers questions after the fact.
- Long-term storage. Your files stay the source of truth.
- Clusters. acme is one binary on one machine, on purpose.
