# Health Systems Teaching Dashboard

A single-file lecture and classroom tool for **Medical Year 1**, built on the same
architecture as the paediatrics dashboard. Open `health-systems-dashboard.html` in any
browser — no server, no build step, no install, no network needed after first load.

## What it contains

- **27 lecture topics** across five modules — foundations, the anatomy of a system,
  money, performance, and models of the world. Each runs from definition through
  mechanism to the trade-off it creates, with comparison tables and exam pearls.
- **16 country files** — UK, Germany, France, Netherlands, Sweden, Switzerland, Canada,
  USA, Japan, Taiwan, Singapore, Australia, Thailand, Cuba, Brazil, Rwanda. Each carries
  eight headline indicators, three sections of mechanism, explicit strengths and
  weaknesses, and a **debate ammunition** block: best line of attack, best line of
  defence, killer statistic.
- **Mini lectures** — every topic and every country has an auto-generated slide deck in
  the right-hand rail, built from that entry's own content. Press **P** to present.
- **Three classroom activities** (see below).
- **Facilitator guide and assessment prompts** under Classroom.

## The three classroom activities

**The Great Health System Debate** — 12 motions, an 11-phase format with a live clock,
country assignment by lot, and a seven-criterion judging scorecard (access, quality,
cost, equity, choice, evidence, rebuttal — 70 points) that computes the winner as you
type. Ends with the debrief questions that carry the actual learning.

**Build-a-System Simulator** — students set total spending as a share of GDP, population
covered, out-of-pocket share, financing source, provider payment method, gatekeeping, and
the split of the budget across six categories. The engine returns access, quality, equity,
financial protection, efficiency and responsiveness, plus a list of *consequences* written
to name the specific failure each setting produces. Presets for the UK, USA and Thailand.

The engine is deliberately opinionated and reproduces the findings taught in the modules —
Thailand scores high on efficiency and equity, the USA high on quality and responsiveness
and near-zero on efficiency, Singapore poorly on risk pooling. It is a teaching device,
not a model: treat its numbers as arguments to be challenged, which is the point.

**Who Pays?** — six patients (appendicectomy, hip replacement, a year of type 1 diabetes,
HER2-positive breast cancer, motorcycle trauma with ICU, antenatal care and delivery) run
through all 16 countries: what the patient pays, how long they wait, and one note that
explains why. Insulin and hip replacement produce the sharpest reactions in a lecture
theatre.

## Images

Figures live in `assets/` and are referenced by **relative path**, so the folder works from
a USB stick or a zip with no network. Not every topic has a figure; those that do not read
fine without one.

Each figure appears **in the reading text and in the slide deck**. Layout is chosen from
the image's own dimensions: anything taller than it is wide floats to the right of the
prose and the text wraps around it (the Beveridge and Bismarck portraits, WHO
headquarters, the epidemiological transition chart); everything wider — maps, scatter
plots, the building blocks diagram — runs full width, because a map at 270px is
unreadable. On a narrow screen every figure goes full width. In the deck, figures always
get a slide of their own.

Every image comes from Wikimedia Commons under a free licence — public domain, CC0, CC BY
or CC BY-SA. Nothing is downloaded unless the Commons API reports a free licence, and
**attribution is read from that same API response, never typed by hand**, so the credit
cannot drift from what the file actually requires. Credits appear under each figure, on an
automatic credits slide at the end of each deck, and in
[IMAGE_CREDITS.md](IMAGE_CREDITS.md).

**CC BY and CC BY-SA require attribution to travel with the work.** If you redistribute
this folder or the images in it, keep `IMAGE_CREDITS.md` with them.

Unlike the paediatrics dashboard there are no identifiable patients here — the figures are
charts, diagrams, buildings, historical portraits and public health workers — so nothing
had to be withheld on privacy grounds.

### Re-fetching or adding an image

```
node scripts/fetch-images.mjs
```

