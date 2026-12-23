+++
title = "Getting started"
description = "Install acme, point it at a directory of logs and ask your first question."
weight = 1
[extra]
lead = "Three commands from nothing to your first answer. acme is fictional, so these commands are too."
+++

## Install

```sh
curl -fsSL https://example.com/acme/install.sh | sh
acme --version
```

## Point it at your logs

acme reads logs where they already are. Give it a directory, and it remembers the source:

```sh
acme add ./var/log --name web
```

Nothing is copied. The first query builds an index next to the files, and later queries reuse it.

## Ask a question

```sh
acme query web 'status >= 500 | count by path | top 5'
```

```text
path              count
/api/upload         812
/api/search         144
/login               39
/api/export          12
/health               3
```

## Next steps

- Read [Configuration](@/docs/configuration.md) to save sources and queries in `acme.toml`.
- Read the [design notes](@/design.md) for why acme indexes on demand.
