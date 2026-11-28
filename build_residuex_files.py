"""
Builds the ResidueX research folder (Mahi's part).
Run:  python build_residuex_files.py

verified = Y: figure seen in the official source text
verified = N: news/secondary/company-reported/unconfirmed date
"""

import csv
import os

BASE = "residuex-research"
os.makedirs(os.path.join(BASE, "03_public_data"), exist_ok=True)


def write_text(path, text):
    with open(os.path.join(BASE, path), "w", encoding="utf-8") as f:
        f.write(text.strip() + "\n")


def write_csv(path, header, rows):
    with open(os.path.join(BASE, path), "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(header)
        w.writerows(rows)


# ---------------------------------------------------------------- 01 SOURCE REGISTER
CEEW25 = "https://www.ceew.in/node/4668"
PIB23 = "https://pib.gov.in/PressReleasePage.aspx?PRID=1960891"
CAQM23 = "https://caqm.nic.in/WriteReadData/LINKS/26092023fa97f846-8cf5-4488-acb3-13ca53af55ac.pdf"
LS1592 = "https://eparlib.sansad.in/bitstream/123456789/2998167/1/AU1592_zf34Ss.pdf"
BS_FIRES = "https://www.business-standard.com/india-news/punjab-records-283-stubble-burning-cases-highest-single-day-spike-125102901599_1.html"
TRIB_FIRES = "https://www.tribuneindia.com/news/punjab/ahead-of-paddy-harvest-punjab-gears-up-to-curb-farm-fires/"
INDIATV = "https://www.indiatvnews.com/news/india/punjab-records-1152-stubble-burning-incidents-on-diwali-highest-single-day-spike-this-season-latest-updates-2026-11-09-1058994"
CEEW_PR = "https://www.ceew.in/press-releases/punjab-farmers-need-timely-nudges-not-just-awareness-stop-stubble-burning-ceew-study"
CEEW24 = "https://www.ceew.in/node/3892"
CEEW_4914 = "https://www.ceew.in/node/4914"
CEEW_2785 = "https://www.ceew.in/node/2785"
TRIB_MON = "https://www.tribuneindia.com/news/comment/monetise-paddy-straw/"
TRIB_169 = "https://www.tribuneindia.com/news/punjab/no-hike-in-paddy-stubble-price-by-biomass-plants"
CEEW_EXSITU = "https://www.ceew.in/publications/ex-situ-crop-residue-management-scalable-solution-for-paddy-stubble-burning"
CEEW_STORE = "https://www.ceew.in/publications/how-can-india-make-biomass-collection-storage-and-supply-chain-effective-with-paddy-straw-storage-solutions"
CEEW_BLOG700 = "https://www.ceew.in/blogs/why-stubble-burning-continues-punjab-%E2%80%94-perspectives-ground"
SCROLL = "https://scroll.in/article/1013167/scroll_in"
BS_HARYANA = "https://www.business-standard.com/amp/industry/agriculture/only-7-of-haryana-farmers-who-bale-paddy-straw-get-paid-by-buyers-ceew-126102801222_1.html"
HT_BURNT = "https://www.pressreader.com/india/hindustan-times-patiala/20221122/281586654597938"
TRIB_SANGRUR = "https://www.tribuneindia.com/news/heart-of-punjab/heart-of-punjab-state-reports-54-drop-in-stubble-burning-tarn-taran-overtakes-sangrur/amp"
CEEW21 = "https://www.ceew.in/sites/default/files/ceew-study-on-paddy-stubble-burning-in-punjab-and-how-to-solve-challenges-with-solutions.pdf"
PAU_THESIS = "https://krishikosh.egranth.ac.in/server/api/core/bitstreams/a908cb31-c4f8-4beb-87c9-396a513d11ae/content"
KVK_SANGRUR = "https://kvksangrur.com/district-profile/"
ICAR_WINDOW = "https://epubs.icar.org.in/index.php/IJAgS/article/download/161856/64876/513252"

register_header = [
    "id",
    "statistic",
    "value",
    "year",
    "geography",
    "unit",
    "source_name",
    "source_link",
    "verified",
    "caveat",
]

register = [
    ["S01", "CRM package rental (machine + fuelled tractor + driver)", "~2000", "2025", "Punjab", "INR per acre", "CEEW 2025: Custom Hiring Centres for Better CRM", CEEW25, "Y", "Approximate figure; all-inclusive package"],
    ["S02", "Renting only the CRM machine (CHC earnings)", "200-250 (about 275 per acre)", "2025", "Punjab", "INR per hour", "CEEW 2025", CEEW25, "Y", "Machine only, no tractor"],
    ["S03", "CHC earnings from packaged CRM service", "2000-2500", "2025", "Punjab", "INR per acre", "CEEW 2025", CEEW25, "Y", "Upper range is what CHCs can earn, not a guaranteed farmer price"],
    ["S04", "CHCs offering CRM as a packaged service", "~39 govt; ~50 private", "2025", "Punjab", "percent of CHCs", "CEEW 2025 (Figure ES1)", CEEW25, "Y", "Two separate percentages; never add them"],
    ["S05", "CHCs established 2018-2024", "over 40000", "2024", "India (CRM scheme states)", "count", "CEEW 2025", CEEW25, "Y", "Check geography wording on the page"],
    ["S06", "CRM machines given to farmers; CHCs established", "over 3.24 lakh machines; over 42000 CHCs", "2025", "States under CRM scheme (not Punjab only)", "count", "Lok Sabha Unstarred Q1592, 29 Jul 2025", LS1592, "Y", "National scheme figure"],
    ["S07", "Average rental, Super/Happy/Smart Seeder", "~2500", "2025", "States under CRM scheme", "INR per acre", "Lok Sabha Unstarred Q1592, 29 Jul 2025", LS1592, "Y", "For wheat sowing; ministry says close to cost of sowing after burning"],
    ["S08", "Super seeder rental by farmers/groups vs govt-recommended rate", "2000-3000 vs 1600-2000", "Unconfirmed", "Punjab (Malwa)", "INR per acre", "CEEW (node 2785)", CEEW_2785, "Y", "Publication year unconfirmed on snippet; do not mix with S01"],
    ["S09", "Paddy straw generated", "~20", "2023", "Punjab", "million tonnes (MT)", "PIB / MoEFCC, 26 Sep 2023", PIB23, "Y", "Includes 3.3 MT basmati straw"],
    ["S10", "Area under paddy", "~31 lakh", "2023", "Punjab", "hectares", "PIB / MoEFCC, 26 Sep 2023", PIB23, "Y", "State Action Plan estimate"],
    ["S11", "CRM machines and CHCs in Punjab", "117672 machines; 23792 CHCs", "2023", "Punjab", "count", "PIB / CAQM, 26 Sep 2023", PIB23, "Y", "About 23000 more machines were being procured"],
    ["S12", "State plan for paddy straw", "11.5 in-situ; 4.67 ex-situ", "2023", "Punjab", "MT", "CAQM review, 21 Sep 2023", CAQM23, "Y", "Planned targets, not actual outcomes"],
    ["S13", "Farm fire events, 15 Sep-30 Nov season", "36663", "2023", "Punjab", "count", "PPCB data via Business Standard (PTI)", BS_FIRES, "N", "Counts differ slightly by report date; cite PPCB"],
    ["S14", "Farm fire events, 15 Sep-30 Nov season", "10909", "2024", "Punjab", "count", "PPCB data via Business Standard (PTI)", BS_FIRES, "N", "Same as S13"],
    ["S15", "Farm fire events, 15 Sep-30 Nov season", "5114", "2025", "Punjab", "count", "PPCB data via Tribune and India TV", TRIB_FIRES, "N", "Some reports quote earlier tallies (e.g. 5085); use final 5114"],
    ["S16", "Farm fire events so far (to 8 Nov 2026)", "4459", "2026", "Punjab", "count", "PRSC data via India TV", INDIATV, "N", "Provisional, season still running; do not compare to full seasons"],
    ["S17", "Paddy straw used ex-situ in 2025", "7.06 or 7.89 (sources differ)", "2025", "Punjab", "MT", "Tribune (citing CAQM) / Outlook", "https://www.outlookindia.com/national/punjab-haryana-stubble-burning-technology", "N", "Two sources disagree; do not use on a slide until resolved"],
    ["S18", "Farmers renting machinery who relied on fellow farmers / formal CHCs", "56 / 34", "Survey 2024-25 (published Jun 2026)", "Punjab, 102 surveyed farmers (non-representative)", "percent of renters", "CEEW press release", CEEW_PR, "Y", "Small non-representative sample; percentages are separate shares"],
    ["S19", "Burning farmers citing pest attacks as a key reason", "67", "Survey 2024-25 (published Jun 2026)", "Punjab, 102 surveyed farmers (non-representative)", "percent of burners", "CEEW press release", CEEW_PR, "Y", "Small non-representative sample; base is farmers who burn fully or partly"],
    ["S20", "Farmers using in-situ CRM machines; nearly half burned loose straw first", "58", "2022 (Kharif)", "Punjab, 11 districts, 1478 farmers", "percent of surveyed farmers", "CEEW 2024", CEEW24, "Y", "Survey sample, not all Punjab farmers"],
    ["S21", "Ex-situ farmers who received payment (about 1200 per acre)", "3", "2022 (Kharif)", "Punjab surveyed farmers", "percent of ex-situ farmers", "CEEW 2024", CEEW24, "Y", "Payment size is approximate"],
    ["S22", "Paddy straw per acre", "2-3", "Unconfirmed", "Punjab/Haryana", "tonnes per acre", "CEEW (node 4914)", CEEW_4914, "Y", "Used only to convert tonnes to acres; varies by variety"],
    ["S23", "Price paid for loose or baled paddy straw", "180-220 per quintal (1800-2200 per tonne)", "Unconfirmed", "Punjab", "INR per quintal", "The Tribune, 'Monetise paddy straw' (opinion)", TRIB_MON, "N", "Opinion piece; depends on moisture and haul distance"],
    ["S24", "Pellets/briquettes price", "600-900 per quintal", "Unconfirmed", "Punjab", "INR per quintal", "The Tribune, 'Monetise paddy straw' (opinion)", TRIB_MON, "N", "Same caveat as S23"],
    ["S25", "Biomass plant rate for stubble (unchanged)", "169 per quintal", "Unconfirmed", "Punjab", "INR per quintal", "The Tribune, 'No hike in paddy stubble price'", TRIB_169, "N", "Plant executive says real cost to plant is about 300 per quintal"],
    ["S26", "Aggregation (collect + bale + haul 15 km) and delivered cost at 50 km", "1330; 2500-3000", "Unconfirmed", "Punjab", "INR per tonne of bale", "CEEW ex-situ CRM study", CEEW_EXSITU, "Y", "Older study; delivered cost includes storage (20-30%)"],
    ["S27", "Bale storage loss reported by companies; depot infrastructure cost", "15-25 per year; 250-400 per tonne", "2025", "Punjab", "percent; INR per tonne", "CEEW 2025 storage report", CEEW_STORE, "Y", "Company-reported"],
    ["S28", "Extra labour and diesel cost for ex-situ CRM (one farmer)", "700", "Unconfirmed", "Punjab (single farmer quote)", "INR per acre", "CEEW blog", CEEW_BLOG700, "N", "Anecdote, not a benchmark"],
    ["S29", "Farmers may pay to get fields cleared", "up to 500", "Unconfirmed", "Punjab", "INR per acre", "Scroll.in", SCROLL, "N", "Older article; anecdote"],
    ["S30", "Haryana survey: bale-farmers who give straw away / pay about 1000 per acre / are paid by buyers", "62 / 31 / 7", "2026", "Haryana (not Punjab)", "percent of baling farmers", "CEEW via Business Standard", BS_HARYANA, "N", "Context only; different state"],
    ["S31", "Area burnt, 2022: Sangrur / Ludhiana / Patiala", "1.54 / 1.2 / 1.09", "2022", "Punjab districts", "lakh hectares", "State remote sensing centre via Hindustan Times", HT_BURNT, "N", "Single season"],
    ["S32", "Sangrur farm fires", "5916 (2022); 5618 (2023); 1724 (2024)", "2022-2024", "Sangrur", "count", "PPCB via The Tribune", TRIB_SANGRUR, "N", "Tarn Taran overtook Sangrur in 2025"],
    ["S33", "Sangrur had the most Happy and Super Seeders in Punjab", "highest in state", "2020 data", "Sangrur", "ranking", "CEEW 2021 study", CEEW21, "Y", "Dated; counts have grown since"],
    ["S34", "Sangrur share of Punjab's annual biomass availability", "9.6 (highest)", "TE 2017-18", "Sangrur", "percent", "PAU thesis (2020)", PAU_THESIS, "Y", "All crops, not paddy only"],
    ["S35", "Paddy area and production in Sangrur", "284000 ha; 2152000 MT", "Unconfirmed (district profile)", "Sangrur", "hectares; metric tonnes", "PAU-KVK Sangrur District Profile", KVK_SANGRUR, "N", "Listed as 284 thousand ha and 2152 thousand MT on PAU-KVK Sangrur; confirm crop year"],
    ["S36", "Time window to operate CRM machines between rice harvest and wheat sowing", "about 10", "Unconfirmed", "Unconfirmed", "days", "ICAR journal article (IJAgS)", ICAR_WINDOW, "N", "Read in a search excerpt only; confirm geography, varieties and year before using on a slide"],
]

write_csv("01_source_register.csv", register_header, register)


# ---------------------------------------------------------------- 02 DISTRICT CHOICE
write_text(
    "02_district_choice.md",
    """
# District choice (prototype pilot)

## Comparison
| District | Paddy area & production | Burnt area 2022 (lakh ha) | CRM machine presence | Provider density | Source IDs |
|---|---|---|---|---|---|
| Sangrur | 284,000 ha; 2,152,000 MT (S35) | 1.54 (largest of the three) | Most Happy/Super Seeders in Punjab (2020 data) | Simulated | S31, S33, S34, S35 |
| Patiala | Not filled | 1.09 | Not filled | Simulated | S31 |
| Ludhiana | Not filled | 1.20 | Not filled | Simulated | S31 |

Road network: not yet checked on OpenStreetMap.

## Recommendation: Sangrur

## Why
- Largest burnt area of the three districts in 2022 (1.54 lakh ha), so the need is high (S31).
- Most Happy/Super Seeders in the state in 2020, so machine rental is a realistic pathway (S33).
- Highest share of Punjab's biomass availability (9.6%) in the PAU study, so buyers and processors make sense (S34).

## Uncertainty
- Sangrur paddy area (284,000 ha) is taken from the PAU-KVK Sangrur profile and needs crop-year confirmation before external publication (S35).
- Paddy figures and machine presence for Patiala and Ludhiana are not filled, so the choice rests on burnt area, seeders and biomass share for Sangrur.
- Burnt-area data is from one season (2022). Sangrur fires fell to 1,724 in 2024 and Tarn Taran overtook it in 2025 (S32).
- Provider density is simulated for the prototype, so it does not reflect live provider coverage.
- Any of the three districts can be swapped without changing the app logic.
""",
)


# ---------------------------------------------------------------- 03 PUBLIC DATA README
write_text(
    "03_public_data/README.txt",
    """
Public data log for ResidueX (prototype)

Status: the prototype uses simulated provider tables and statistics logged in 01_source_register.csv.
No raw datasets are stored locally in this folder yet.

Datasets (filename | source | date accessed | what it contains):
- (no file saved) | PAU-KVK Sangrur district profile (https://kvksangrur.com/district-profile/) | read on the web page, confirm date | District paddy area (284,000 ha) and production (2,152,000 MT)
- osm_sangrur_nodes.geojson | OpenStreetMap | not yet downloaded | Coordinates for Sunam, Dhuri, Sangrur, Bhawanigarh and the district road network. Provider coordinates in 04_simulated_providers.csv are approximate until checked here.
- nasa_power_sangrur_weather.csv | NASA POWER API | not yet downloaded | Daily temperature and rainfall for Sangrur during the Oct-Nov harvest window
""",
)


# ---------------------------------------------------------------- 04 SIMULATED PROVIDERS
prov_header = [
    "id",
    "type",
    "name",
    "village",
    "latitude",
    "longitude",
    "service",
    "price",
    "unit",
    "quote_date",
    "min_quantity",
    "min_quantity_unit",
    "radius_km",
    "included_services",
    "source_tag",
    "basis_note",
]

D = "2026-12-01"
providers = [
    ["P01", "CHC", "Simulated Kisan Machinery Hub A", "Sunam", 30.128, 75.800, "In-situ CRM package", 2000, "INR/acre", D, 2, "acres", 25, "Machine, fuelled tractor, driver", "Simulated", "Modelled on S01 (CEEW 2025, about 2000/acre)"],
    ["P02", "CHC", "Simulated Kisan Machinery Hub B", "Dhuri", 30.368, 75.868, "In-situ CRM package", 2500, "INR/acre", D, 5, "acres", 20, "Machine, fuelled tractor, driver", "Simulated", "Upper end of S03 and S07 (about 2500/acre)"],
    ["P03", "CHC", "Simulated Kisan Machinery Hub C", "Sangrur", 30.245, 75.842, "In-situ CRM package", 2250, "INR/acre", D, 3, "acres", 30, "Machine, fuelled tractor, driver", "Simulated", "Between S01 and S03"],
    ["P04", "CHC", "Simulated Kisan Machinery Hub D", "Bhawanigarh", 30.268, 76.027, "Baling service", 1500, "INR/acre", D, 2, "acres", 45, "Operator", "Simulated", "Illustrative rate; no published per-acre baling benchmark found (see S26, S28 for context)"],
    ["P05", "Buyer", "Simulated Biomass Buyer A", "Sangrur", 30.245, 75.842, "Baled straw purchase", 1700, "INR/tonne", D, 10, "tonnes", 40, "Pickup not included", "Simulated", "Modelled on S25 (169 per quintal)"],
    ["P06", "Buyer", "Simulated Biomass Buyer B", "Sunam", 30.128, 75.800, "Baled straw purchase", 2000, "INR/tonne", D, 20, "tonnes", 35, "Pickup included", "Simulated", "Modelled on S23 (1800-2200 per tonne)"],
    ["P07", "Processor", "Simulated Pellet Works A", "Dhuri", 30.368, 75.868, "Baled straw purchase for pellets", 1900, "INR/tonne", D, 15, "tonnes", 30, "Baled, low-moisture straw only", "Simulated", "Modelled on S23 (1800-2200 per tonne)"],
    ["P08", "Processor", "Simulated Bio-Energy Unit B", "Bhawanigarh", 30.268, 76.027, "Baled straw purchase", "", "INR/tonne", D, 25, "tonnes", 45, "Pickup included", "Simulated", "Blank on purpose; quote required"],
    ["P09", "Transporter", "Simulated Haulage Co A", "Sangrur", 30.245, 75.842, "Straw transport", 12, "INR/tonne-km", D, 5, "tonnes", 50, "Loading excluded", "Simulated", "Illustrative; no published per-tonne-km rate found (S26 bundles storage)"],
    ["P10", "Transporter", "Simulated Haulage Co B", "Sunam", 30.128, 75.800, "Straw transport", 15, "INR/tonne-km", D, 3, "tonnes", 30, "Loading included", "Simulated", "Illustrative; same note as P09"],
    ["P11", "Transporter", "Simulated Haulage Co C", "Dhuri", 30.368, 75.868, "Straw transport", "", "INR/tonne-km", D, 10, "tonnes", 60, "Loading excluded", "Simulated", "Blank on purpose; quote required"],
]

write_csv("04_simulated_providers.csv", prov_header, providers)


# ---------------------------------------------------------------- 05 PERSONAS
write_text(
    "05_persona_cards.md",
    """
# Persona cards (fictional, Simulated)
Names are made up. Villages are real places used only as locations. Straw-to-acre conversion uses 2-3 tonnes per acre (S22).

## Persona A: Small farmer
- Name: Gurpreet (fictional)
- Crop: paddy | Quantity: about 5 tonnes of straw (roughly 2 acres) | Village: Sunam
- Deadline: 7 days before wheat sowing
- Machinery: none, no baler
- Preferences: low effort, no upfront cash, does not want to travel far
- Good recommendation: shows that every buyer and processor (P05-P08) is unavailable because their minimum lots are above 5 t, that only the in-situ package from P01 is within reach (P03's 3-acre minimum is above her roughly 2 acres), that pooling would need about 5 t more, and asks for approval before any enquiry.

## Persona B: Medium farmer
- Name: Harjinder (fictional)
- Crop: paddy | Quantity: about 25 tonnes of straw (roughly 10 acres) | Village: Dhuri
- Deadline: flexible, about 30 days
- Machinery: access to a baler through a local CHC
- Preferences: best net money, willing to wait
- Good recommendation: low/base/high net outcome for in-situ, sell raw and process, built from the provider quotes, with a confidence label and every assumption visible. Marks P08 as quote required (no price given) instead of guessing.

## Persona C: FPO coordinator
- Name: Manjeet (fictional)
- Crop: paddy | Quantity: 6 farms of 3-8 tonnes each, about 30 tonnes pooled | Villages: Sangrur, Sunam, Dhuri, Bhawanigarh
- Deadline: about 14 days
- Machinery: none owned; would hire a CHC for the group
- Preferences: fair cost-sharing, one pickup plan
- Good recommendation: pooled lot clears the minimum quantity of buyers and processors that single farms miss, with per-farm collection cost, the providers that can take the pooled lot, and P08 marked as quote required.
""",
)


# ---------------------------------------------------------------- 06 COMPETITORS
write_text(
    "06_competitor_evidence.md",
    """
# Competitor evidence sheet (accessed 29 Nov 2026)
Rule: verified features and company claims are kept apart. No 'first in India' claims.

## FARMS (Farm Machinery Solutions), Ministry of Agriculture
### Verified on public pages
| Feature | Source | Note |
|---|---|---|
| Multilingual app that facilitates hiring and renting of farm machinery | Lok Sabha Q1337, 27 Jul 2021: https://eparlib.sansad.in/bitstream/123456789/947334/1/AU1337.pdf | Official answer |
| Over 49,029 CHCs and 1,45,839 machines registered on the app | Rajya Sabha PQ 254, 23 Jul 2021: https://rsdebate.nic.in/bitstream/123456789/719090/1/PQ_254_23072021_S58_p39_p42.pdf | 2021 figure |
| Hiring through CHCs, Farm Machinery Banks and Hi-tech Hubs | https://www.agrimachinery.nic.in/Index/farmsapp | Official page |

### Company-reported claims
Not applicable (government app). Third-party blogs repeat 40,000 CHCs; use the official figures above.

### Gap vs ResidueX
Public descriptions cover machine renting, not a net-money comparison of straw options. Voice input, four pathways and approval before contact are not described in the pages read.

## PAU Farm Machinery app
### Verified on public pages
| Feature | Source | Note |
|---|---|---|
| Free app by Punjab Agricultural University for hiring agricultural machines | https://apps.apple.com/us/app/id1590279153 | Official listing |

### Company-reported claims
Not applicable (university app).

### Gap vs ResidueX
Same as FARMS: machine hiring only, as described.

## A2P Energy Solutions (Punjabi paddy-straw chatbot)
### Verified on public pages
| Feature | Source | Note |
|---|---|---|
| Punjabi chatbot (mobile and WhatsApp) giving real-time paddy straw management information | https://www.tribuneindia.com/news/amritsar/revolutionising-agriculture-punjabi-chatbot-offers-real-time-support-to-farmers-on-paddy-straw-management | News coverage |

### Company-reported claims (not independently verified)
| Claim | Source |
|---|---|
| Uses AI/ML and NASA satellite data to track fires; 192 farmer entrepreneurs; 8 villages | https://solve.mit.edu/solutions/50021 |

### Gap vs ResidueX
Information chatbot. No net-economics comparison across all four pathways described.

## Sanjha Mittar helpline
### Verified on public pages
| Feature | Source | Note |
|---|---|---|
| Telephone helpline for Punjab farmers on crop residue machinery and guidance (Oct 2026) | https://indiawest.com/with-oncoming-diwali-season-punjab-farmers-get-help-for-stubble-management/ | News coverage |

### Company-reported claims
Not applicable (government helpline initiative).

### Gap vs ResidueX
Phone advisory helpline; does not provide automated low/base/high net economics or structured multi-provider quote comparison.

## Kissaan Sampatti (Manikaran Power Ltd)
### Verified on public pages
| Feature | Source | Note |
|---|---|---|
| Marketplace connecting crop residue sellers with biomass buyers using radius search | https://kissaansampatti.com/ | Accessed 29 Nov 2026 |
| Free listing for farmers/traders; subscription model for buyers; Punjabi/Hindi/English and audio form | https://play.google.com/store/apps/details?id=com.manikaran301.kisanshakti | Google Play listing |

### Company-reported claims (not independently verified)
| Claim | Source |
|---|---|
| 20K+ Registered Farmers, 500+ Verified Buyers, 1.2M+ Tonnes Traded | https://kissaansampatti.com/ |

### Gap vs ResidueX
Focuses on residue trading and radius lead-matching rather than comparing all four pathways (in-situ, sell raw, process, pool) with transparent low/base/high net economics and explicit farmer approval before provider contact.

## UPNEDA (Uttar Pradesh New and Renewable Energy Development Agency)
### Verified on public pages
| Feature | Source | Note |
|---|---|---|
| State nodal agency administering Uttar Pradesh Bio-Energy Policy (briquette/pellet plant subsidies and biomass supply chain promotion) | https://upneda.org.in/ | State agency portal |

### Company-reported claims
Not applicable (state government agency).

### Gap vs ResidueX
State-level policy and industrial subsidy agency specific to Uttar Pradesh, not a farmer-facing voice decision tool for Punjab paddy-wheat crop windows.
""",
)


# ---------------------------------------------------------------- 07 SLIDE WORDING
write_text(
    "07_slide_wording.md",
    """
# Slide wording (every number has a register ID)

## Problem slide
- Punjab generated about 20 MT of paddy straw in 2023 (S09, PIB).
- Farmers have a short window between paddy harvest and wheat sowing; one ICAR analysis estimates about 10 days to run CRM machines (S36).
- Burning has fallen: 36,663 farm fires in 2023, 10,909 in 2024, 5,114 in 2025 (S13-S15, PPCB). The 2026 season is still running (S16).
- The gap is now money and access. Only 3% of ex-situ farmers in a CEEW survey covering Kharif 2022 were paid, at about 1,200 per acre (S21).
- In a CEEW survey of 102 Punjab farmers, 56% of those renting machinery relied on fellow farmers and 34% on formal CHCs (S18). Small, non-representative sample.

## Gap slide
- Existing public tools help farmers find machines (FARMS, PAU app), get guidance (Punjabi chatbot, Sanjha Mittar), or list residue for trade (Kissaan Sampatti). See the competitor sheet.
- Missing in what we found: a voice-first tool that compares all four pathways with transparent net economics.
- ResidueX: the farmer speaks, sees low/base/high net outcomes, and approves before any provider is contacted.

## Useful numbers for the economics example (all from the register)
- In-situ CRM package: about 2,000 per acre (S01); up to 2,500 (S03, S07).
- Selling baled straw: 1,800-2,200 per tonne (S23, opinion source, so label as indicative).
- Delivered biomass cost rises with distance (S26).

## KPIs (prototype goals only)
- Share of simulated persona runs completed end-to-end.
- Share of recommendations that show assumptions and confidence.
- Missing prices handled as quote required with no errors.
(No income or emissions claims.)

## Business model draft
- Free for farmers.
- Possible later revenue from verified providers and FPO or government partnerships.
- Prototype assumption only, not a live marketplace.

## Future work
- Real quote checks with an anchor FPO and supervised farmer tests (not part of Round 1).
""",
)

print("Done. Files created in:", os.path.abspath(BASE))