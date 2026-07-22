/* commons.mjs — shared helpers for searching and fetching Wikimedia Commons.
   Attribution is read from the Commons API at download time, never hand-written. */

const API = "https://commons.wikimedia.org/w/api.php";
const UA  = "HealthSystemsTeachingDashboard/1.0 (educational use; contact: course tutor)";

const FREE = [
  /^cc0/i, /^public domain/i, /^pd/i,
  /^cc[- ]by[- ]sa/i, /^cc[- ]by/i
];

const sleep = ms => new Promise(r => setTimeout(r, ms));

/* Commons rate-limits hard. Serialise every call behind one queue with a fixed
   gap and back off on 429 rather than dropping the result. There is deliberately
   no `origin=*`: that forces anonymous CORS mode, whose limits are far tighter,
   and we are not a browser.
   The queue must survive a failed call, so `chain` is advanced by a swallowed
   copy — one bad title cannot poison every request behind it. */
let chain = Promise.resolve();
const GAP = 300;

export function api(params){
  const result = chain.then(async () => {
    await sleep(GAP);
    const url = API + "?" + new URLSearchParams({format:"json", ...params});
    for(let attempt = 0; attempt < 5; attempt++){
      const r = await fetch(url, {headers:{"User-Agent":UA}});
      if(r.status === 429 || r.status === 503){
        const wait = 2000 * Math.pow(2, attempt);
        console.error(`  rate limited (${r.status}) — waiting ${wait}ms`);
        await sleep(wait);
        continue;
      }
      if(!r.ok) throw new Error(`Commons API ${r.status} for ${JSON.stringify(params)}`);
      return r.json();
    }
    throw new Error(`Commons API gave up after retries for ${JSON.stringify(params)}`);
  });
  chain = result.catch(() => {});
  return result;
}

/* Full-text search restricted to the File namespace. */
export async function search(query, limit = 10){
  const j = await api({action:"query", list:"search",
    srsearch:`${query} filetype:bitmap|drawing`, srnamespace:"6", srlimit:String(limit)});
  return (j.query?.search || []).map(s => s.title);
}

const clean = v => (v || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

function shape(page, title){
  const ii = page?.imageinfo?.[0];
  if(!ii) return null;
  const m = ii.extmetadata || {};
  const val = k => clean(m[k]?.value);
  const licence = val("LicenseShortName") || val("License");
  return {
    title: title || page.title,
    mime: ii.mime,
    width: ii.width, height: ii.height,
    url: ii.thumburl || ii.url,
    descUrl: ii.descriptionurl,
    licence,
    free: FREE.some(re => re.test(licence)),
    artist: val("Artist"),
    credit: val("Credit"),
    description: val("ImageDescription").slice(0, 400),
  };
}

/* One API call for up to 50 titles — the difference between 200 requests
   and 5, which is the whole reason the first run hit the rate limiter. */
export async function infoMany(titles, width = 1400){
  const out = [];
  for(let i = 0; i < titles.length; i += 40){
    const batch = titles.slice(i, i + 40);
    const j = await api({action:"query", titles:batch.join("|"), prop:"imageinfo",
      iiprop:"url|extmetadata|size|mime", iiurlwidth:String(width)});
    const pages = Object.values(j.query?.pages || {});
    pages.forEach(p => { const s = shape(p); if(s) out.push(s); });
  }
  return out;
}

export async function info(title, width = 1400){
  const [one] = await infoMany([title], width);
  return one || null;
}

/* The credit string that travels with the image, in the same shape the
   paediatrics dashboard uses: Author, Licence, via Wikimedia Commons (URL). */
export function creditString(i){
  const who = i.artist || i.credit || "Unknown author";
  return `${who}, ${i.licence}, via Wikimedia Commons (${i.descUrl})`;
}
