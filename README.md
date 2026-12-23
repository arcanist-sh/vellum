<a href="https://arcanist.sh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.png">
    <img src=".github/assets/banner-light.png" alt="vellum, a Zola theme: the design of arcanist.sh, for your own site.">
  </picture>
</a>

A [Zola](https://www.getzola.org) theme for project sites and writing: quiet monochrome pages on
Catppuccin neutrals, large display headlines, a rail-and-body grid, one accent colour, and a slowly
moving WebGL plasma in the footer. It is the design of [arcanist.sh](https://arcanist.sh), extracted
so other sites can use it. The screenshots below show the demo site in this repository, for a
fictional project, [live here](https://arcanist-sh.github.io/vellum/); run `zola serve` in a clone to
see it locally.

![vellum home page, dark mode](screenshots/home-dark.png)

| Light mode | Content page | Blog post |
|---|---|---|
| ![Home page in light mode](screenshots/home-light.png) | ![A content page with an "On this page" rail](screenshots/page-dark.png) | ![A blog post with a code block](screenshots/post-dark.png) |

## Features

- A home page driven from `config.toml`: a hero with buttons, an install line with a Copy button
  and an animated background, then optional sections for cards, a pull-quote statement, recent
  posts and an FAQ. Sections you leave empty are left out.
- An article layout for pages and posts: eyebrow, headline, lead, and an "On this page" list of
  headings in a sticky left rail.
- A blog-style section index: dated post rows, per-post category chips with filter buttons, a feed
  link, and pagination when the section sets `paginate_by`.
- Code blocks with a language label and a Copy button, coloured by a palette that follows the
  colour scheme and the accent.
- Light and dark modes. A System / Light / Dark switch in the footer remembers the visitor's
  choice; the initial scheme is applied before first paint.
- A sticky header with dropdown menus and a mobile menu, and a footer with link groups, an about
  text and a "You are here" breadcrumb.
- WebGL background effects (a Julia set in the hero, a noise plasma in the footer) that render at
  reduced resolution, pause off-screen and in background tabs, and draw a single still frame under
  `prefers-reduced-motion`.
- Open Graph and Twitter card tags, JSON-LD (`WebSite`, `WebPage`, `BlogPosting`, and `FAQPage` on
  the home page), optional favicons and web manifest.

## Installation

Add the theme as a git submodule:

```sh
git submodule add https://github.com/arcanist-sh/vellum.git themes/vellum
```

Then enable it in `config.toml`:

```toml
theme = "vellum"
compile_sass = true

# Recommended: vellum's token theme, so code follows the theme's palette and the scheme switch.
[markdown.highlighting]
style = "class"
theme = "vellum"
extra_themes = ["themes/vellum/highlight/vellum.json"]
```

The home page is `templates/index.html` and needs no front matter. Pages use `page.html` and
sections use `section.html`. A blog is a section that sorts by date:

```toml
# content/blog/_index.md
+++
title = "Blog"
description = "Release notes and engineering write-ups."
sort_by = "date"
generate_feeds = true      # adds a Feed link to the index
+++
```

The theme is built and tested with Zola 0.23. Zola 0.23 changed the template engine, so this
version does not run on Zola 0.22 or older.

## Configuration

Everything is optional. The theme's defaults live in `theme.toml`, and Zola merges your `[extra]`
tables over them. A site with only `title` set builds and shows a hero with the title, the
description and an empty footer.

Link URLs that start with `/` are resolved against `base_url`; anything else (`https://…`,
`mailto:…`) is used as written.

### Site

```toml
[extra]
brand = "acme"               # text logo in header and footer (default: config.title)
accent = "#0ea5a4"           # accent colour, any CSS colour (default: mauve, #cba6f7)
accent_light = "#0b7f7e"     # accent on the light scheme (default: `accent`, else #8839ef)
default_scheme = "auto"      # "auto", "light" or "dark", until the visitor picks one
blog_section = "blog/_index.md"   # section listed on the home page; "" turns it off
author = "Acme Inc."         # meta author, footer copyright, JSON-LD
keywords = "logs, cli"

og_image = "img/og.png"      # pages and sections can override with extra.og_image
og_image_alt = "Acme"
twitter_site = "@acme"

favicon = "favicon.ico"
favicon_svg = "favicon.svg"
apple_touch_icon = "apple-touch-icon.png"
webmanifest = "site.webmanifest"
theme_color = "#11111b"

[extra.social]               # icon links at the right of the header
github = "https://github.com/you/acme"
x = "https://x.com/acme"
```

### Fonts

Headlines use Funnel Display, body text Geist, and code Geist Mono. By default they are loaded
from Google Fonts and jsDelivr through `font_stylesheets`. To self-host or use other faces, replace
the list (or set it to `[]`) and redefine the font properties in your stylesheet (see below):

```toml
[extra]
font_stylesheets = ["/fonts/fonts.css"]
```

```scss
:root {
  --font-display: "Inter Display", sans-serif;
  --font-sans: "Inter", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
```

### Navigation

```toml
[[extra.nav_links]]
name = "Docs"
url = "/docs/"

[[extra.nav_links]]
name = "Learn"               # an entry with children becomes a dropdown
[[extra.nav_links.children]]
name = "Getting started"
url = "/docs/getting-started/"
[[extra.nav_links.children]]
name = "Changelog"
url = "https://github.com/you/acme/releases"
external = true              # adds rel="noopener" and a small arrow
```

A link is highlighted when the current path starts with its URL; a dropdown is highlighted when
one of its children is.

### Home page

```toml
[extra.home]
title = "A headline for the hero."    # default: config.title (HTML allowed)
lead = "One or two sentences."        # default: config.description (HTML allowed)
effect = "julia"                      # "julia", "plasma" or "none"
install = "curl -fsSL https://example.com/install.sh | sh"   # install line with Copy button

[[extra.home.actions]]
text = "Get started"
url = "/docs/"
primary = true                        # filled button
[[extra.home.actions]]
text = "Read the design notes"
url = "/design/"

cards_label = "Components"            # mono label in the left rail
[[extra.home.cards]]                  # 1, 2 or 3+ cards per row adapt
name = "acme"                         # large coloured name
icon = """<svg …></svg>"""            # optional, shown before the name
title = "The command-line tool"
description = "What it does."
stat = "40 ms"                        # optional figure in the accent
stat_label = "median query"
url = "/docs/"                        # makes the whole card a link
more = "Read the docs"                # link text (default "Learn more")
accent = "#94e2d5"                    # optional colour for this card only

[extra.home.statement]                # shown if quote or body is set
label = "Why it exists"
quote = "A sentence worth setting large."
body = "A paragraph that explains it."
link_text = "Read more"
link_url = "/design/"

posts_label = "Writing"               # recent posts from extra.blog_section
posts_count = 4
posts_more = "All writing"

faq_label = "Questions, answered"
[[extra.home.faq]]
question = "Is it open source?"
answer = "Yes. HTML is allowed here."
```

Markdown in `content/_index.md`, if any, appears as a section after the hero, labelled with
`extra.label` from that file's front matter (default "About").

### Footer

```toml
[extra.footer]
about = "Acme is a fast log explorer. Read the [docs](/docs/)."   # Markdown; default: config.description
note = "MIT licensed"        # HTML, shown after the copyright
breadcrumb = true            # the "You are here" trail
plasma = true                # the WebGL plasma

[[extra.footer.links]]
title = "Project"
[[extra.footer.links.links]]
text = "GitHub"
url = "https://github.com/you/acme"
external = true
icon = "github"              # optional: "github", "x", "chat" or "rss"
```

Links inside `about` are Markdown and are not rewritten against `base_url`, so write them as the
site will serve them.

### Pages and posts

Front matter for `page.html`:

```toml
+++
title = "Design notes"
description = "Used for meta tags, and as the lead on undated pages."
date = 2026-10-02            # dated pages show the date and reading time under the headline
[extra]
eyebrow = "Design"           # small label above the headline (default: the parent section's title)
headline = "Read in place, index on demand."   # replaces the title on the page
lead = "A paragraph under the headline."
author = "Ada"
category = "Release"         # chip and filter on the section index
toc = true                   # set false to hide "On this page"
back_url = "/"               # the button under the article
back_text = "Back home"
+++
```

Without `back_url`, a page in a section links back to it ("All posts" for dated pages), and a
top-level page links to the home page. The "On this page" list appears when a page has at least
two headings.

### Sections

Front matter for `section.html`:

```toml
+++
title = "Blog"
description = "Shown under the title."
sort_by = "date"
paginate_by = 10             # optional; adds Newer / Older buttons
generate_feeds = true        # Feed link to this section's feed
[extra]
subtitle = "Markdown, shown instead of description."
more = "Read the post"       # link text on each row (default "Read")
site_feed = true             # link the site-wide feed instead
+++
```

Rows with neither a date nor a category (a docs section, say) use the full width.

## Your own logo and colours

Two partials are meant to be replaced. Create a file with the same name under your site's
`templates/partials/` and Zola uses yours instead.

| Partial | Default | What it's for |
|---|---|---|
| `brand-lockup.html` | `brand-mark.html`, then `brand` as text | The logo in the header and footer. An inline `<svg class="brand-lockup__svg">` is sized to the text height. |
| `brand-mark.html` | empty | A small mark shown before the text. Coloured with the accent; the slot collapses when empty. |

The accent can be set in `config.toml` with `extra.accent` and `extra.accent_light`, which the
theme writes into a small `<style>` block. For anything more, create `sass/main.scss` in your site.
It replaces the theme's file of the same name, so import the theme's stylesheet first and redefine
custom properties after it:

```scss
@import "../themes/vellum/sass/main";

:root {
  --accent: #fe640b;          // one colour for both schemes
}
```

To use a different accent per scheme, set `--accent-dark` and `--accent-light` instead of
`--accent`. The background effects read their three colours from `--fx-1`, `--fx-2` and `--fx-3`
(two cool tones and the accent by default); the neutrals are `--bg`, `--surface`, `--border`,
`--text`, `--muted` and `--heading`, defined for each scheme in `sass/vellum/_tokens.scss`.

## License

[MIT](LICENSE)
