+++
title = "Configuration"
description = "acme.toml: sources, retention and saved queries."
weight = 2
+++

acme reads `acme.toml` from the current directory, then from `~/.config/acme/`.

## Sources

```toml
[[source]]
name = "web"
path = "/var/log/nginx"
format = "combined"

[[source]]
name = "jobs"
path = "/var/log/worker/*.jsonl"
format = "json"
```

## Retention

The index is a cache. acme drops index segments that no query has touched for `keep` days and
rebuilds them on demand:

```toml
[index]
keep = 30
max_size = "2 GiB"
```

## Saved queries

```toml
[queries]
errors = "status >= 500 | count by path"
slow = "duration > 2s | top 20 by duration"
```

Run a saved query by name with `acme query web @errors`.

| Key | Default | Meaning |
|---|---|---|
| `index.keep` | `30` | Days before an unused segment is dropped |
| `index.max_size` | `"1 GiB"` | Upper bound for the whole index |
| `serve.port` | `7070` | Port of `acme serve` |