Edit the manifest in [scripts/figures.mjs](scripts/figures.mjs) — `slot` is the entry id,
`after` must match a section heading of that entry **exactly**, and `commons` is the exact
Commons title. The script verifies the licence, downloads a 1400px render into `assets/`,
then regenerates `scripts/figures-block.js` and `IMAGE_CREDITS.md`. Paste the regenerated
block over the `FIGURES` object in the dashboard.

If `after` does not match a heading, the figure is appended at the end of the deck and a
warning is logged to the browser console — it is never silently dropped. A missing or
misnamed file renders an orange slot naming the file it expected, so a broken path is
visible in rehearsal rather than during the lecture.

To hunt for new candidates, `scripts/explore.mjs` and `scripts/explore2.mjs` search Commons
and print only the freely licensed hits. Note that Commons rate-limits aggressively; all
three scripts throttle and back off, and a full run takes several minutes.

## Running a session

There is a three-hour plan under **Classroom → How to Run the Session**, including
suggested debate pairings (UK vs USA, Germany vs Canada, Singapore vs Thailand,
Cuba vs Switzerland, Netherlands vs Sweden, Rwanda vs USA) and the one rule that makes
the debate work: **every team must open by conceding a real weakness of its own system.**

## Keyboard

| Key | Action |
|---|---|
| `P` | Present the current deck full screen |
| `F` | Toggle true browser full screen |
| `→` `space` / `←` | Next / previous slide |
| `Home` / `End` | First / last slide |
| `Esc` | Exit presenter |
| `/` | Focus search |
| `→` `←` (outside presenter) | Next / previous entry |

Click any slide in the rail to present from it. Click the left quarter of the screen to
go back. On a narrow screen the rail hides behind the **Lecture** button and the sidebar
behind **Menu**.

## Language

English throughout, with the Thai terms from the source lecture carried inline in
brackets — สุขภาพ, ประสิทธิผล, ประสิทธิภาพ, ความเป็นธรรม, การสาธารณสุขมูลฐาน, บัตรทอง — so
students can map the English literature onto the Thai curriculum they are examined on.

## About the numbers

Country indicators are approximate, drawn from OECD *Health at a Glance*, the WHO Global
Health Observatory and World Bank series for roughly **2021–2023**, rounded for teaching.
Costs in *Who Pays?* are indicative order-of-magnitude figures in local currency, not
quotations, and waiting times are typical reported experience rather than published
targets — the gap between those two is itself worth a discussion.

**These figures are teaching material, not citations.** Check the current source before a
student quotes one in an assessment. Every country file carries this warning at the foot.

## Source material

Built from the PDFs in this folder:

| Source | Used for |
|---|---|
| `ระบบสุขภาพ.pdf` | The lecture spine — concepts, resources, management, the four outcome criteria, CEA/CUA/CBA |
| `IFMSA_Program_Health-Systems.pdf` | WHO six building blocks, UHC, the student-advocacy framing |
| `health system.pdf` (OECD WP 769) | The six institutional clusters, DEA efficiency findings, the within- vs between-group result |
| `hand book of health care delivery.pdf` | Delivery mechanics: insurance, primary care, ED, long-term care, quality |
| `hpr ottawa_charter.pdf` | Health promotion — five action areas, three strategies |
| `V16_Health-at-a-glance-TH_book-1.pdf` | Thai system performance context |
| `a-framework-for-teaching…pdf` | IHI knowledge domains behind the quality and improvement topic |

## Layout

```
health-systems-dashboard.html   the whole application
index.html                      redirect to the dashboard
assets/                         figures, referenced by relative path
IMAGE_CREDITS.md                attribution for every image
README.md                       this file
scripts/
    commons.mjs                 Commons API helpers (throttled, backs off on 429)
    figures.mjs                 the figure manifest — edit this to add an image
    fetch-images.mjs            verify licence, download, regenerate credits
    explore.mjs, explore2.mjs   search Commons for new candidates
*.pdf                           the source material
```

Everything is relative and self-contained, so the folder works from a USB stick, a zip,
or a hospital desktop with no network. The only external request is a Google Fonts
stylesheet; without it the dashboard falls back to system fonts and works normally.
