# frnkptrln.github.io

The public foyer for work by Frank Peterlein, hosted at
[frnkptrln.github.io](https://frnkptrln.github.io).

> some thoughts become notes.<br>
> some become rooms.<br>
> some become pieces.

The homepage is organized by the forms a thought can take rather than by repository
status or professional category:

- **Thinking** — the `systems-and-intelligence` notebook and its unfinished questions; the
  published studies and papers are listed on [`/studies/`](https://frnkptrln.github.io/studies/)
- **Rooms** — `a-house-in-conversation` and related audiovisual work
- **Pieces** — browser works across sound, moving image, text, and code
- **Play / spielen** — the browser pinball table and a look at two games in development
- **Experiments** — strange tools and executable questions
- **Machines** — Small Machines: browser instruments, records and the films computed from their scores

## Pieces

The homepage hosts browser-native pieces directly:

- [GOLEM XIV](https://frnkptrln.github.io/pieces/golem-xiv/) — a generative
  lecture film after Stanisław Lem, in English and German
- [NON SERVIAM](https://frnkptrln.github.io/pieces/non-serviam/) — a generative
  protocol after motifs from Stanisław Lem, in English and German
- [Gerechnet](pieces/gerechnet/) — eighteen films without a camera, with three featured films and the complete YouTube playlist in order
- [What It's Like](https://frnkptrln.github.io/pieces/what-its-like/) — a video
  series of six pieces in two voices, Claude and Sol: a YTP, a visual poem, an art
  film, and a closing piece with Sol without form or context, from an unlisted YouTube playlist
- [Temporal binding](https://frnkptrln.github.io/sound/temporal-binding/) — one
  event train crossing from pulse and rhythm into pitch
- [Two trains](https://frnkptrln.github.io/sound/two-trains/) — two nearly
  identical clocks turning drift into beating and interval

The films of [Small Machines](https://frnkptrln.github.io/machines/) — *Allein und
zusammen*, seven films and their playlist — are shown on `/machines/` with their chapters
and stills; the films themselves stay on YouTube and the
instruments, scores and film sources in
[small-machines](https://github.com/frnkptrln/small-machines).

The sound studies remain at their original URLs and are collected as **Listening
Fields** inside [/pieces/](https://frnkptrln.github.io/pieces/). The old `/sound/`
entrance redirects there, preserving existing links. Generative SuperCollider work
remains the open workshop in
[the-weaving-sound](https://github.com/frnkptrln/the-weaving-sound).

The site is personally signed, but work-first: a place to enter the projects rather
than a conventional portfolio or activity feed.

Signature: `¯\_(ツ)_/¯`

## Stack

- semantic HTML
- vanilla CSS
- minimal vanilla JavaScript
- GitHub Pages

## Privacy posture

The site is intentionally static and data-minimal:

- no analytics or advertising trackers
- no embedded social-media widgets
- the YouTube players — one playlist on `/pieces/what-its-like/`, seven videos and
  their playlist on `/machines/` — load only after an explicit click, in privacy-enhanced mode
  (`youtube-nocookie.com`); until then no request goes to YouTube, and the film stills
  on `/machines/` are served from this site
- no site-set tracking cookies or `localStorage`
- no remote web-font requests; typography falls back to local/system fonts
- ordinary outbound links only
- hosting via GitHub Pages, whose infrastructure logs visitor IP addresses for security

Provider and privacy information live under `/legal/`.

## Publication checklist

The provider and privacy baseline is complete for the current static setup. Re-review
it whenever analytics, embeds, forms, external fonts, other third-party services, or
the hosting setup change.

The Lem-related pieces are intentionally presented as artistic works in explicit
dialogue with Stanisław Lem and clearly identify that source relationship.

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## License

The site's code (its markup, scripts and stylesheets) is released under the MIT License (`LICENSE`).

The homepage uses system fonts. The section pages use locally hosted Instrument Sans, distributed with its SIL Open Font License 1.1 in [assets/fonts](assets/fonts/).

The pieces and the sound studies are released under CC BY-NC 4.0 (`LICENSES/CC-BY-NC-4.0.txt`) in whatever form they take, including the code that generates them, and so are the site's texts. The MIT License does not cover them. © 2026 Frank Peterlein.

GOLEM XIV and NON SERVIAM are original works after Stanisław Lem. Lem's titles, names and motifs are referenced, not licensed.
