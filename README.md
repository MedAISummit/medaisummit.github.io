# MedAI Summit archive

This is the static site that keeps the record of the MedAI Summit, our annual event
on artificial intelligence in medicine. It shows every edition, its speakers and its
talks, and it grows by one entry each year.

I built it as a plain static site on purpose. It has no backend, no database and no
server to run. GitHub Pages hosts it for free, and a push to `main` deploys it.

Since December 2026 it is also the only site. The event website that handled
registration, accounts and payments ran on a single rented host, that host went away
on 19 December 2026, and it is not being rebuilt until the next summit. Both
`medaisummit.ir` and `medaisummit.org` now redirect here at Cloudflare's edge, with a
302 rather than a 301 so the real sites can take their addresses back.

Live at https://medaisummit.github.io

## Adding a new year

Everything a year needs lives in one file: `src/data/editions.ts`. To add an edition,
append an entry to the `editions` array with its title, dates, format, stats, the
discipline breakdown, the countries and the speaker lineup. That is the only edit
required. The home page, the timeline, the archive list and the edition's own page
are all generated from that data, so nothing else has to change.

Three fields on a speaker are optional, because not every one of them gets recorded
and an invented value is worse than a missing one:

- `affiliation` is left out when none was recorded, and no chip is drawn.
- `talk` is the English talk title. Without it the speaker still appears in the
  edition's list but gets no talk page, because a page with a blank heading is worse
  than no page.
- `slug` sets the talk page URL. Set it whenever the name is not written in Latin
  letters, because a slug derived from Persian letters comes out empty. Use the
  spelling the summit itself used, never a new transliteration.

Leave `disciplines` empty when no survey was run. The chart section hides itself.

If you have speaker photos or other assets, drop them into `public/` and reference
them by path.

## Running it locally

```bash
npm install
npm run dev      # local dev server
npm run build    # static build into dist/
npm run preview  # serve the built site
npm run check    # type and template checks
```

## How it deploys

The workflow in `.github/workflows/deploy.yml` checks, tests and builds the site
with Astro on every push to `main`, then publishes the result to GitHub Pages.

One repository setting is required once, because only a repo admin can set it: open
Settings, then Pages, and under "Build and deployment" set the source to GitHub
Actions. The workflow also asks for this through `configure-pages`, but an existing
branch source has to be switched by hand. After it is set, every push deploys on its
own, and the built-in Jekyll build stops running. To publish without a new push, open
the Actions tab and run "Deploy to GitHub Pages" from there.

## Certificate verification

490 certificates were issued for the 2026 summit, each printed with a QR code
pointing at `medaisummit.ir/verify` or `medaisummit.org/verify`. Those used to be
answered by a database behind rate limiting. They are answered here now, by
`/verify` and `/fa/verify`, with no server involved.

**An id alone opens nothing.** A certificate id is six characters, so the whole id
space is about 17.8 million values and a graphics card walks through it in minutes.
Records that an id could open by itself would therefore be a published list of
everyone who attended, kept forever in a public repository. So the file name a record
lives at and the key that decrypts it are both derived from the id **and** the
recipient name together. Whoever holds the certificate has both, printed on it. Every
record is padded to the same length, so no file's size hints at which script a name
is written in, and no record carries an email address, a phone number, a username or
a file path.

What that does not stop, stated plainly: somebody who already knows one specific name
can confirm whether that person holds a certificate, by sweeping the id space against
that name. It costs hours of dedicated computation per name and answers yes or no.
The list of names itself stays out of reach.

The encrypted records are committed under `public/v/`. To rebuild them you need the
certificate registry, which holds every recipient's name and so is kept outside this
repository:

```bash
node --experimental-strip-types scripts/build-verify-records.mjs <registry.json>
node --experimental-strip-types scripts/build-verify-records.mjs <registry.json> --write
node --experimental-strip-types scripts/check-verify-records.mjs <registry.json>
```

The first command is a dry run. The third is the one that matters before pushing: it
proves every certificate opens under every accepted spelling, that a wrong name opens
nothing, that no record is reachable from an id alone, and that every file is the
same size. Run it, read it, and only then push.

The registry is the `certificates` table from both site databases, merged. The
English site's backups are only ever written in pg_dump's custom format, which needs
`deploy/scripts/pgdump-read.mjs` in the main repository to read without a Postgres
client installed.

## Layout

- `src/data/` holds the editions data and the site settings.
- `src/components/` has the timeline, cards, stat band and discipline bars.
- `src/pages/` has the home, editions archive, per-edition, about and verify pages.
- `src/lib/` has the certificate id and name normalisers and the record crypto, shared
  between the build script and the browser so the two cannot drift apart.
- `scripts/` builds and checks the encrypted certificate records.
- `public/v/` holds those records, one file per accepted spelling.
- `src/styles/global.css` is the design system (tokens, type, light and dark theme).

## Notes

The design is deliberately its own thing, warmer and more editorial than the main
event app. Speaker names are shown in English and Persian. The site works without
JavaScript; the small scripts only add the theme toggle, the mobile menu and a
scroll reveal.
