/* explore.mjs — search Commons for each figure slot and print free candidates.
   Run: node scripts/explore.mjs  (writes scripts/candidates.json) */
import { search, infoMany, creditString } from "./commons.mjs";
import { writeFileSync } from "node:fs";

const SLOTS = {
  "who-org":           ["World Health Organization headquarters Geneva"],
  "determinants":      ["Dahlgren Whitehead determinants of health", "social determinants of health diagram"],
  "marmot-gradient":   ["Michael Marmot", "social gradient health inequality chart"],
  "life-expectancy":   ["life expectancy world map", "life expectancy vs health spending"],
  "daly":              ["disability adjusted life year diagram", "DALY burden of disease"],
  "vaccination":       ["child vaccination immunization clinic", "immunization programme"],
  "alma-ata":          ["Alma Ata declaration 1978", "Alma-Ata conference primary health care"],
  "ottawa":            ["Ottawa Charter health promotion", "health promotion logo"],
  "building-blocks":   ["WHO health system building blocks", "health systems framework diagram"],
  "uhc-cube":          ["universal health coverage cube", "universal health coverage diagram"],
  "chw":               ["community health worker", "village health volunteer Thailand"],
  "essential-meds":    ["essential medicines pharmacy shelves", "WHO model list of essential medicines"],
  "swiss-cheese":      ["Swiss cheese model accident causation"],
  "donabedian":        ["Avedis Donabedian", "structure process outcome quality"],
  "equity-equality":   ["equality equity illustration", "equity versus equality graphic"],
  "bismarck":          ["Otto von Bismarck portrait"],
  "beveridge":         ["William Beveridge"],
  "nhs":               ["National Health Service hospital United Kingdom", "NHS hospital building"],
  "health-spending":   ["health expenditure share of GDP chart", "health spending per capita chart"],
  "cea-plane":         ["cost effectiveness plane", "cost effectiveness analysis diagram"],
  "epi-transition":    ["epidemiological transition", "cause of death transition chart"],
  "thai-health":       ["hospital Thailand", "Ministry of Public Health Thailand"],
  "referral-pyramid":  ["levels of health care pyramid", "health care referral system diagram"],
  "hospital-beds":     ["hospital ward beds", "intensive care unit ward"]
};

const out = {};
for(const [slot, queries] of Object.entries(SLOTS)){
  const titles = [];
  for(const q of queries){
    try { (await search(q, 10)).forEach(t => titles.includes(t) || titles.push(t)); }
    catch(e){ console.error(`  search failed: ${q} — ${e.message}`); }
  }
  let infos = [];
  try { infos = await infoMany(titles); }
  catch(e){ console.error(`  info failed for ${slot} — ${e.message}`); }

  const cands = infos
    .filter(i => i.free && /^image\/(jpeg|png|gif|svg)/.test(i.mime || ""))
    .map(i => ({title:i.title, licence:i.licence, w:i.width, h:i.height,
                desc:i.description.slice(0,110), credit:creditString(i), url:i.url}));
  out[slot] = cands;
  console.log(`\n### ${slot}  (${cands.length} free of ${infos.length})`);
  cands.slice(0, 8).forEach((c,n)=> console.log(`  [${n}] ${c.title}\n      ${c.licence} · ${c.w}x${c.h} · ${c.desc}`));
}
writeFileSync(new URL("./candidates.json", import.meta.url), JSON.stringify(out, null, 2));
console.log("\nWritten scripts/candidates.json");
