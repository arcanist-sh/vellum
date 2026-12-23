+++
title = "acme 1.0"
description = "The first stable release: saved queries, acme serve, and a promise about the config file."
date = 2026-10-02
[extra]
category = "Release"
author = "The acme authors"
+++

acme 1.0 is out. It is a fictional release of a fictional tool, written to show what a post looks
like in vellum.

## What is new

- **Saved queries** in `acme.toml`, run with `@name`.
- **acme serve**, a small web view over the same index.
- **Stable config.** From 1.0 on, a key in `acme.toml` keeps its meaning until 2.0.

```sh
acme --version
# acme 1.0.0
```

## Upgrading

Delete the old index directory before the first query; 1.0 uses a new segment format and
rebuilds what it needs.
