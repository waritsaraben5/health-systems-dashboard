/* figures.mjs — the curated figure manifest.
   `slot` is the entry id in the dashboard. `after` must match a section heading
   of that entry exactly; omit it to place the figure straight after the title
   slide. `file` is the local name written into assets/.
   Captions are written here; credit strings come from the Commons API at
   download time and are never hand-written. */

export const FIGURES = [
/* ---- Module 1 · Foundations ---- */
{slot:"health-concept", after:"The WHO definition",
 commons:"File:World Health Organization Headquarters and Flag.jpg", file:"who_headquarters.jpg",
 alt:"The World Health Organization headquarters building in Geneva with its flag",
 caption:"WHO headquarters, Geneva. The 1948 constitution drafted here defines health as complete physical, mental and social well-being — a definition never amended since."},

{slot:"determinants", after:"The social gradient",
 commons:"File:Michael Marmot.jpg", file:"marmot.jpg",
 alt:"Portrait photograph of Sir Michael Marmot speaking at a conference",
 caption:"Sir Michael Marmot. The Whitehall studies he led found mortality rising stepwise with each drop in civil service grade — among people who all had healthcare and none of whom were poor."},

{slot:"measuring-health", after:"The core indicators",
 commons:"File:Life expectancy by world region since 1770, OWID.svg", file:"life_expectancy_regions.png",
 alt:"Line chart of life expectancy by world region from 1770 to 2023, all regions rising",
 caption:"Life expectancy by world region, 1770–2023. The workhorse indicator of cross-country comparison — available everywhere, correlated with most other health measures, and silent about morbidity."},

{slot:"phc", after:"Alma-Ata 1978",
 commons:"File:International conference on Primary Health Care - Conferencia Internacional sobre Atención Primaria de Salud - Almaty -1978.jpg",
 file:"alma_ata_1978.jpg",
 alt:"Delegates seated at the International Conference on Primary Health Care, Alma-Ata, 1978",
 caption:"The International Conference on Primary Health Care, Alma-Ata, 1978. It produced the declaration that defined PHC and the goal of Health for All by the year 2000."},

{slot:"phc", after:"Why PHC-led systems perform better",
 commons:"File:VillagehealthvolunteersfromLAWAproject.jpg", file:"thai_village_health_volunteers.jpg",
 alt:"Thai village health volunteers teaching a group of children",
 caption:"Thai village health volunteers (อสม.) teaching children about liver fluke infection. Roughly a million volunteers make this one of the largest surviving Alma-Ata community participation schemes in the world."},

/* ---- Module 2 · Anatomy ---- */
{slot:"building-blocks", after:"The framework",
 commons:"File:The WHO Health Systems Framework.jpg", file:"who_building_blocks.jpg",
 alt:"Diagram of the WHO health system framework showing six building blocks feeding into overall goals",
 caption:"The WHO health systems framework. Six building blocks on the left produce access, coverage, quality and safety, and then the four system goals on the right."},

{slot:"workforce", after:"Maldistribution",
 commons:"File:Physicians per 1000 people, World, 2020.svg", file:"physicians_per_1000_map.png",
 alt:"World map shading countries by number of medical doctors per 1,000 people",
 caption:"Medical doctors per 1,000 people. National averages conceal the gradient that matters: Thailand's Bangkok-to-Northeast difference is several-fold within this single shade."},

{slot:"levels-care", after:"Primary, secondary, tertiary",
 commons:"File:Intensivstation (01) 2007-03-03.jpg", file:"icu_ward.jpg",
 alt:"An intensive care unit with monitoring equipment around an occupied bed",
 caption:"Tertiary care: an intensive care unit. The most expensive bed in the system, and the one most often occupied by a problem that earlier care could have prevented."},

/* ---- Module 3 · Money ---- */
{slot:"financing-functions", after:"Revenue collection",
 commons:"File:Annual healthcare expenditure per capita, OWID.svg", file:"health_spending_per_capita_map.png",
 alt:"World map shading countries by annual health expenditure per person",
 caption:"Total health spending per person. Compare this map with the life expectancy chart: the relationship is real, strongly diminishing, and far weaker than the spending differences suggest."},

{slot:"financing-sources", after:"Reading a country by its OOP share",
 commons:"File:Share of Out-of-Pocket Expenditure on Healthcare, OWID.svg", file:"oop_share_map.png",
 alt:"World map shading countries by out-of-pocket spending as a share of total health expenditure",
 caption:"Out-of-pocket spending as a share of health expenditure — the fastest single diagnostic of financial protection. Below ~15%, catastrophic spending is rare; above ~30%, impoverishment through illness is common."},

{slot:"uhc", after:"SDG 3 and the targets",
 commons:"File:Universal health coverage index, Asia, 2019.svg", file:"uhc_index_asia.png",
 alt:"Map of Asia shaded by the universal health coverage service coverage index",
 caption:"The UHC service coverage index across Asia — a composite of 14 tracer interventions, and one of the two indicators tracking SDG target 3.8. The other is catastrophic health spending, which has been moving the wrong way."},

{slot:"econ-eval", after:"The ICER and the threshold",
 commons:"File:Cost effectiveness plane - Dr Piyush Kumar.png", file:"cost_effectiveness_plane.png",
 alt:"The cost-effectiveness plane: four quadrants of incremental cost against incremental effect",
 caption:"The cost-effectiveness plane. South-east is dominant — cheaper and more effective, fund it. North-west is dominated. The north-east quadrant is where the willingness-to-pay threshold does the actual deciding."},

/* ---- Module 4 · Performance ---- */
{slot:"efficiency", after:"Measuring system efficiency",
 commons:"File:Healthy life expectancy vs. Health expenditure per capita, OWID.svg", file:"hale_vs_spending.png",
 alt:"Scatter plot of healthy life expectancy against health expenditure per person, showing a steeply flattening curve",
 caption:"Healthy life expectancy against spending per person. The curve flattens hard: past a modest level of spending, more money buys very little more health — and the vertical scatter at any given spend is the efficiency gap."},

{slot:"quality", after:"Patient safety",
 commons:"File:Swiss cheese model of accident causation.png", file:"swiss_cheese_model.png",
 alt:"The Swiss cheese model: successive slices with holes, showing a hazard passing through aligned gaps",
 caption:"Reason's Swiss cheese model. Harm occurs when latent weaknesses in successive layers of defence line up. The consequence is a just culture: look for the holes, not for the individual."},

/* ---- Module 5 · Models ---- */
{slot:"four-models", after:"Beveridge",
 commons:"File:William-Henry-Beveridge-1st-Baron-Beveridge.jpg", file:"beveridge.jpg",
 alt:"Portrait photograph of William Beveridge",
 caption:"William Beveridge, whose 1942 report gave its name to tax-funded, publicly provided systems — the UK, Sweden, Spain, Cuba, and Thailand's UCS in financing terms."},

{slot:"four-models", after:"Bismarck",
 commons:"File:Otto von Bismarck portrait by Lwoff-Parlaghy.jpg", file:"bismarck.jpg",
 alt:"Painted portrait of Otto von Bismarck",
 caption:"Otto von Bismarck, who created the first national social health insurance in 1883 — a conservative measure intended to defuse socialism, and 65 years older than the model named after Beveridge."},

{slot:"thailand", after:"What works",
 commons:"File:Entrance of Ministry of Public Health.jpg", file:"thai_moph.jpg",
 alt:"The entrance to the Ministry of Public Health, Nonthaburi, Thailand",
 caption:"The Ministry of Public Health, Nonthaburi. Thailand built district hospitals and rural medical education first, and granted the universal entitlement in 2002 — infrastructure before entitlement."},

{slot:"challenges", after:"Ageing and the epidemiological transition",
 commons:"File:The-Changing-Disease-Scape-in-the-Third-Epidemiological-Transition-ijerph-07-00675f2.jpg",
 file:"epidemiological_transition.jpg",
 alt:"Charts showing changing patterns of mortality across the twentieth century",
 caption:"The epidemiological transition: mortality shifting from infectious and nutritional causes in the young to chronic degenerative disease in the old. Thailand is doing both at once."},

/* ---- Country files ---- */
{slot:"uk", after:"How it works",
 commons:"File:Norfolk and Norwich University Hospital NHS Trust - geograph.org.uk - 1301877.jpg",
 file:"nhs_hospital.jpg",
 alt:"Exterior of a modern NHS hospital building",
 caption:"An NHS hospital. No bills, no insurance card, no means test — and a waiting list set by a budget decided in Westminster."},

{slot:"thailand-country", after:"How it works",
 commons:"File:Siriraj Hospital-Pano.jpg", file:"siriraj_hospital.jpg",
 alt:"Panoramic view of Siriraj Hospital, Bangkok",
 caption:"Siriraj Hospital, Bangkok — Thailand's oldest and largest hospital. The tertiary apex of a system whose real achievement is at district level."},

{slot:"rwanda", after:"What it buys",
 commons:"File:Community Health Workers (5762479865).jpg", file:"community_health_workers.jpg",
 alt:"Community health workers standing together outside in a rural setting",
 caption:"Community health workers. Rwanda's 45,000 elected village volunteers — three per village — are why 85% insurance coverage on roughly $60 per person per year translates into actual care."},
];
