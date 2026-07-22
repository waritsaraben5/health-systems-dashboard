/* explore2.mjs — targeted second pass.
   Pass 1 showed full-text search is noisy, so this does two things instead:
   verify a hand-picked list of exact titles, and mine Our World in Data, whose
   Commons uploads are consistently CC BY 3.0 and are exactly the charts this
   course needs. Run: node scripts/explore2.mjs */
import { search, infoMany, creditString } from "./commons.mjs";
import { writeFileSync } from "node:fs";

/* Exact titles picked by eye from pass 1 — verified here, not trusted. */
const EXACT = [
  "File:World Health Organization Headquarters and Flag.jpg",
  "File:The WHO Health Systems Framework.jpg",
  "File:Swiss cheese model of accident causation.png",
  "File:VillagehealthvolunteersfromLAWAproject.jpg",
  "File:William-Henry-Beveridge-1st-Baron-Beveridge.jpg",
  "File:Otto von Bismarck portrait by Lwoff-Parlaghy.jpg",
  "File:Cost effectiveness plane - Dr Piyush Kumar.png",
  "File:Siriraj Hospital-Pano.jpg",
  "File:Entrance of Ministry of Public Health.jpg",
  "File:Intensivstation (01) 2007-03-03.jpg",
  "File:Determinants of health model ID.svg",
  "File:Community Health Workers (5762479865).jpg",
  "File:Norfolk and Norwich University Hospital NHS Trust - geograph.org.uk - 1301877.jpg",
  "File:The-Changing-Disease-Scape-in-the-Third-Epidemiological-Transition-ijerph-07-00675f2.jpg",
];

const QUERIES = {
  owid_spend:    "OWID health expenditure",
  owid_le:       "OWID life expectancy",
  owid_uhc:      "OWID universal health coverage",
  owid_oop:      "OWID out-of-pocket expenditure",
  owid_child:    "OWID child mortality",
  owid_doctors:  "OWID physicians per",
  almaata:       "Alma-Ata 1978 primary health care conference",
  ottawa:        "Ottawa Charter for Health Promotion",
  marmot:        "Michael Marmot",
  vaccination:   "child receiving vaccination health centre",
  pharmacy:      "pharmacy medicine shelves dispensary",
  daly:          "disability adjusted life years map",
};

const out = {};

console.log("=== exact titles ===");
const exact = await infoMany(EXACT);
exact.forEach(i => {
  console.log(`${i.free ? "OK  " : "NO  "} ${i.licence.padEnd(16)} ${i.width}x${i.height}  ${i.title}`);
});
const missing = EXACT.filter(t => !exact.some(i => i.title === t));
missing.forEach(t => console.log(`MISSING  ${t}`));
out._exact = exact.filter(i => i.free).map(i => ({
  title:i.title, licence:i.licence, w:i.width, h:i.height,
  desc:i.description.slice(0,140), credit:creditString(i), url:i.url}));

for(const [slot, q] of Object.entries(QUERIES)){
  let titles = [];
  try { titles = await search(q, 12); } catch(e){ console.error(`  search failed: ${q} — ${e.message}`); }
  let infos = [];
  try { infos = await infoMany(titles); } catch(e){ console.error(`  info failed: ${slot} — ${e.message}`); }
  const cands = infos.filter(i => i.free).map(i => ({
    title:i.title, licence:i.licence, w:i.width, h:i.height,
    desc:i.description.slice(0,120), credit:creditString(i), url:i.url}));
  out[slot] = cands;
  console.log(`\n### ${slot} — "${q}"  (${cands.length} free of ${infos.length})`);
  cands.slice(0,10).forEach((c,n)=> console.log(`  [${n}] ${c.title}\n      ${c.licence} · ${c.w}x${c.h} · ${c.desc}`));
}

writeFileSync(new URL("./candidates2.json", import.meta.url), JSON.stringify(out, null, 2));
console.log("\nWritten scripts/candidates2.json");
