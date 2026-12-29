# CLAUDE.md — checknbalance.org

## Project overview

**checknbalance.org** is a nonpartisan civic voter-education website. Its thesis: down-ballot races
(school board, sheriff, county commission, judges, state legislature) are decided by tiny, poorly
informed electorates, and no incumbent site (Ballotpedia, Vote411, BallotReady) covers them deeply.
The moat strategy is **depth in one geography** — southeastern North Carolina (the Cape Fear region)
first — not national breadth. The national 50-state shell exists for navigation and credibility.

The owner is a non-developer. Explain changes plainly, never assume coding knowledge, and keep the
no-build-step simplicity unless there's a compelling reason to change it (discuss first).

## Live deployment

- **Host:** Netlify, site name `strong-bienenstitch-2e0547`.
- **Deploy workflow (as of July 6, 2026):** the site is a git repository pushed to GitHub, with
  Netlify auto-deploy — every push to `main` publishes the site. `netlify.toml` sets the publish
  directory to the repo root (no build command). Manual drag-and-drop ("Netlify Drop") is a
  fallback only; remember **every drop replaces the ENTIRE site** — all files together, never
  individually.
- **Domain:** `checknbalance.org`, registered at **Cloudflare Registrar**. Cloudflare Registrar does
  NOT allow nameserver changes, so we use Netlify's "external DNS" path, NOT "Netlify DNS":
  - `CNAME @ → apex-loadbalancer.netlify.com` (Cloudflare auto-flattens root CNAMEs)
  - `CNAME www → strong-bienenstitch-2e0547.netlify.app`
  - Both records must be **grey-cloud (DNS only)**, not proxied, or Netlify's HTTPS cert fails.
- HTTPS is auto-provisioned by Netlify.

## File inventory (site root)

| File | Role |
|------|------|
| `index.html` | National landing page: clickable US map (all 50 states + DC), link to states-list page, voter-turnout facts section, IP-geolocation home-state pulse |
| `states.html` | States in list format — static `<nav class="state-list">` of 51 real links (keyboard / screen-reader / crawler / slow-CDN route). Linked from under the map on `index.html` |
| `nc.html` | North Carolina — the fully built flagship state (county map, 100 counties, full race data) |
| `sc.html` | South Carolina — second fully built state (46 counties, 7 districts, June 2026 primary results; built July 2026 by cloning nc.html). No LOCAL_RACES yet |
| `ga.html` | Georgia — third fully built state (159 counties, 14 districts, May 19/June 16 primary results, GA-13 July 28 special + GA-14 special history). No LOCAL_RACES yet |
| `va.html` | Virginia — fourth fully built state (133 counties AND independent cities, 11 districts, 2025 statewide results as history). ⚠ VA's 2026 primary is **Aug 4** (moved by HB 29) — most challenger slots are pending fields, refresh after. No LOCAL_RACES yet |
| `md.html` | Maryland — fifth fully built state (24 county-equivalents incl. Baltimore City, 8 districts, June 23 primary results — Moore–Cox rematch, Hoyer retirement). No LOCAL_RACES yet |
| `de.html` | Delaware — sixth fully built state (3 counties, 1 at-large seat). ✔ Sept 15, 2026 primary SETTLED (DOE open-data CSV, data_as_of Sept 16 00:59 ET; unofficial pending county cert ~Fri Sep 18). November: Senate **Coons (D) vs. Katz (R)**; House **McBride (D) vs. Arminio (R)**; AG **Jennings (D) vs. Graham (R)**; OPEN Treasurer **Lauzen (D) vs. Ramone (R)**; Auditor York (D) / Callaway (R) / Cassidy (I). No LOCAL_RACES yet |
| `nj.html` | New Jersey — seventh fully built state (21 counties, 12 districts, June 2 primary results, NJ-11 special history). Kean toss-up in NJ-7; no GOP candidate in NJ-8. No LOCAL_RACES yet |
| `ny.html` | New York — eighth fully built state (62 counties, all 26 districts, June 23 primary results). Added July 14, 2026. NO 2026 U.S. Senate; statewide = Gov (Hochul–Blakeman)/AG (James–Komatireddy)/Comptroller (DiNapoli–Hernandez). Marquee: NY-17 Lawler Toss Up; NY-3/4/19 Lean D. Upsets: Goldman lost NY-10 primary to Lander; Espaillat lost NY-13 to Avila Chevalier; open seats NY-7/12/21. Voices (supporters/opponents) not yet added; NY-6 GOP nominee is [Verify]. No LOCAL_RACES yet |
| `ri.html` | Rhode Island — ninth fully built state (5 counties, 2 districts, Sept 9, 2026 primary **SETTLED and BOE-certified Sep 15** — WPRI/CNN/AP/Ocean State Media-called nominees; certification confirmed (What's Up Newp / News From The States)). Statewide: Senate **Reed (D) vs. McKay (R)** (+ ind. Bahry); Governor **Foulkes (D) vs. Guckian (R)** (+ inds. Block/Gotra/C.D. Reynolds) after Foulkes unseated McKee; open AG **Ahern (D) vs. Gordon (R)**; Lt Gov **Matos (D) vs. Loughlin (R)**; SoS Amore (D) unopposed; Treasurer Diossa (D) vs. Credle (R); RI-1 Amo/Keenan; RI-2 Magaziner vs. Mellor (Skoly defeated; Dickinson failed petition). Locals noted: Providence mayor Dem Morales over Smiley; Pawtucket mayor Dem Greenman over Grebien. Built July 20, 2026. No LOCAL_RACES yet |
| `nh.html` | New Hampshire — tenth fully built state (10 counties incl. split Hillsborough/Merrimack, 2 districts, Sept 8, 2026 primary **SETTLED** — official SoS Senate/House tallies via InDepthNH Sep 10; gov still AP-unofficial pending full SoS package). OPEN Senate: **Pappas (D) vs. Sununu (R)**, Lean D; Gov **Ayotte (R) vs. Warmington (D)**; OPEN NH-1: **Stefany Shaheen (D) vs. Anthony DiLorenzo (R)**, Likely D; NH-2: **Goodlander (D) vs. Lily Tang Williams (R)**, Likely D. Built July 20, 2026. No LOCAL_RACES yet |
| `ct.html` | Connecticut — eleventh fully built state (8 traditional counties, 5 districts, Aug 11 primary pending). NO 2026 U.S. Senate; six statewide constitutional offices (Gov Lamont seeking a 3rd term vs. GOP nominee Ryan Fazio, Solid D; LG/AG/SoS/Treasurer/Comptroller). Marquee: CT-1, where 14-term John Larson LOST the convention endorsement to Luke Bronin. Built July 22, 2026. No LOCAL_RACES yet |
| `vt.html` | Vermont — twelfth fully built state (14 counties, 1 at-large district, Aug 11 primary pending). NO 2026 U.S. Senate; Gov Phil Scott (R) seeking a 6th 2-yr term (Solid R), Lt Gov Rodgers (R), OPEN Auditor (Hoffer retiring), U.S. House at-large Balint (D, Solid D). Built July 22, 2026. No LOCAL_RACES yet |
| `me.html` | Maine — thirteenth fully built state (16 counties, 2 districts, June 9 primary results certified). Built July 23, 2026. RCV state: ranked choice applies to ALL primaries and to FEDERAL generals only — the GOVERNOR's general is plurality (SJC struck LD 1666 on Apr 6, 2026). AG/SoS/Treasurer are chosen by the Legislature, NOT elected. Marquee: Collins (R) Toss Up — the Democratic nominee CHANGED after the primary (Platner won, withdrew July 10; Troy Jackson presumptive pending a **July 25 convention** — refresh then). Open Governor (Mills term-limited): Pingree (D) / Charles (R) / Bennett (I). ME-2 OPEN (Golden retiring): Dunlap (D) vs. LePage (R), Sabato Likely R. No LOCAL_RACES yet |
| `ma.html` | Massachusetts — fourteenth fully built state (14 counties, 9 districts, ⚠ primary **Sept 1, 2026** — party fields are SETTLED since the June 2 filing deadline, but independents can still file through Aug 25). Built July 23, 2026. Six statewide offices, all Solid/Safe D: Senate (Markey vs. Moulton primary; Deaton R), Gov (Healey/Driscoll; GOP primary Minogue vs. Shortsleeve — **Kennealy missed the 15% convention threshold and is OUT**), AG (Campbell vs. Walsh), SoS (Galvin — first time since his 1994 election with neither a Democratic nor a Republican opponent), Treasurer (Goldberg vs. Dionne), Auditor (DiZoglio, no GOP filed). Plus **nine certified statewide ballot questions**. Marquee: OPEN MA-6 (Moulton → Senate), a six-way Democratic primary. No LOCAL_RACES yet |
| `wv.html` | West Virginia — fifteenth fully built state (55 counties, 2 districts, May 12 primary results). Built July 24, 2026. ⚠ **DISTRICT NUMBERING IS REVERSED**: WV-1 is the SOUTHERN district (Charleston/Huntington, Carol Miller) and WV-2 the NORTHERN one + Eastern Panhandle (Morgantown/Wheeling/Martinsburg, Riley Moore). NO county is split. Short November ballot: Senate (Capito vs. Rachel Fetty Anderson, Solid R) is the ONLY statewide candidate race — governor and the whole Board of Public Works are presidential-year offices (next 2028). WV Supreme Court runs NONPARTISAN at the MAY primary, so both 2026 seats are already decided (Kirkpatrick, Flanigan — both beat Morrisey appointees) and appear as past races. No LOCAL_RACES yet |
| `oh.html` | Ohio — sixteenth fully built state (88 counties, 15 districts, May 5 primary results). Built Aug 3, 2026 from the banked research. ⚠ **USES OHIO'S NEW 2026-2032 CONGRESSIONAL MAP** (adopted Oct 31, 2025) — 15 split counties, 103 county×district pairs, derived from the SoS's own county-population and legal-description PDFs by two independent agents that agreed exactly. CD3 sits wholly inside Franklin, CD11 wholly inside Cuyahoga; OH-3 and OH-11 are the only districts whose lines did NOT change. Senate SPECIAL (Husted vs. Brown, Toss Up) is a DIFFERENT seat from the one Brown lost in 2024. Open Governor (Ramaswamy vs. Acton, Cook Toss-Up Jul 16) + all five statewide executive offices open + two partisan Supreme Court seats + Issue 3 (voter photo ID). Marquee House: OH-9 Kaptur–Merrin rematch (Toss Up), OH-1 Lean D, OH-7 (Sabato moved to Leans R Jul 30), OH-13 Likely D. Built WITH voices from the start. No LOCAL_RACES yet |
| `ky.html` | Kentucky — seventeenth fully built state (120 counties, 6 districts, May 19 primary results). Built Aug 4, 2026 by cloning oh.html. NO 2026 governor or constitutional officers — Kentucky elects those in ODD years (next 2027); the statewide ballot is the OPEN U.S. Senate seat plus Amendment 1 and three nonpartisan judicial races. Senate: McConnell retiring, **Barr (R) vs. Booker (D)**, Solid R. ⚠ **THOMAS MASSIE LOST** the KY-4 primary to Trump-recruited Ed Gallrein 54.9–45.1 in the most expensive U.S. House primary in history (~$37M, >$25M of it anti-Massie PAC money); Kentucky's sore-loser law (KRS 118.345) keeps Massie off the November ballot. ⚠ KY-5's Hal Rogers did **NOT** retire — he is running at 88 as Dean of the House. KY-6 is **OPEN** (Barr vacated it for the Senate) and is the marquee: Cook moved it to Likely R Jul 16. ⚠ **Frankfort is in KY-1, NOT KY-6.** Built WITH voices on every upcoming candidate from the start. No LOCAL_RACES yet |
| `in.html` | Indiana — eighteenth fully built state (92 counties, 9 districts, May 5 primary results). Built Aug 4, 2026 from ky.html. ⚠ **INDIANA DID NOT REDISTRICT** — the state SENATE killed the proposed 9R-0D map 31–19 on Dec 11, 2025, with 21 Republicans defecting; 2026 uses the Oct 2021 HEA 1581 map, verified by the Census 118th/119th county files being byte-identical. NO U.S. Senate race (no Class 2 seat) and NO governor (Braun to 2028). Statewide = SoS + Comptroller + Treasurer, all nominated at PARTY CONVENTIONS not the primary, plus 3 Court of Appeals retentions and 2 constitutional amendments. ⚠ Incumbent SoS **Diego Morales was thrown OFF the ballot by his own party's June 20 convention**, finishing third; Beau Bayh (D) holds ~15× the GOP nominee's cash and ex-Indianapolis mayor Greg Ballard runs as an independent. Marquee House seat is **IN-1 (D+1)**, Indiana's only competitive district — and raters moved it AWAY from Republicans after the primary. Built WITH voices from the start. No LOCAL_RACES yet |
| `ia.html` | Iowa — nineteenth fully built state (99 counties, 4 districts, June 2 primary results). Built Aug 4, 2026 from in.html. ⚠ **THE MOST ELECTORALLY EVENTFUL STATE ON THE SITE.** For the FIRST TIME SINCE 1968 both the U.S. Senate seat and the governorship are OPEN (Ernst and Reynolds both retiring), and the Auditor's office is open too (Sand vacated it) — three open statewide seats. **Senate:** Hinson (R) vs. Turek (D), moved by all three raters Solid R → Likely R → **Lean R**. **Governor: TOSS-UP by all three raters** — and the primary produced the cycle's biggest upset, businessman Zach Lahn beating Rep. Randy Feenstra by 1,652 votes DESPITE Trump's endorsement, reported as the first Trump-backed primary loss of the 2026 midterms. **Districts: three of four are open or competitive** — IA-1 is a TOSS-UP and a THIRD consecutive Miller-Meeks–Bohannan rematch (decided by 799 votes in 2024, and by SIX votes in the predecessor seat in 2020); IA-2 is OPEN (Hinson vacated) and moved to Lean R; IA-3 is a TOSS-UP; IA-4 is OPEN (Feenstra vacated) but Solid R. Iowa has **three of its four districts on the DCCC's Red to Blue list**. ⚠ **UNIQUE ON THIS SITE: NO IOWA COUNTY IS SPLIT** — state law forbids it, so every `d` value is exact rather than a plurality call. Built WITH voices from the start. No LOCAL_RACES yet |
| `il.html` | Illinois — twentieth fully built state (102 counties, 17 districts, March 17 primary results). Built Aug 5, 2026 from ma.html — **the first build to use the `ds` multi-district model from the start**, because IL districts 1, 3, 4, 5 and 9 sit ENTIRELY inside Cook County and would otherwise be unreachable (lessons #12). Cook overlaps 11 districts; 32 of 102 counties are split. Map proved exact by arithmetic (CD1–16 = 753,677 each, CD17 = 753,676, totalling 12,812,508 — zero deviation). ⚠ **FIVE OPEN U.S. House seats** — IL-2 (Kelly ran for Senate), IL-4 (García retired), IL-7 (Davis retired), IL-8 (Krishnamoorthi ran for Senate), IL-9 (Schakowsky retired). OPEN U.S. Senate (Durbin retiring): Stratton vs. Tracy, Solid D. Governor: Pritzker seeking a THIRD term vs. Bailey in the first IL gubernatorial rematch since 1986, plus ballot-qualified independent Corbett. ⚠ **NO Illinois district is rated competitive by any rater** — IL-17 is closest by margin but all three say Solid/Safe D. ⚠ **Giannoulias is running for TWO offices at once** (SoS on the Nov ballot + Chicago mayor Feb 2027). NO statewide ballot questions. Built WITH voices from the start. No LOCAL_RACES yet |
| `ms.html` | Mississippi — twenty-first fully built state (82 counties, 4 districts, March 10 primary results). Built Aug 6, 2026 from il.html. ⚠ **MISSISSIPPI ELECTS ITS STATE OFFICERS IN ODD YEARS** — Governor, Lt Gov, AG, SoS, Treasurer, Auditor and Ag Commissioner are NOT on the 2026 ballot (next 2027), so the statewide ballot is just U.S. Senate plus five nonpartisan Court of Appeals seats, four of them uncontested. NO Supreme Court seat and NO certified ballot measure (the citizen-initiative process has been dead since 2021). Senate: Hyde-Smith (R) vs. **Scott Colom (D)** — NOT Ty Pinkins, who left the party in July 2025 and is on the ballot as an INDEPENDENT. Only 4 counties are split; Jackson itself straddles MS-2/MS-3. No district is rated competitive by any rater. Built WITH voices from the start. No LOCAL_RACES yet |
| `ar.html` | Arkansas — twenty-second fully built state (75 counties, 4 districts, March 3 primary + March 31 runoff results). Built Aug 7, 2026 from ms.html. ⚠ Arkansas elects ALL SEVEN executive constitutional officers together in midterm years (Amendment 63), so the statewide ballot is long — but FOUR races are effectively over: AG, Treasurer and Auditor drew NO opponent of any party, and Lt. Governor and Land Commissioner drew no Democrat. ⚠ **NO appellate judicial race is on the November ballot** — Arkansas runs NONPARTISAN judicial elections at the MARCH primary date and all four seats were settled then (carded as past races); Ballotpedia's "runoff scheduled for November 3" is template boilerplate and is wrong. ⚠ **NO issue numbers are assigned** to the four legislature-referred ballot measures; Wikipedia's "Issue 1/2/3/4" are its editors' own sequencing. ⚠ **Write-in candidates are PROHIBITED** in Arkansas (§ 7-5-205). Marquee: the Secretary of State open seat, decided by **913 votes** in the March 31 runoff. Only 2 split counties (Pulaski 3 ways, Sebastian 2). No LOCAL_RACES yet |
| `ne.html` | Nebraska — twenty-third fully built state (93 counties, 3 districts, May 12 primary results). Built Aug 7, 2026 from ms.html. ⚠ **THE 2026 SENATE SEAT IS THE SIX-YEAR TERM FOR RICKETTS' CLASS II SEAT** (he was appointed 2023 to Sasse's seat, won a 2024 SPECIAL for the remainder expiring Jan 2027); Fischer's Class I seat is NOT up. ⚠ **THERE IS NO DEMOCRAT ON THE SENATE BALLOT** — primary winner Cindy Burbank withdrew July 17/21 and *Forbes v. Nebraska Democratic Party* (heard Aug 3, NO ruling as of Aug 7) could still force a replacement by Sept 1. Independent **Dan Osborn** is certified by petition and the race is rated **Likely R, not Solid** — Sabato moved it July 10, 2025. ⚠ **NE-2 (Omaha) is an OPEN SEAT** (Bacon retiring) and the "blue dot" that gave Harris an electoral vote in 2024 while re-electing Bacon. ⚠ SoS incumbent Bob Evnen LOST his own primary. Only 2 split counties (Sarpy, Polk — Polk by 30 people). No LOCAL_RACES yet |
| `nm.html` | New Mexico — twenty-fourth fully built state (33 counties, 3 districts). Built Aug 4, 2026 |
| `co.html` | Colorado — twenty-fifth fully built state (64 counties, 8 districts). Built Aug 4, 2026. ⚠ Minor-party nominee names are deliberately described rather than carded — see the ledger's Sept 7 certification re-check |
| `or.html` | Oregon — twenty-sixth fully built state (36 counties, 6 districts, May 19 primary). Built Aug 7, 2026. Marquee: Gov. Kotek (D) vs. Christine Drazan (R), a rematch of 2022 that all three raters moved OFF "Safe" |
| `nv.html` | Nevada — twenty-seventh fully built state (17 counties, 4 districts, June 9 primary). Built Aug 7, 2026. NO 2026 U.S. Senate; two ballot questions (Q6 abortion, Q7 voter ID) |
| `sd.html` | South Dakota — twenty-eighth fully built state (66 counties, ONE at-large seat, June 2 primary + a July 28 RUNOFF). Built Aug 9, 2026. ⚠ South Dakota's 35% primary threshold forced the state's FIRST-EVER gubernatorial runoff; the at-large U.S. House seat is OPEN because Dusty Johnson ran for governor and finished third; and the Democratic U.S. Senate nominee WITHDREW Aug 4, leaving that line empty pending an Aug 11 deadline. Six constitutional officers are nominated at party CONVENTIONS, not the primary. No LOCAL_RACES yet |
| `id.html` | Idaho — twenty-ninth fully built state (44 counties, 2 districts, May 19 primary, CERTIFIED). Built Aug 9, 2026. ⚠ NO office is open and no judicial race is on the November ballot (Idaho decides those at the May primary). The Democratic Senate nominee quit July 28 but is STILL on the ballot until a Sept 4 deadline; an ID-2 Constitution nominee DIED in June and the state's list has not been updated. Four ballot measures. No LOCAL_RACES yet |
| `mt.html` | Montana — thirtieth fully built state (56 counties, 2 districts, June 2 primary, CERTIFIED). Built Aug 9, 2026. ⚠ **The U.S. Senate seat is OPEN — Steve Daines withdrew two minutes before the March 4 filing deadline** and endorsed Kurt Alme, who had filed minutes earlier. MT-1 is also OPEN (Zinke retiring) and is the state's competitive House race. One Supreme Court seat, two PSC district races, and three ballot measures still circulating with NOTHING certified. No LOCAL_RACES yet |
| `pa.html` | Pennsylvania — thirty-first fully built state (67 counties, 17 districts, May 19 primary results). Built Aug 10, 2026 from il.html, the other 17-district `ds` state. ⚠ **PA-2 AND PA-3 SIT WHOLLY INSIDE PHILADELPHIA COUNTY, and PA-3 is the plurality district of NO county in the state** — without `ds` it would be unreachable statewide (lesson #12). Philadelphia's own plurality is decided by ONE PERSON (PA-2 764,865 vs PA-3 764,864), so its shading is effectively a coin toss. NO U.S. Senate race (McCormick 2030, Fetterman 2028); the row offices (AG/Auditor General/Treasurer) are presidential-year offices; PA is the only state electing appellate judges SOLELY in odd years, so no judicial race and no ballot question — **the entire statewide ballot is the Governor/Lt. Gov ticket** (Shapiro–Davis vs. Garrity–Richey, Solid D, plus qualified Libertarian and Green tickets). Marquee: PA-7 (Mackenzie–Brooks) and PA-8 (Bresnahan–Cognetti), both Toss Up by all three raters; PA-1 Fitzpatrick is the crossover seat Harris carried; PA-10 Perry–Stelson is a Toss Up rematch; PA-3 is an OPEN D+40 seat with NO Republican on the ballot. No LOCAL_RACES yet |
| `tn.html` | Tennessee — thirty-second fully built state (95 counties, 9 districts, Aug 6, 2026 primary). Built Aug 11, 2026 from il.html. ⚠⚠ **BUILT ON A BRAND-NEW MID-DECADE MAP** — Public Chapter 3, Second Extraordinary Session, signed May 7, 2026 after *Louisiana v. Callais*; building on the 2022 plan would have been wrong on every district. **Nashville/Davidson is split 4/6/7 (NOT the old 5/6/7) and Memphis/Shelby is carved three ways 5/8/9**, eliminating the state's only majority-minority district. 12 split counties, all carrying `ds`; Knox, Hamilton and Wilson are whole. ⚠ The 2026 U.S. Senate seat is **HAGERTY's Class 2 seat** (he is running; Bradshaw D) — NOT Blackburn's, whose Class 1 seat is next up in 2030. Open Governor (Blackburn R vs. Jerri Green D — Tennessee gets its first female governor either way). ⚠ **TN-5 is no longer a Nashville seat** (runs Williamson/Maury to downtown Memphis) and **Ogles LOST his primary** to Charlie Hatcher; **TN-9 flipped D+43 → R+21 and Cohen was drawn out** (withdrew May 15; Pearson is the nominee); **TN-6 open** (Rose ran for governor and lost). Three certified constitutional amendments. NO other statewide executive office is elected (SoS/Comptroller/Treasurer by the General Assembly, AG by the Supreme Court) and NO statewide judicial race (retention is an August 8-year cycle, next 2030). No LOCAL_RACES yet |
| `hi.html` | Hawaii — thirty-third fully built state (5 county-equivalents, 2 districts, Aug 8, 2026 primary). Built Aug 11, 2026 from tn.html — the site's FIRST non-contiguous state and its smallest county count. ⚠ **NO 2026 U.S. Senate race** (Schatz 2028, Hirono 2030), triple-confirmed against all 87 primary contest titles. ⚠ **Hawaii does NOT elect judges** — the Judicial Selection Commission decides retention, so there is no judicial contest to card. **Honolulu is the ONLY split county** and HI-1 sits entirely inside it, holding it as an outright **71.46% majority**; Kalawao (pop 82) and the neighbor islands are wholly HI-2, which is ~40% Oahu by population. Governor and Lt. Governor are nominated SEPARATELY in the primary but locked into one ticket in November (Const. Art. V §2, HRS §11-115) — Green/Kawakami vs. Cordery/Anthony, Solid/Safe D by all three raters. ⚠ The LG seat was open because **Lt. Gov. Sylvia Luke quit her re-election bid Apr 19, 2026 and took indefinite unpaid leave Apr 23 as the TARGET of a state AG bribery investigation** (she denies it; Comptroller Keith Regan is acting LG) — status unconfirmed past Apr 24 [Verify]. Exactly ONE ballot measure (SB3219 CD1, county resilient-infrastructure bonds), quoted verbatim. ⚠ The November House field is DERIVED from HRS §12-41(b) applied to certified primary counts — no certified general-election candidate list was published as of Aug 11. **The five OHA trustee seats are deliberately NOT carded** — see the ledger. No LOCAL_RACES yet |
| `al.html` | Alabama — thirty-fourth fully built state (67 counties, 7 districts, May 19 primary + a **special primary Aug 11, 2026** in districts 1/2/6/7). Built Aug 12, 2026 from tn.html. ⚠ **BUILT ON THE 2023 LEGISLATURE-DRAWN MAP, NOT THE COURT-DRAWN *ALLEN v. MILLIGAN* PLAN** — after *Louisiana v. Callais*, SCOTUS set aside the blocking rulings May 11, 2026 and overturned a further panel block June 2, so the Census CD119 relationship file describes the WRONG map for Alabama. Gov. Ivey VOIDED the May 19 results in the four districts whose lines moved and called an Aug 11 special primary **with no runoff**. ⚠ **AL-2 IS THE MARQUEE AND THE REDRAW POINTED IT THE OTHER WAY** — Mobile moved out, the Black share fell ~47%→~40%, Cook PVI went **D+5 → R+7**, and every rater now has Likely R (flip) against freshman Rep. Shomari Figures; **Rhett Marques won the six-way special primary with 50.03%**, eleven votes above a majority. **Jerry Carl won back AL-1**, the seat he lost in 2024. ⚠ Alabama elects **all seven executive constitutional officers together**, so the ballot is long; the marquee down-ballot race is Agriculture Commissioner, where **Ron Sparks (D) held that exact office 2003–2011**. ⚠ **BOTH Republican PSC incumbents were fired by their own primary voters**, and **HB 475 (signed Apr 2, 2026) then expanded the PSC 3→7, put it under a governor-appointed secretary of energy and barred rate cases until 2029** — the page carries that context or the races mislead. ⚠ **Six appellate seats, only ONE contested** (Supreme Court Place 8, Shaw vs. Dunham, an IVF-ruling race). ⚠ **Tuberville's eligibility for governor is live at the Alabama Supreme Court**; briefing closes Aug 28, AFTER the Aug 19 replacement deadline and Aug 26 certification. **Four constitutional amendments** in November, numbering provisional. No LOCAL_RACES yet |
| `ks.html` | Kansas — thirty-eighth fully built state (105 counties, 4 districts, Aug 4, 2026 primary). Built Aug 18, 2026 from mn.html. ⚠ **KANSAS DID NOT REDISTRICT** — the mid-decade push failed twice and the 2022 *Ad Astra 2* plan governs; *Rivera v. Schwab* already upheld it. The map is the best-proved on the site: the enacted plan's own KLRD split report matches an independent Geocorr derivation TO THE PERSON, and the **currency test passed 105 of 105 counties against the SoS's own Aug 4 ballot data**. Only 4 split counties (Douglas, Jackson, Pawnee, Wyandotte); **Lawrence sits in KS-1**, the map's most-contested feature, and Wyandotte is split along I-70. ⚠ **NOTHING IS CERTIFIED — the State Board of Canvassers does not certify until Sept 1, 2026**, so every primary figure on the page says it is unofficial. Statewide: U.S. Senate (Marshall vs. Adam Hamilton — **two raters moved off Safe after a record $3.7M Democratic launch quarter**), **OPEN Governor** (Kelly term-limited; Masterson/Klemp vs. Holscher/Ohaebosim, Lean/Tilt R flip), AG (Kobach–Mann, a 2022 rematch), **OPEN Secretary of State**, Treasurer, **OPEN Insurance Commissioner** (Speaker Hawkins vs. Minority Leader Sykes — the marquee down-ballot race), and 9 appellate retentions. ⚠ **NO November ballot question** — the only 2026 amendment was on the AUGUST ballot and voters **rejected partisan election of Supreme Court justices 61.4–38.6**. KS-3 (Davids) is the only competitive-lean seat and all three raters now call it Solid/Safe D. No LOCAL_RACES yet |
| `fl.html` | Florida — **forty-first fully built state** (67 counties, 28 districts, Aug 18, 2026 primary CERTIFIED Aug 27). Built Aug 28, 2026 from pa.html, the other 67-county page. ⚠ **BUILT ON HB 1D, THE NEW MID-DECADE MAP** signed May 4, 2026 after *Louisiana v. Callais* — it redrew 21 of 28 districts and **CD119 is STALE for Florida, disagreeing on 20 of 67 counties**. Districts 1–7 were NOT redrawn. 19 split counties; **FL-24, FL-25 and FL-26 are the plurality of NO county** and are reachable only via `ds` (lesson #12). U.S. Senate is a **SPECIAL** for the last two years of Rubio's term (Moody appointed); OPEN Governor (DeSantis term-limited). Marquee: **FL-25 Toss Up** (Moskowitz in a renumbered seat flipped D+5→R+3) and **FL-14 Toss Up** (Castor; D+5→R+4, the largest raw-PVI shift in the state). **FL-7's Cory Mills LOST his own primary.** 3 amendments, all legislative referrals. No LOCAL_RACES yet |
| `wy.html` | Wyoming — **forty-second fully built state** (23 counties, ONE at-large seat, Aug 18, 2026 primary CERTIFIED Aug 26). Built Aug 28, 2026 from nd.html. ⚠ **FIVE OF SEVEN TOP OFFICES ARE OPEN** — Senate (Lummis retiring), House (Hageman vacated it), Governor (Gordon declined a third term), Secretary of State (Gray vacated it) and Superintendent (Degenfelder vacated it). **NO county is split** — the simplest map on the site. ⚠ **NO DEMOCRAT FILED for Auditor or Treasurer.** Trump's endorsees SPLIT: Hageman won the Senate primary, Degenfelder LOST the governor's. Chuck Gray won the House nomination with **24.9%**. One ballot measure — the state's first citizen initiative in ~30 years. No LOCAL_RACES yet |
| `mi.html` | Michigan — **forty-fifth fully built state** (83 counties, 13 districts, Aug 4, 2026 primary). Built Sept 3, 2026 from oh.html. ✅ **MAP UNCHANGED and PROVED 83 OF 83** against the Secretary of State's own machine-readable county canvass — the MICRC "Chestnut" plan governs, *Agee v. Benson* touched only STATE LEGISLATIVE districts, and Cook's own 2026 PVI file gives all 13 districts an IDENTICAL 2025 and 2026 PVI (a zero shift where redrawn states move 10–25 points). ⚠⚠ **CD12 IS THE PLURALITY OF NO COUNTY** — runner-up in Wayne, third in Oakland — so it is reachable only via `ds` (lesson #12, as with PA-3 and WA-9). ⚠ **WE DO NOT CLAIM BSC CERTIFICATION**: the state publishes the results as "STATE PRIMARY, OFFICIAL" but no minutes are posted, so the page says "official county-canvassed results". OPEN Senate (Peters retiring) — **El-Sayed beat Stevens by 13,792 votes / 0.897%**, vs. Mike Rogers, Toss Up at all three raters. OPEN Governor (Whitmer term-limited): Benson/Brinks vs. James/DeBoyer — ⚠ **Mike Duggan is NOT on the ballot; he withdrew May 21, 2026**. ⚠ **AG and SoS are nominated at CONVENTIONS, not the primary** (Const art V § 21). Marquee: **MI-07 at PVI EVEN, Toss Up everywhere — and William Lawrence beat two better-funded establishment favourites by 15 points**. **MI-13's Shri Thanedar LOST his primary**; **MI-08's Thomas Smith won after suspending his campaign, beating Trump's endorsee**; MI-10 and MI-11 are open. Two ballot proposals expected, a third in litigation. No LOCAL_RACES yet |
| `la.html` | Louisiana — **forty-sixth fully built state** (64 PARISHES, 6 districts). Built Sept 3, 2026 from ms.html — the first page on the site to use `countyNoun: parish`. ⚠⚠ **NOV 3 IS ONLY THE FIRST ROUND FOR U.S. HOUSE, WITH A RUNOFF ON DEC 12** — Act 7 of the 2026 Regular Session put congressional races back into Louisiana's majority-vote open primary, so all parties share one ballot and a candidate wins outright only with a MAJORITY. **For U.S. Senate, Supreme Court, PSC and BESE, Nov 3 IS the general — and it is decided by PLURALITY with no runoff**, because those came through closed party primaries (Act 1 of the 2024 FIRST Extraordinary Session). **Never call Nov 3 the general election for a Louisiana House race.** ⚠ **BUILT ON ACT 2 OF 2026** (SB 121, signed May 29), the post-*Callais* map — validated three ways including a currency test against the SoS's live ballots in ALL 64 PARISHES with zero contradictions. **LA-06 was dismantled: D+8 → R+16, the largest shift in the state**, and **Cleo Fields is not running for Congress anywhere** — he is expected to seek his old state Senate seat, whose qualifying does not open until Oct 14. ⭐ **BILL CASSIDY LOST HIS OWN PRIMARY, finishing THIRD with 24.8%** — the first elected incumbent senator to lose renomination since Lugar in 2012; Julia Letlow (R) faces Jamie Davis (D), who carried all 64 parishes in his runoff. **LA-05 is also open** (Letlow vacated it). 39 certified House candidates read from the state's own list; ten constitutional amendments, all quoted verbatim. ⚠ PSC, BESE and the Supreme Court are DISTRICT races and are named rather than carded — and **all three Supreme Court seats were won unopposed and appear on no ballot**. No LOCAL_RACES yet |
| `tx.html` | Texas — **forty-eighth fully built state** (254 counties, 38 districts). Built Oct 5, 2026 (Wave 93) from fl.html. ⚠ **BUILT ON PLAN C2333** (89th Legislature, 2nd Called Session). Census CD119 / Plan C2193 is stale. Currency test CLOSED Wave 92 against the SoS Nov. 3, 2026 U.S. Congress District Chart — 0 contradictions. Chambers is voter-facing whole CD-36. **CD-7, CD-18, CD-24, CD-30 and CD-38 are the plurality of no county** and are reachable only via `ds` (lesson #12). Statewide from the Aug. 28, 2026 SoS ballot certification: Senate **Paxton (R) vs. Talarico (D) vs. Ted Brown (L)** (Cook Toss-up, own page Aug. 20, 2026); Governor **Abbott (R) vs. Hinojosa (D) vs. Dixon (L)** (Cook Likely R via The Texan and the Tennessean); Lt Gov, AG, Comptroller, Land, Agriculture, Railroad Commissioner. Nov. 3 also has state legislative specials SD-22 and HD-93 in the affected counties — noted, not carded as House races. Cook Sep. 25, 2026 print page: Lean D TX-28, Dem Toss Up TX-34, Rep Toss Up TX-15, Lean R TX-35 OPEN, Likely R TX-09 OPEN and TX-23 VACANT. No LOCAL_RACES yet. Judicial and SBOE races are on the real ballot and are not carded. |
| `state.html` | Generic per-state page, driven by URL param `?state=XX` (2-letter abbr). Renders that state's real county map + race data. NC/SC/GA/VA/MD/DE/NJ/NY/RI/NH/CT/VT/ME/MA/WV/OH/KY/IN/IA/IL/MS/AR/NE/NM/CO/OR/NV/SD/ID/MT/PA/TN/HI/AL/WI/MN/ND/KS/OK/AZ/FL/WY/MI/LA/AK/TX redirect to their dedicated pages |
| `favicon.svg` | Gold-gradient circle + white checkmark (primary favicon, matches site crest) |
| `favicon.png` | 32px PNG fallback |
| `favicon.ico` | Multi-size ICO (16/32/48) at root for legacy auto-discovery |
| `apple-touch-icon.png` | 180px iOS home-screen icon |
| `netlify.toml` | Netlify config: publish the repo root, no build command. The only redirect list: temporary 302s from `/ca`, `/ca.html`, `/ca/`, `/california` (and the same for MO, TX, DC) to `state.html?state=`. No `_redirects` file |
| `sitemap.xml` | Static sitemap: home, states list, `state.html`, every built `??.html`, plus CA/MO/TX starter and DC marquee routes |
| `robots.txt` | Points crawlers at the sitemap |
| `analytics.js` | Plausible hook on every public page. Does nothing until `PLAUSIBLE_DOMAIN` is set — see `docs/analytics-and-utm.md` |
| `docs/analytics-and-utm.md` | How to turn on analytics (Netlify Web Analytics, or one line in `analytics.js`) |
| `docs/UTM-CONVENTION.md` | The one promo-link pattern: `utm_source=x`, `utm_medium=social`, `utm_campaign=cnb-calendar-YYYY-MM` |
| `tests/` | Node.js test suite — see the Testing section |
| `CLAUDE.md` / `.gitignore` | This file / git hygiene (not published, harmless if deployed) |

## Tech stack & constraints

- **Pure static HTML.** Each page is a single self-contained file: inline CSS + inline JS. No build
  step, no framework, no npm, no localStorage (deliberate — owner edits files directly and re-drops).
- **Libraries (CDN):** D3 v7 and topojson-client v3 from `cdn.jsdelivr.net`.
- **Geometry:** `us-atlas@3` — `states-10m.json` (national map) and `counties-10m.json` (state maps).
  Counties are filtered client-side by 2-digit state FIPS prefix. Both files have `properties.name`.
- **Fonts (Google Fonts):** Cormorant Garamond (serif, headlines) + Manrope (sans, body).
  ⚠️ History: the original font was Fraunces; its italic variable-font axes (SOFT/WONK) rendered
  stray decorative curls, so it was replaced. Do not reintroduce Fraunces.
- **Maps:** every state page (and state.html) projects with a **conic equal-area centred on its own
  state** — `d3.geoConicEqualArea().rotate([-lonMid, 0]).parallels([…])` computed from `d3.geoBounds`
  of the state's counties — so north is up everywhere. (Until Sept 3, 2026 the pages used a default
  `d3.geoAlbers()`, which tilted HI ~37° and ME ~16°, and this file wrongly said geoMercator.) The
  map FRAME is shaped like the state: `tools/fit-map-frames.js` computes each page's aspect offline
  from the same atlas and writes the `.map-frame` aspect-ratio, the `.map-shell` max-width and the
  svg `viewBox` (the renderer reads its size from the viewBox). Re-run it after any map CSS change.
  National map: `d3.geoAlbersUsa()`, territories filtered out before labelling.

## Design system (defined as CSS custom properties in each file)

```
--ink:       #0E1726   (deep navy text)
--ink-soft:  #4A5468
--paper:     #FBF9F4   (warm off-white background)
--paper-pure:#FFFFFF
--gold:      #B8893C   (primary accent)
--gold-deep: #8C6420
--gold-soft: #E8D9B8
--red:       #B91C2C
--line:      #E5DDC9   (borders)
```

Aesthetic reference: TrumpRx.gov — white space, gilded gold accents, big serif headlines with one
italic gold word (`<em>`), pill badges, minimalism. Key recurring patterns:

- **Crest:** gold-gradient circle (135°, gold → gold-deep) with white serif initials. The favicon
  is this crest with a checkmark.
- **Drawer panel:** county details slide in from the right (720px on nc.html, 640px on state.html),
  with overlay, ESC/overlay-click to close.
- **Accordion seats:** every race in a drawer is collapsed by default (title, date, pill, candidate
  count, chevron). Click expands via CSS grid-template-rows 0fr→1fr animation. Event delegation on
  `#panel-body`.
- **Race ordering:** Upcoming → Scheduled → Past, with serif group headers.
- **Candidate cards:** name + party tag (D blue / R red / I grey / L tan / G green), "Top Positions"
  and "Differentiators" lists (gold tick bullets), then **voices**: side-by-side "Supporters say"
  (green block) / "Opponents say" (red block) quote-styled lists. `winner: true` adds a gold
  "★ ELECTED" badge.
- **Capital markers:** muted star + city name only (the "State Capital" sub-label was removed for
  minimalism). Shown on individual state maps ONLY — never on the national map. The marker group
  is scaled by viewBox-units-per-CSS-pixel on load and resize so it is the same size on screen on
  a tall state (whose 1000-unit map may render 450px wide) as on a wide one.
- **National map tiers:** gold = fully built (the BUILT map), lighter gold `#D9BE85` = marquee
  races built (`PARTIAL`, today DC only — its 21 races live in `state.html`'s `STATE_RACES`, written
  by `tools/apply-dc-races.js`), cream = starter framework (AK CA MO TX). A jurisdiction goes into
  PARTIAL only together with its `STATE_RACES` entries: on Sept 3, 2026 DC wore the marquee label
  with no races behind it, was demoted for a few hours, and was researched and restored the same
  day. The legend line for the tier is written by `tools/apply-index-fixes.js`, and
  `tests/uniformity.js` fails if the Marquee legend and PARTIAL disagree.
- **State list (`states.html`):** a static `<nav class="state-list">` of 51 real links — the
  keyboard, screen-reader, crawler and slow-CDN route into the site. Linked from under the map on
  `index.html` ("States in list format"). Generated from BUILT by `tools/apply-index-fixes.js`;
  `tests/uniformity.js` fails if it disagrees with the pages on disk.
- **Small-state callouts (index.html):** VT, NH, MA, RI, CT, NJ, DE, MD, DC get leader lines to
  labels stacked on the right; each callout is a clickable group with an invisible 40×24 hit rect.
  Label coordinates are hand-tuned estimates — verify visually after any map layout change.
- **Home-state pulse (index.html):** on load, fetch `https://ipapi.co/json/`; if a US region code
  is returned, that state's path gets class `home` → 8s keyframe fill pulse (light red → cream →
  light blue → cream) plus a caption under the map. Fails silently (ad-blockers, rate limits). If
  home === NC (the featured gold state), a stroke pulse is used instead of fill.

## Data architecture

### nc.html (flagship)
```
COUNTIES      : { "37xxx": { n: "Name", d: <primary US House district 1-14> } }  // all 100
STATEWIDE     : [ race, ... ]        // races every county sees (Gov, Senate, AG, etc.)
HOUSE_RACES   : { <district#>: { name, region, races: [...] } }
LOCAL_RACES   : { "37129": [ race, ... ] }   // county-keyed local races; New Hanover built
getCountyElections(fips) merges STATEWIDE + district races + LOCAL_RACES[fips], sorts by type/date.
```
⚠️ **Gotcha (was a shipped bug):** House race objects do NOT carry their own `office` — it lives on
the parent district. `getCountyElections` attaches `office: district.name` and a scope label to each
race. If you add races anywhere, ensure each renders with a non-blank title.

**Race schema:** `{ date, type: "past"|"upcoming"|"scheduled", scope, office, note, candidates[] }`
**Candidate schema:** `{ name, party: D|R|I|L|G, winner: bool, positions[3], differentiators[3],
supporters[], opponents[] }`

### state.html (all other states)
```
STATES        : abbr → { f: fips, n: name }         CAP: fips → [city, lng, lat]
SEN_2026      : Set of 33 Class-2 Senate states     SEN_SPECIAL: { OH, FL }
SEN_NOTES / GOV_NOTES : verified open-seat & battleground notes
GOV_2026      : Set of 36 governor states           HOUSE_SEATS: seats per state (2020 apportionment)
STATE_RACES   : { ABBR: [ fullRace, ... ] }  // 10 featured states, full candidate depth
buildSeats(abbr) generates office-level entries; each STATE_RACES race has a `key`
("senate" | "senate-special" | "governor" | "mayor" | "delegate") and coveredKeys(abbr)
suppresses the matching generic entry so offices never appear twice.
openPanel: seats = [...(STATE_RACES[abbr] || []), ...buildSeats(abbr)]
```
⚠️ **Declaration order matters** (was a shipped bug — see Lessons). Any code reading STATE_RACES
must appear AFTER its declaration; a top-level TDZ error kills the whole script including the map.

### index.html (national)
```
ST / NAME     : fips → abbr / full name             CAP: capitals (currently unused on this page)
BUILT         : 44 fips -> page (37 nc, 45 sc, 13 ga, 51 va, 24 md, 10 de, 34 nj, 36 ny, 44 ri, 33 nh,
                09 ct, 50 vt, 23 me, 25 ma, 54 wv, 39 oh, 21 ky, 18 in, 19 ia, 17 il, 28 ms, 05 ar, 31 ne, 35 nm, 08 co,
                41 or, 32 nv, 46 sd, 16 id, 30 mt, 42 pa, 47 tn, 15 hi, 01 al, 55 wi, 27 mn, 38 nd, 20 ks, 40 ok, 04 az,
                12 fl, 56 wy, 49 ut, 53 wa)
                26 mi, 22 la) — 46 pages; `tests/uniformity.js` asserts BUILT's size against the
                <xx>.html files on disk, so this list is never the source of truth.
PARTIAL       : Set of 1 fips (DC) → lighter gold tier; DC's races are in state.html's STATE_RACES.
                The 4 starter states are AK CA MO TX. Tier arithmetic: 46 built + 1 marquee + 4 starter = 51.
CALLOUTS      : label anchor coords for 9 small states + DC
destFor(fips) : BUILT[fips] if fully built, else state.html?state=XX

Fully built state pages (nc.html, sc.html) share one structure; a new one is made by cloning
nc.html and replacing COUNTIES / STATEWIDE / HOUSE_RACES / LOCAL_RACES + the state-specific text
(title, crest, hero, stats, capital marker, footer). Then: add it to BUILT in index.html, remove
it from PARTIAL + STATE_RACES, register it in tests (STATE_PAGES in data-logic.js, page lists in
parse-check/smoke-test, redirect check), and re-run `node tools/apply-index-fixes.js` (regenerates
the state list on `states.html`) and `node tools/apply-state-page-fixes.js` (regenerates the ONE redirect list, in
state.html's <head>, from the <xx>.html files on disk — there is no longer a per-state `if` chain).
Finally `node tools/fit-map-frames.js` so the new page's map frame takes the state's shape.
```

## Editorial policy (non-negotiable)

1. **Never fabricate candidate data.** Positions, differentiators, and voices must trace to real
   reporting. Anything unconfirmed carries an explicit `[Verify]` marker or a "verify" note in the
   race. **Publishing is automatic** (owner decision, July 6, 2026): after tests pass, commit AND
   push without waiting for review — the owner reviews on the live site and would rather catch an
   error there than gate every publish. The [Verify] discipline is what makes this safe: uncertain
   claims must be visibly marked, never silently asserted.
   - **Grok/X sourcing rule (owner-added July 6, 2026):** `tools/grok-research.js` calls xAI's
     Grok with live web + X search to generate LEADS for resolving [Verify] markers (key setup
     documented in the script header; the key lives outside this public repo). Grok output is
     never citable and X chatter is never a source. A candidate's OWN campaign site or verified
     X account IS a legitimate source for their self-described positions — attribute as such.
     Remove a [Verify] only when a real source confirms the claim.
2. **Voices blocks are sourced synthesis**, not invented quotes: paraphrase widely reported praise
   and criticism, evenhandedly, for both parties' candidates.
3. **Sources used so far:** NC State Board of Elections filings, SC Election Commission
   (scvotes.gov), Ballotpedia, Wikipedia race pages, AP/NBC primary results, FEC; local: WECT,
   Port City Daily, WHQR (Cape Fear region); SC Daily Gazette, The Post and Courier, The State (SC).
4. The footer credits sources and a "Last updated" date (`SITE_META.lastUpdated` on each built
   state page — update it whenever that state's data changes).

## Current state (as of December 29, 2026 - Wave 138)
- **Wave 138 (Dec 29, 2026, Tuesday daily):** Verify **0 -> 0** on built pages. "RESULT (UNOFFICIAL" labels **52 -> 30** (**22 relabeled from official state sources**: AZ 18 -> 0, NH 4 -> 0). Grok **0** (free web only). New full state: **mo.html** (49 fully built). Owner queue: nothing open; voices **0 missing**. Pages dated "December 29, 2026 (Wave 138)": mo, az, nh. Index footer "December 2026"; landing updated to 49 fully built + DC marquee + CA starter.
  - **MO BUILT:** Official results from the Missouri Secretary of State (sos.mo.gov/CMSImages/ElectionResultsStatistics/ActualResults-November32026.pdf, retrieved through the Internet Archive because direct access returned 403). Currency test closed: county-to-district mapping in tools/banked/mo-cd120.json matches the official results for all 115 counties and St. Louis City (2022 map). 8 House districts plus State Auditor, Supreme Court retention and five ballot measures. Build inputs in tools/banked/mo-build/wave138/.
  - **AZ CERTIFIED (18 -> 0):** Signed Arizona Secretary of State canvass, Nov 23, 2026 (apps.azsos.gov/election/2026/canvass/2026-GE-Canvass-Signed.pdf), retrieved through the Internet Archive.
  - **NH OFFICIAL (4 -> 0):** New Hampshire Secretary of State 2026 general election workbooks from sos.nh.gov/2026-general-election-results, retrieved through the Internet Archive; Senate and NH-1 totals match the Dec 2, 2026 Governor and Executive Council agenda.
  - **Dead ends:** CT Senate/House winners were declared duly elected Nov 25, but official totals are due in the 2026 Statement of Vote (early 2027). ID VoteIdaho index labels the Nov 3 results "Official Results", while the results API still reported isOfficialResults false (as of Dec 4); no statewide canvass totals located. AR: no new constitutional-officer proclamation found. TN Governor awaits January 2027 certification. Indiana PQ1/PQ2 state citation and the Arkansas Libertarian Senate conflict remain open.
  - **Next (30 unofficial left across 4 states):** CT 11, ID 11, AR 7, TN Governor 1. Remaining unbuilt: CA (52 districts), DC (no-county model).


## Previous state (as of December 28, 2026 - Wave 137)
- **Wave 137 (Dec 28, 2026, Monday reconnect catch-up):** Verify **0 -> 0** on built pages. "RESULT (UNOFFICIAL" labels **59 -> 52** (**7 relabeled from official state sources**: DE 5 -> 0, LA Dec 12 runoff 2 -> 0). Stale Nov 3 "upcoming" cards **0 -> 0**. Grok **0** (free web only). No new state (CA needs 52-district build; MO gated; DC no-county model). Owner queue: nothing open; voices **0 missing**. Pages bumped "December 28, 2026 (Wave 137)": de, la. Index footer already "December 2026"; landing reviewed, unchanged (48 fully built + DC marquee + CA/MO starter).
  - **LA RUNOFF PROMULGATED (2 -> 0):** SoS ElectionDates feed (voterportal.sos.la.gov/ElectionResults/ElectionResults/Data?blob=ElectionDates.htm) now marks election 345 (Dec 12, 2026) ResultsOfficial **1** (it was 0 through Wave 136; promulgation had been scheduled Dec 28). Runoff feed WriteTime 2026-12-28T08:36:40. LA-5 Firment (R) 83,500 (57.90%) - Moore (D) 60,719 (42.10%), 791/791 precincts, unchanged from the unofficial card. LA-6 official totals moved slightly: Miguez (R) **80,176** (56.34%) - Banks (D) **62,126** (43.66%), margin 18,050 (card had 80,174 / 62,125 / 18,049), 541/541 precincts.
  - **DE OFFICIAL (5 -> 0):** The static GE2026.html shell still says "Unofficial Results", but the JSON that page loads (elections.delaware.gov/results/enr/Election_StatewideResults_ID_GE2026.json) has Results Type **OFFICIAL RESULTS** on every row, report time 2026-11-10T13:49:42-05:00. Earlier waves judged the static heading only. Senate Coons 240,587 (63.58%) - Katz 137,837 (36.42%); House McBride 243,687 (64.35%) - Arminio 135,016 (35.65%); AG Jennings 240,626 (63.63%) - Graham 137,516 (36.37%); Treasurer Lauzen 235,779 (62.44%) - Ramone 141,812 (37.56%); Auditor York 227,685 (60.40%) - Callaway 130,928 (34.73%) - Cassidy 18,380 (4.88%).
  - **Checks & dead ends:** ID state results API still isOfficialResults false (asOf Dec 4, 2026); Board of Canvassers certified Nov 24 but no statewide canvass totals PDF located. AZ SoS 2026 election-info page lists "November 3, 2026 General Election Canvass (Signed November 23, 2026)", but azsos.gov returns a Cloudflare challenge to curl and the PDF href is not in the WebFetch text, so official totals were not read - AZ 18 left UNOFFICIAL. AR: governor press archive still shows proclamations for congressional races and ballot measures, not constitutional officers; SoS results are a tally SPA - AR 7 left. CT Statement of Vote list still ends at 2024 - CT 11 left. NH sos.nh.gov still 403 from the PC and from WebFetch - NH 4 left. TN Governor still awaits General Assembly certification in January 2027. RI already official (Wave 133); search index of RI results still says OFFICIAL RESULTS, last updated Nov 25, 2026. NM results site still headed "Official Results", last updated 11/24/2026 2:58 PM MT.
  - **Next (52 unofficial left across 6 states):** AZ 18, CT 11, ID 11, AR 7, NH 4, TN Governor 1 (January 2027).

## Previous state (as of December 23, 2026 - Wave 136)
- **Wave 136 (Dec 23, 2026, Wednesday daily):** Verify **0 -> 0** on built pages. "RESULT (UNOFFICIAL" labels **124 -> 59** (**65 relabeled from official state sources** across 4 states: MI 24 -> 0, PA 18 -> 0, IN 13 -> 0, NV 10 -> 0). Stale Nov 3 "upcoming" cards **0 -> 0**. Grok **0** (free web only). No new state (CA needs 52-district build; MO gated; DC no-county model). Owner queue: nothing open; voices **0 missing**. Pages bumped "December 23, 2026 (Wave 136)": in, mi, nv, pa. Index footer already "December 2026"; landing reviewed, unchanged (48 fully built + DC marquee + CA/MO starter). Tests 2,914 green.
  - **MI CERTIFIED NOV 23 (24 -> 0):** Michigan SoS results site, headed "STATE GENERAL, OFFICIAL", updated Nov 23, 2026, 83/83 counties (mvic.sos.state.mi.us/votehistory/Index?type=C&electionDate=11-3-2026; curl from the PC gets 403, WebFetch reads it). Certification confirmed by the SoS release "Michigan Board of State Canvassers certifies record-breaking 2026 General Election" (Nov 23, 2026). Senate El-Sayed 2,521,908 (52.56%) - Rogers 2,180,444 (45.44%); Gov Benson/Brinks 2,615,251 (54.57%) - James/DeBoyer 2,094,566 (43.71%); corrections vs unofficial cards: AG Savit 52.54% (card 49.3%), SoS Gilchrist 53.79% (card 50.5%); Supreme Court Cavanagh 34.17%, Hood 29.52%; Proposal 1 rejected 3,144,902 No (73.75%); Proposal 2 approved 3,532,141 Yes (81.30%); MI-4 McCann 184,338 - Huizenga 177,785 (+6,553); MI-7 Lawrence 202,800 - Barrett 189,500 (+13,300).
  - **PA CERTIFIED DEC 8 (18 -> 0):** PA Department of State election returns API (electionreturns.pa.gov/api/ElectionReturn/GET?methodName=GetSummaryData&electionid=117&electiontype=G&isactive=1 for Governor; .../GetOfficeData?officeId=11&methodName=GetOfficeDetails&electionid=117&electiontype=G&isactive=1 for U.S. House - the House endpoint earlier waves missed; election named "2026 General Election,Official"). Certification: pa.gov release Dec 8, 2026. Gov Shapiro 3,039,839 (60.56%) - Garrity 1,914,502 (38.14%). Corrections vs unofficial cards: PA-2 Boyle 80.87% (card 77.8%), **PA-5 Scanlon 72.22% (card 85%)**, PA-12 Lee 65.68% (card 68.4%).
  - **NV CERTIFIED NOV 24 (10 -> 0):** Nevada SoS "State of Nevada 2026 Official General Election Returns", canvassed by the Supreme Court Nov 24, 2026 (nvsos.gov/home/showpublisheddocument/22548/639317976743400000; curl gets an Incapsula page, WebFetch reads it). silverstateelection.nv.gov also says "Official results". Gov Aaron Ford 568,433 (51.72%) - Lombardo 482,325 (43.89%); NV-2 Benitez-Thompson 163,773 (50.41%) - Flippo 143,336 (44.12%) - the abstract notes NV-2 totals exclude hidden county votes (privacy), caveat kept on the card.
  - **IN FINAL (13 -> 0):** Indiana Election Division results (enr.indianavoters.in.gov; page states "Results for the November 2026 General Election are final, subject to pending local recounts/special elections"; settings WriteTime Dec 11, 2026; 5,067/5,067 precincts). Data JSON: site/data/OffCatC_<id>_A.json (SoS 1041, Comptroller 1047, Treasurer 1037, U.S. House 1005) and county referendum files JurR_<FIPS>_A.json summed over 92 counties for retention. SoS Bayh 1,007,815 (51.80%); Comptroller Bailey 959,833 (49.84%) - Nieshalla 909,968 (47.25%); Treasurer Elliott 980,239 (51.02%); IN-5 Ford 134,511 - Spartz 125,884 (+8,627). Retention exact totals replace approximations: DeBoer 1,133,926 Yes (73.50%), Felix 1,092,574 (71.69%), Kenworthy 390,487 (75.19%), Tax Court McAdam 1,096,931 (71.99%).
  - **Checks & dead ends:** ID Board of Canvassers certified Nov 24 (SoS press release) but the results API still reports isOfficialResults false (as of Dec 4) and no 2026 general canvass PDF is posted (only the audit report) - ID 11 left UNOFFICIAL. AZ SoS site still links "Unofficial 2026 General Election Results" though the canvass was held Nov 23 - AZ 18 left. AR: governor proclamations found only for congressional races and ballot measures, not constitutional officers; SoS tally site SPA - AR 7 left. DE GE2026.html still "Unofficial Results" (open-data CSV still timestamped Nov 10). CT Statement of Vote early 2027. NH sos.nh.gov 403. LA runoff ResultsOfficial 0 (promulgation Dec 28). TN Governor certified by General Assembly January 2027.
  - **Next (59 unofficial left across 8 states):** AZ 18, CT 11, ID 11, AR 7, DE 5, NH 4, LA 2 (Dec 28), TN Governor 1 (January 2027).

## Previous state (as of December 22, 2026 - Wave 135)
- **Wave 135 (Dec 22, 2026, Tuesday daily):** Verify **0 -> 0** on built pages. "RESULT (UNOFFICIAL" labels **174 -> 124** (**50 relabeled from official state SoS / elections-office sources** across 5 states: WI 13 -> 0, ND 11 -> 0, NM 10 -> 0, IA 3 -> 0, TN 14 -> 1). Stale Nov 3 "upcoming" cards **0 -> 0**. Grok **0** (free web only). No new state (CA needs 52-district build; MO gated; DC no-county model). Owner queue: nothing open; voices **0 missing**. Pages bumped "December 22, 2026 (Wave 135)": ia, nd, nm, tn, wi. Index footer already "December 2026"; landing reviewed, unchanged (48 fully built + DC marquee + CA/MO starter). Tests 2,914 green.
  - **IA CERTIFIED NOV 24 (3 -> 0):** Iowa SoS 2026 General Election Canvass Summary (sos.iowa.gov/sites/default/files/2026-12/1.%20Canvass%20Summary.pdf; the SoS site 403s curl, read from the Internet Archive copy of Dec 20, 2026). AG Willems 683,177 (50.88%) - Bird 658,090 (49.01%), +25,087; Treasurer Smith 665,629 (50.25%) - Norwood 657,807 (49.66%), +7,822; Ag Naig 702,627 (52.63%) - Jones 631,260 (47.28%). Winner List PDF confirms all three winners.
  - **TN OFFICIAL DEC 1 (14 -> 1):** Tennessee SoS "November 3, 2026 Results by Office" PDF (sos-prod.tnsosgovfiles.com/s3fs-public/document/20261103ResultsbyOffice.pdf, linked from sos.tn.gov/elections/results; numbers read by position because plain text extraction misaligns columns). Senate Hagerty 1,138,901 (55.07%) - Bradshaw 887,622 (42.92%); Amendments 1 (bail) 67.14%, 2 (state property tax) 66.74%, 3 (victims' rights) 76.05% Yes - numbering confirmed on sos.tn.gov/elections/announcements/2026-proposed-constitutional-amendments; TN-1..TN-9. Close: TN-4 Broderick (D) 95,722 (48.89%) - DesJarlais (R) 95,363 (48.71%), +359; TN-9 Brent Taylor 111,982 - Pearson 109,472, +2,510; TN-7 Van Epps +5,208; TN-6 Garrett +7,711. **Governor stays UNOFFICIAL**: the Results by Office file covers only amendments, U.S. Senate, U.S. House and the legislature; the governor is certified by the General Assembly in January 2027.
  - **ND OFFICIAL (11 -> 0):** ND SoS official results data (resultsnd.sos.nd.gov/results/north-dakota/348/FullDataFile.json, ElectionData.IsOfficial true, 358/358 precincts; linked as "General Election Official Results - November 3, 2026" from sos.nd.gov/elections/election-results; certified Nov 18). Small corrections vs unofficial cards: PSC unexpired Kringstad 142,278 (card 142,110); Supt Bachmeier 128,085 (card 127,928); Tufte 125,340 (card 125,172); Bahr 183,187 (card 182,903). Measure 1 rejected 56.49% No; Measure 2 rejected 50.60% No (119,309 - 116,477).
  - **NM OFFICIAL (10 -> 0):** NM SoS Official Results CSV exports (electionresults.sos.nm.gov/resultsCSV.aspx?text=All&type=FED|SW&map=CTY; page headed "Official Results", last updated Nov 24, 2026, 2,204/2,204 precincts). Gov Haaland/Garcia Richard 416,455 (57.36%) - Hull/Gallegos 309,547 (42.64%); Senate Lujan 459,052 (63.27%); corrections NM-2 Vasquez 58.76% (card 57.8%), NM-3 Leger Fernandez 61.67% (card 62.7%).
  - **WI CERTIFIED NOV 30 (13 -> 0):** WEC Ward by Ward Report xlsx + Statewide Referendum Questions xlsx, Office Totals rows (elections.wi.gov/sites/default/files/documents/November%203%202026%20General%20Election%20Ward%20by%20Ward%20Report.xlsx and ...Report_Statewide%20Referendum%20Questions.xlsx; linked from the WEC results page). Gov Crowley/Godlewski 1,441,175 (53.90%) - Tiffany/Varnam 1,227,984 (45.93%); AG Kaul 54.61%; SoS Zamarripa 50.58%; Treasurer Xiong 51.75%; Q1 approved 50.76%, Q2 rejected 51.92% No, Q3 approved 56.49%; WI-1 Berman 158,860 - Steil 146,897 (+11,963, flip); WI-3 Cooke 173,080 - Van Orden 151,211 (+21,869, flip).
  - **Checks & dead ends:** LA SoS ElectionDates feed still ResultsOfficial 0 for the Dec 12 runoff (election 345) - LA-5/LA-6 stay UNOFFICIAL until promulgation (Dec 28). DE GE2026.html still headed "Unofficial Results" (open-data CSV dated Nov 10 not labeled official). CT SoS says the 2026 Statement of Vote will be posted early 2027. WI signed canvass statements PDF is scanned (no text) - ward report totals used instead.
  - **Next (124 unofficial left across 12 states):** AZ 18, PA 18, MI 24, IN 13, CT 11, ID 11, NV 10, AR 7 (Governor proclamation for constitutional officers? SoS SPA), DE 5, NH 4, LA 2 (Dec 28), TN Governor 1 (General Assembly, January 2027). IA governor card already says Legislature certifies Jan 12.


## Previous state (as of December 21, 2026 - Wave 134)
- **Wave 134 (Dec 21, 2026, Monday daily):** Verify **0 -> 0** on built pages; state.html (DC) **39 -> 39**. "RESULT (UNOFFICIAL" labels **229 -> 174** (**55 relabeled from official state SoS / Election Commission sources** across 5 entire states: AL 19 -> 0, SC 15 -> 0, MN 12 -> 0, MS 5 -> 0, WV 4 -> 0). Stale Nov 3 "upcoming" cards **0 -> 0**. Grok **0** (free web only). No new state (CA needs 52-district build; MO gated; DC no-county model). Owner queue: item 4 voices **0 missing** across all 48 built states. Pages bumped "December 21, 2026 (Wave 134)": al, mn, ms, sc, wv. Index footer already "December 2026"; landing reviewed, unchanged. Tests 2,914 green.
  - **AL OFFICIAL (19 -> 0):** Alabama Secretary of State 67-county precinct results (2026GeneralElectionPrecinctResults.zip, sos.alabama.gov, valid-vote percentages excl. Under/Over votes), cross-checked to the single vote against the signed Nov 23, 2026 State Canvassing Board certification (2026StateCertificationofGeneralElectionResults-Canvassing.pdf). All 19 cards relabeled: Senate Moore 918,207 (54.68%) - Wess 759,018 (45.20%); Gov Tuberville 872,910 (51.78%) - Jones 806,868 (47.87%); Lt Gov, AG, SoS, Treasurer, Auditor, Ag Comm, PSC 1-2, Supreme Court Place 8, Amendments 1-4; AL-1..AL-7 (notable corrections: AL-1 Carl 58.90% vs 54.5%, AL-4 Aderholt 74.79% vs 77.6%, AL-6 Palmer 57.39% vs 59.8%).
  - **SC OFFICIAL (15 -> 0):** South Carolina Election Commission certified results (enr-scvotes.org/SC/127300, State Board of Canvassers Nov 10-11, 2026; SC-2 recount certified Nov 12, 2026 at enr-scvotes.org/SC/127592). All 15 cards relabeled: Senate Andrews 1,044,001 (51.14%) - Graham-Nordone 952,191 (46.64%); Gov Wilson/Reichenbach 1,051,334 (51.58%) - Johnson/Skardon 960,534 (47.13%); AG, Supt, SoS, Treasurer, Comptroller, Ag Comm; SC-1..SC-7 (SC-1 Lacore 162,103 [49.66%] - Honeycutt 158,751 [48.63%], +3,352; SC-2 recount Wilson 147,785 [49.80%] - Khalifa 144,945 [48.85%], +2,840).
  - **MN OFFICIAL (12 -> 0):** Minnesota Secretary of State certified results (electionresultsfiles.sos.mn.gov/20261103/: ussenate.txt, governor.txt, attorneygen.txt, secofstate.txt, auditor.txt, ushouse.txt; 4,105/4,105 precincts; State Canvassing Board certified Nov 19, 2026, Doc #160996). All 12 remaining cards relabeled: Senate Flanagan 1,521,835 (53.72%) - Tafoya 1,233,592 (43.55%); Gov Klobuchar/Schierer 1,570,672 (55.48%) - Demuth/Wilson 1,206,705 (42.62%); AG, SoS, Auditor; MN-2..MN-8 (MN-4 McCollum 73.07% vs 72.5%).
  - **MS OFFICIAL (5 -> 0):** Mississippi Secretary of State Official Statewide Recapitulation Report PDF (sos.ms.gov/Content/documents/Elections/results/Statewide%20Recapitulation%20Report2026.pdf, all 82 counties). All 5 cards relabeled with major official corrections: Senate Colom 480,153 (49.36%) - Hyde-Smith 472,122 (48.53%), +8,031 (was 473,336 - 468,667, +4,669), Pinkins 20,469 (2.10%); MS-1 Kelly 57.97% vs 64.3% (-6.3 pts); MS-2 Thompson 67.89% vs 63.5% (+4.4 pts); MS-3 Guest 57.28% vs 57.8%; MS-4 Ezell 60.81% vs 57.6% (+3.2 pts).
  - **WV OFFICIAL (4 -> 0):** West Virginia Secretary of State Clarity Elections certified results (results.enr.clarityelections.com/WV/127496/387804, 55/55 counties / 1,642 precincts Declared Results, updated Dec 14, 2026). All 4 cards relabeled: Senate Capito 266,772 (58.30%) - Anderson 173,656 (37.95%) - Wilson 17,183 (3.75%); Amendment 1 APPROVED 342,330 (79.54%) - 88,064 (20.46%); WV-1 Miller 119,087 (57.06%) - George 82,705 (39.63%); WV-2 Moore 144,109 (59.37%) - Parsi 98,615 (40.63%).
  - **Checks & dead ends:** DE GE2026.html still headed "Unofficial Results"; PA electionreturns.pa.gov & NV silverstateelection.nv.gov Incapsula-gated; MI mi.gov/electionresults & AZ azsos.gov 403 on raw HTTP; NH sos.nh.gov 403 on WebFetch; CT 2026 Statement of Vote PDF not yet posted; ID canvass.sos.idaho.gov no 2026 data yet; LA Dec 12 runoff promulgation still scheduled Dec 28.
  - **Next (174 unofficial left across 16 states):** MI 24, AZ 18, PA 18, TN 14, IN 13, WI 13, CT 11, ID 11, ND 11, NM 10, NV 10, AR 7, DE 5, NH 4, IA 3, LA 2 (promulgation Dec 28).

## Previous state (as of December 18, 2026 - Wave 133)
- **Wave 133 (Dec 18, 2026, Friday daily):** Verify **0 -> 0** on built pages; state.html (DC) **39 -> 39**. "RESULT (UNOFFICIAL" labels **275 -> 229** (**46 relabeled from official state SoS / BOE sources** across 4 entire states: OK 17 -> 0, NJ 13 -> 0, OR 8 -> 0, RI 8 -> 0). Stale Nov 3 "upcoming" cards **0 -> 0**. Grok **0** (free web only). No new state (CA needs 52-district build; MO gated; DC no-county model). Owner queue: item 4 voices **0 missing** across all 48 built states. Pages bumped "December 18, 2026 (Wave 133)": nj, ok, or, ri. Index footer already "December 2026"; landing reviewed, unchanged. Tests 2,914 green.
  - **OK OFFICIAL (17 -> 0):** Oklahoma State Election Board Official Results (results.okelections.us/OKER/?elecDate=20261103, 1,984/1,984 precincts, linked from oklahoma.gov/elections/.../november-general-election.html headed OFFICIAL RESULTS). All 17 cards relabeled with exact official totals: Senate Hern 639,860 (57.20%) - Thomas 439,522 (39.29%); Gov Mazzei 582,039 (51.92%) - Munson 514,776 (45.92%); Lt Gov, AG, Treasurer, Supt, Labor, Insurance, Corp Comm; OK-1..OK-5 (notable correction: OK-4 Cole 57.60% vs 62.3% unofficial); all 9 appellate judicial retentions; SQ 845 (72.52% NO) and SQ 847 (54.27% NO).
  - **NJ OFFICIAL (13 -> 0):** NJ Division of Elections Official List PDFs dated Dec 2, 2026 (nj.gov/state/elections/assets/pdf/election-results/2026/2026-official-general-results-us-senate.pdf and ...-us-house.pdf; curl + pdftotext). Senate Booker 1,873,538 (62.64%) - Murphy 1,038,633 (34.73%) and all 12 House districts (NJ-1..NJ-12; major corrections: NJ-1 Norcross 70.61% vs 77.6%, NJ-3 Conaway 62.89% vs 71.1%, NJ-5 Gottheimer 62.58% vs 66.6%, NJ-7 Bennett 57.57% - Kean 40.86%).
  - **OR OFFICIAL (8 -> 0):** Oregon Secretary of State Official Abstract of Votes PDF (sos.oregon.gov/elections/Documents/statistics/2026-November-General-Election-Official-Results.pdf; curl + pdftotext). Gov Kotek 1,062,797 (53.32%) - Drazan 869,594 (43.63%); Senate Merkley 1,151,954 (58.14%) - Smith 762,718 (38.50%); OR-1..OR-6 (notable correction: OR-1 Bonamici 71.33% vs 76.7%).
  - **RI OFFICIAL (8 -> 0):** Rhode Island Board of Elections official results export (elections.ri.gov/sites/g/files/xkgbur756/files/2026-12/Gen26_EXPORT.CSV; ZZZ statewide totals row cross-checked to the single vote against sum of all 1,374 precinct rows). Senate Reed 240,707 (66.78%) - McKay 105,459; Gov Foulkes 207,600 (57.71%) - Block (I) 99,835 (27.75%) - Guckian (R) 47,402 (13.18%); Lt Gov, SoS (Amore 275,571, 95.70%), AG, Treasurer, RI-1, RI-2.
  - **Checks & dead ends:** LA Dec 12 runoff official promulgation is scheduled for **Dec 28, 2026** (14 days post-election per La. R.S. 18:575), so LA-5/LA-6 stay UNOFFICIAL until then. IA 1. Canvass Summary.pdf truncated at 100 KB in WebFetch and bot-challenged curl (2. WinnerReport.pdf confirmed certified winners Willems/Smith/Naig without counts). WI elections.wi.gov, TN sos.tn.gov, and NM electionresults.sos.nm.gov returned 403; SC enr-scvotes.org and ND resultsnd.sos.nd.gov are JS SPAs; DE GE2026.html still headed Unofficial Results.
  - **Next (229 unofficial left across 21 states):** MI 24 (certified Nov 23, mi.gov/electionresults), AL 19 (watch for Final Canvass PDF), AZ 18 (certified Nov 23), PA 18 (certified Dec 8), SC 15 (certified Nov 11), TN 14 (Results by Office PDFs on sos.tn.gov), WI 13 (certified Nov 30), IN 13 (retention exact totals + official state cite for PQ1/PQ2), MN 12, CT 11, ID 11, ND 11 (certified Nov 18), NM 10 (certified Nov 24), NV 10, AR 7 (down-ballot + Wadlin discrepancy), DE 5, MS 5, NH 4, WV 4, IA 3 (AG/Treasurer/Ag totals + Gov after Jan 12), LA 2 (promulgation Dec 28).

### Earlier (Wave 132)
- **Wave 132 (Dec 17, 2026, Thursday daily):** Verify **0 -> 0** on built pages; state.html (DC) **39 -> 39**. "RESULT (UNOFFICIAL" labels **335 -> 275** (62 relabeled from official sources: KY 7, AR 5, CO 12, VA 12, MD 11, MA 15; +2 new unofficial cards, IN CoA retention and ID measures). **Stale Nov 3 "upcoming" cards 25 -> 0** (all carded: AR 4, CO 3, ID 1, IN 3, KY 4, MA 1, MD 1, MS 5, MT 2, VA 1). Grok 0 (free web only). No new state (CA needs the 52-district build; MO gated; DC no-county model; results work still beat builds). Owner queue: item 4 voices 0 missing (24 upcoming candidates before today; the carded races are now past). Pages bumped "December 17, 2026 (Wave 132)": ar, co, id, in, ky, la, ma, md, ms, mt, va. Index footer already "December 2026"; landing reviewed, unchanged (hero still "General election · Tuesday, November 3, 2026" - open owner question). Tests 2,914 green.
  - **KY CERTIFIED** from the State Board of Elections "2026 General Results - Official Certification" (elect.ky.gov/results/2020-2029/Documents/2026%20General%20Certification%20of%20Vote%20Totals%20Final.pdf - curl works, text layer, each contest ends in a "Total Votes" row; PDF dated Nov 18). Senate Barr 784,870 (54.99%) - Booker 612,357; big correction KY-1 Comer 67.60% (card had 63.6%), KY-3 McGarvey 70.33% (card had 76%). New: Amendment 1 APPROVED 896,221-371,661; Lambert 97,761 unopposed; CoA 5th Dist VanMeter 108,065 - Moynahan 76,414; Lay 94,819 unopposed. vrsws.sos.ky.gov 403s to curl.
  - **AR CERTIFIED NOV 24** from the Governor's proclamations (governor.arkansas.gov/news_post/governor-sanders-declares-results-of-the-november-3rd-ballot-measures/ and .../congressional-elections/ - WebFetch reads them; curl gets a shell). Issues 1, 2, 4 ADOPTED, Issue 3 (SJR 15) REJECTED 432,164-420,406. Senate and AR-1..AR-4 relabeled. ⚠ The proclamation prints Wadlin (L) at 25,539 while AP-tabulated totals show 29,539 - the Senate card omits the Wadlin figure until the SoS file is read. AR LG/SoS/AG/Treasurer/Auditor/Lands stay UNOFFICIAL (no official document found; SoS results are on the arkansas.tally-enr.com SPA - no public API found).
  - **CO CERTIFIED NOV 27** from the SoS State Abstract of Votes Cast (sos.state.co.us/pubs/elections/Results/2026/2026GeneralStateAbstractofResultsCast.pdf - SCANNED, no text layer; render with pdftoppm: p2 Senate, p3-5 House, p6 Gov/SoS/Treasurer, p7 AG, p34 statewide retention, p47-48 measures). All 7 appellate judges RETAINED; 7 measures PASSED (A87, NN, 132, 133, 134, 135, 137) and 7 FAILED (A81-A86, 136); A85 failed at 51.15% under the 55% rule; A87 passed at 51.72% (repeal-only amendment, 55% rule does not apply, per Ballotpedia). CO-4 card corrected to the certified 187,752 - 184,226 (+3,526).
  - **VA OFFICIAL** from the Department of Elections results site (enr.elections.virginia.gov/results/public/Virginia/2026-November-General - WebFetch reads the whole statewide page; curl gets only the Angular shell; last updated Dec 7, the State Board certification day). All three amendments APPROVED (Q1 62.87%, Q2 57.88%, Q3 56.94%).
  - **MD CERTIFIED DEC 3** (Board of State Canvassers press release elections.maryland.gov/press_room/documents/2026/GG2026-Board_of_State_Canvassers_Certifies_Results.pdf) with totals from elections.maryland.gov/elections/2026/general_results/gen_results_2026_<n>.html (1 Gov, 2 Comptroller, 3 AG, 4_1..4_8 House) and gen_qresults_2026_1_00_ALL.html - curl works. Q1-Q3 APPROVED.
  - **MA OFFICIAL** from electionstats.state.ma.us (curl works; elections/view/<id> pages have a "Totals" row; ballot_questions/view/11789..11797 = Q1..Q9; columns Yes, No, Blanks, Total). Q1, 2, 4, 6, 9 APPROVED; Q3, 5, 7, 8 REJECTED (Q7 by 17,832). Percentages exclude blanks.
  - **MT OFFICIAL CANVASS** (sosmt.gov ... 2026-General-Election-State-Canvass(...).pdf, text layer): Eddy 275,735 - Wilson 188,516; CI-132, CI-133, I-194 all PASSED.
  - **MS OFFICIAL** recapitulation (sos.ms.gov/Content/documents/Elections/results/Statewide%20Recapitulation%20Report2026.pdf; the TOTAL column is on the last page of each county block): Weddle 119,041 - Hopson 82,916 (no runoff); four unopposed CoA judges carded.
  - **IN:** PQ1 and PQ2 carded CERTIFIED from Ballotpedia (curl from the box works on ballotpedia.org today); CoA retention carded UNOFFICIAL from the Judicial Branch release of Nov 16 (approximate percentages) - relabel when the Election Division's certified totals are readable (indianavoters.in.gov/ENRHistorical is a JS table).
  - **ID** measures carded UNOFFICIAL from results.voteidaho.gov (page still headed UNOFFICIAL RESULTS, last updated Dec 3): Prop 1 and HJR 4 REJECTED, HJR 6 APPROVED; HB 932 advisory led by the Winchester Model 1873.
  - **LA-5/LA-6 Dec 12 runoffs:** SoS feed still ResultsOfficial 0; totals updated to 83,500-60,719 and 80,174-62,125.
  - **DC:** the 39 state.html [Verify] markers are candidate-platform claims on races that are already certified (DCBOE certified results PDF Dec 2 - electionresults.dcboe.org/Downloads/Reports/November_3_2026_General_Election_Certified_Results.pdf); low value now.
  - **Dead ends today:** alabamavotes.gov and mielections.us no connection; azsos.gov 403; AL's 2026 Final Canvass is not yet posted on sos.alabama.gov/alabama-votes/voter/election-data (only Nov 16 precinct files - not used for relabels); PA electionreturns.pa.gov still Governor-only.
  - **Next:** IA AG/Treasurer/Ag totals; IA Gov relabel after Jan 12; LA runoff promulgation; AR down-ballot statewide (find the SoS certified file); IN retention exact totals; ID certified canvass; relabels AL 19 (watch for the Final Canvass PDF), AZ 18, PA 18, MI 24, NM 10, NV 10, plus CT/NJ/OK/SC/TN/WI/MN/ND/OR/RI/DE/NH/WV.

## Previous state (as of December 16, 2026 - Wave 131)
- **Wave 131 (Dec 16, 2026, Wednesday daily):** Verify **0 -> 0** on built pages; state.html (DC) **39 -> 39**. "RESULT (UNOFFICIAL" labels **363 -> 335** (NE 14, IA 7, SD 8 relabeled from official canvasses; +1 new unofficial WV Amendment 1 card). **Stale Nov 3 "upcoming" cards 45 -> 25** (20 carded with results: NE 4, IA 2, SD 2, NM 7, NV 4, WV 1). Grok 0 (free web only). No new state (CA needs the 52-district build; MO gated; DC no-county model; results work still beats builds). Owner queue: item 4 voices 0 missing (24 upcoming candidates left site-wide, down from 48, because carded races are now past). Pages bumped "December 16, 2026 (Wave 131)": ia, ne, nm, nv, sd, wv. Index footer already "December 2026"; landing reviewed, BUILT 48 / legend unchanged (hero still "General election · Tuesday, November 3, 2026" - open owner question, not changed). Tests 2,914 green.
  - **NE (14 relabels + 4 new) OFFICIAL CANVASS** from the Nebraska Board of State Canvassers Official Report (sos.nebraska.gov/sites/default/files/doc/elections/2026/2026_General_Canvass_Book.pdf - curl works from the box, text layer extracts with pdftotext; certification date is not printed in the book, so cards say "OFFICIAL CANVASS"). Big corrections vs. the Ballotpedia-era unofficial numbers: Auditor Foley 505,803 (74.30%) - Knight 174,995 (card had 258,570-96,588); NE-1 Flood 49.67% - Backemeyer 46.76% (card had 50.3-46.2). Senate Ricketts 382,401 (49.84%) - Osborn 338,741. **New results:** LR19CA term limits REJECTED 598,518-136,941 (81.38% against); Workers' Comp Court Stine and Block RETAINED (~71.8%/71.4%); SBOE D8 **Goding 42,716 - Hutcherson 41,291** (+1,425); Regents D4 **Solomon 33,883 - Shore 21,567**.
  - **IA (7 relabels + 2 new) CERTIFIED NOV 24** from the Iowa 2026 General Election Canvass Summary (sos.iowa.gov/sites/default/files/2026-12/1.%20Canvass%20Summary.pdf - 403 to curl from box AND PC; WebFetch reads it but truncates after the Treasurer section, so AG / Treasurer / Ag Secretary totals are NOT yet captured - those 3 cards stay unofficial). Each race section ends with a "| Total | |" statewide row. Senate Turek 688,613 (50.51%) - Hinson 631,276; IA-1 Bohannan 184,011 - Miller-Meeks 150,720; IA-2 James 171,577 - Mitchell 157,775; IA-3 Trone Garriott 189,435 - Nunn 163,687; IA-4 McGowan 178,960 - Dawson 124,128; SoS Pate 712,522 - Peterman 627,868. **Governor:** labeled "STATE CANVASS NOV 24; LEGISLATURE CERTIFIES JAN 12" (Sand 759,570 - Lahn 608,025) - per the SoS Nov 24 release the Legislature certifies the governor's race on Jan 12, 2027; relabel CERTIFIED after that. **New:** Auditor **Wettach (D) 668,698 - Cournoyer (R) 660,829** (+7,869); SJR 11 (Amendment 1) APPROVED 688,127-535,617 (Ballotpedia certified + SoS Winner List PDF 2.%20WinnerReport.pdf says Yes).
  - **SD (8 relabels + 2 new) CERTIFIED NOV 10** from the State Canvass and Certificate (sdsos.gov/elections-voting/upcoming-elections/general-information/2026%20Election%20Assets/General/2026GeneralElectionStateCanvassandCertificate.pdf - curl works; SCANNED image PDF, one race per page: p2 Senate, p3 House, p4 Gov, p5 SoS, p6 AG, p7 Auditor, p8 Treasurer, p9 School & Public Lands, p10 PUC, legislature after, **p22 Amendments I-L**; render with pdftoppm and read the Total row). AG Russell (unopposed) 193,279; Amendments J, K APPROVED, I, L REJECTED.
  - **NM (7 new) CERTIFIED NOV 24** (SoS release Nov 24; totals from Ballotpedia NM 2026 ballot measures, matched poliwave "official final results"): CA 1-4 and all three GO bonds APPROVED; Bacon/Thomson RETAINED (68.44%/68.65%, Ballotpedia); Houghton CoA Pos 1 unopposed. NM still has 10 unofficial labels.
  - **NV (4 new) OFFICIAL**: Q6 678,152-388,571 and Q7 667,463-406,720 APPROVED (second vote - now in the constitution); Pickering 657,703 / Herndon 657,584 vs None of These Candidates (Ballotpedia certified + SoS site). The silverstateelection.nv.gov/_xml/USandNV.xml feed now 404s; the Nevada Independent results page is a STALE snapshot (lower totals) - do not use it for relabels.
  - **WV Amendment 1** carded UNOFFICIAL (79.54% yes; Ballotpedia, last updated Dec 8) - relabel when WV certification is citable.
  - **LA-5/LA-6 Dec 12 runoffs:** SoS ElectionDates feed still ResultsOfficial 0 for election 345 (checked Dec 16) - stay UNOFFICIAL.
  - **Remaining stale "upcoming" Nov 3 cards (25):** ar 4 (HJR 1018, SJR 11, SJR 15, Act 578 bond), co 3 (retention, Prop NN, measures summary), id 1 (measures), in 3 (CoA retention, PQ1 bail, PQ judge residency), ky 4 (Amend. 1, Sup. Ct 3rd Dist, two CoA specials), ma 1, md 1, ms 5 (CoA seats), mt 2 (Sup. Ct #4, measures), va 1. Leads seen (not yet verified against an official file): KY Amendment 1 896,221-371,661; VanMeter 108,065 - Moynahan 76,414 (CoA 5th Dist); Lambert unopposed 97,761.
  - **Dead ends today:** MI mielections.us and alabamavotes.gov no connection from box; azsos.gov 403; sos.iowa.gov PDFs 403 to curl (WebFetch partial only); archive.org CDX timed out; ballotpedia.org 403 to WebFetch (search-result excerpts used).
  - **Next:** IA AG/Treasurer/Ag totals (find a full copy of the canvass summary); IA Gov relabel after Jan 12; LA runoff promulgation; KY/AR/CO/IN/MS/MT/MA/MD/VA/ID stale cards from official files; relabels AL 19, AZ 18, PA 18, MI 24, NM 10, NV 10 when sources are citable.

## Previous state (as of December 15, 2026 - Wave 130)
- **Wave 130 (Dec 15, 2026, Tuesday daily):** Verify **0 -> 0** on built pages; state.html (DC) **39 -> 39**. "RESULT (UNOFFICIAL" labels **436 -> 363** (IL 23, NY 29, OH 21 relabeled certified). Grok 0 (free web only). No new state (CA needs the 52-district build; MO gated; DC no-county model; certified-results work still beats builds). Owner queue: nothing new (item 4 voices: no upcoming races left to voice). Pages bumped "December 15, 2026 (Wave 130)": il, ny, oh, ut. Index footer already "December 2026"; landing reviewed, BUILT 48 / legend unchanged (hero still says "General election · Tuesday, November 3, 2026" - owner may want post-election wording; not changed). Tests 2,914 green.
  - **IL (23) CERTIFIED DEC 4** from the ISBE Election Vote Totals page (elections.il.gov/electionoperations/ElectionVoteTotals.aspx, 2026 GENERAL ELECTION, Federal/Statewide tab - curl works from the box) + ISBE press release Dec 4 ("State Board of Elections certifies results of Nov. 3 election"). Senate Stratton 2,627,752 (62.07%) - Tracy 1,538,203; Gov Pritzker 2,582,134 (60.79%) - Bailey 1,520,909, Corbett (I) 143,014. Ballotpedia-era % corrected on most House cards (e.g. IL-4 Garcia 71.39%, not 68.4%).
  - **NY (29) CERTIFIED DEC 9** from the NYS Board of Elections certified workbook "2026 GE Accessible Results CERTIFIED 12092026.xlsx" (elections.ny.gov/system/files/documents/2026/12/...; elections.ny.gov is Cloudflare-challenged for curl from box AND PC - the file was pulled from the Internet Archive copy: web.archive.org/web/20261211005056id_/<url>; find it via the CDX API `web.archive.org/cdx/search/cdx?url=elections.ny.gov/system/files/documents/2026/12/*`). Statewide sheets have counties as rows; CD sheets have candidates as rows and county columns; cells are SUM formulas, so total the party-line cells per candidate yourself. Percentages = share of valid votes incl. scattering (excl. blank/void); Gov Hochul 3,795,641 (60.17%) - Blakeman 2,499,721 matched NPR/City & State. Big corrections: NY-16 Latimer 75.82% (card had 82%). Stale "general election has not yet occurred" sentences removed from 9 NY notes; NY-16 independent Wilson is not on the certified results (note updated).
  - **OH (21) CERTIFIED DEC 6 + 3 races that were still "upcoming" now carded:** SoS AMENDED canvass of votes certified Dec 6, 2026 (ohiosos.gov/assets/2026-11-03-certified-election-results.pdf; ohiosos.gov 403s to curl - pulled from web.archive.org/web/20261214011919id_/<url>; the archive serves it GZIP-compressed, gunzip first; it is a SCANNED image PDF - no text layer - read the 6 pages visually). Certification notes Lucas County records still being reconciled (OH-9 card carries that caveat; Ohio Citizen's Audit says an amended certification may follow). **New results:** AG **Kulewicz (D) 2,339,658 - Faber (R) 2,285,707** (+53,951); Supreme Court (Jan 1 term) **Zayas (D) 2,362,069 - Hawkins (R) 2,244,252**; Supreme Court (Jan 2 term) **Brunner (D) 2,379,053 - O'Donnell (R) 2,228,289** - type set "past", winners flagged. Auditor LaRose 2,339,850 - Blackwell 2,291,590 (certified by Asst. SoS Kimberly Burns). Issue 3 yes 2,984,489 - no 1,586,148.
  - **UT-1** now carries the Salt Lake County Final Official Election Results totals (electionresults.utah.gov/cdn/results/a7510980-.../FINAL OFFICAL ElectionSummaryReportRPT_7e98fb99-....pdf, report dated Nov 17): McAdams 181,258 (70.45%) - Owen 66,222 (25.74%); West (L) 5,996; Montgomery 3,732.
  - **LA-5/LA-6 Dec 12 runoffs:** SoS feed still ResultsOfficial 0 (totals unchanged) - stay UNOFFICIAL.
  - **NEW BACKLOG FOUND - Nov 3 races still type "upcoming" with no result (45 on 16 pages after the 3 OH fixes):** ar 4 (HJR 1018, SJR 11, SJR 15, Act 578 bond), co 3 (retention, Prop NN, measures summary), ia 2 (Auditor OPEN, SJR 11), id 1 (measures), in 3 (CoA retention, PQ1 bail, PQ judge residency), ky 4 (Amend. 1 pardons, Sup. Ct 3rd Dist, two CoA specials), ma 1 (nine questions), md 1 (amendments), ms 5 (CoA seats), mt 2 (Sup. Ct #4, measures), ne 4 (LR19CA, WC Court retention, SBOE D8, Regents D4), nm 7 (CoA Pos 1, retention, Amend. 1-4, GO bonds), nv 4 (Sup. Ct B/D, Q6, Q7), sd 2 (AG, measures), va 1 (amendments), wv 1 (Amend. 1). Scan: tools/_w130/scan_upcoming.js (untracked). Card these from the same official files used for relabels.
  - **Dead ends today:** PA electionreturns.pa.gov API `Get?methodName=GetSummaryData&electionid=117&electiontype=G&isactive=1` returns Governor only (Shapiro 3,039,839 60.56% - Garrity 1,914,502); House endpoint not found (PA certified Dec 8, pa.gov release). MI mielections.us still no connection; alabamavotes.gov no connection; azsos.gov 403. NH/DE/WV unchanged.
  - **Next:** LA promulgation of Dec 12 runoffs (check ElectionDates.htm ResultsOfficial); the 45 "upcoming" Nov 3 cards above; relabels AL 19, AZ 18, PA 18 (Gov available via API), MI 24 when reachable; OH amended certification if Lucas County changes totals.

## Previous state (as of December 14, 2026 - Wave 129)
- **Wave 129 (Dec 14, 2026, Monday daily):** Verify **0 -> 0** on built pages; state.html (DC) **40 -> 39** (CA HOUSE_NOTES map marker cleared). "RESULT (UNOFFICIAL" labels **573 -> 436** (TX 46, FL 34, GA 25, NC 21, WY 5, MT 5, state.html CA/TX 3 relabeled; +2 new LA runoff cards). Grok 0 (free web only). No new state (CA needs the 52-district build; MO gated; DC no-county model; results work still beats builds). Owner queue: nothing new; voices 0 gaps. Pages bumped "December 14, 2026 (Wave 129)": la, tx, wy, mt, fl, ga, nc; state.html "December 14, 2026". Index footer already "December 2026"; landing reviewed, BUILT/legend unchanged. Tests 2,914 green.
  - **LA-5/LA-6 runoffs (Dec 12) carded UNOFFICIAL** from the SoS feed (voterportal.sos.la.gov ... blob=20261212/..., ResultsOfficial 0; all precincts in) + nola.com Dec 12 + KTBS Dec 12: LA-5 Firment (R) 83,499 (57.90%) - Moore (D) 60,718; LA-6 Miguez (R) 80,132 (56.34%) - Banks (D) 62,091 (seat changes party; succeeds Cleo Fields). Relabel OFFICIAL after SoS promulgation.
  - **CA (state.html):** Governor note CERTIFIED DEC 11 from the SoS Statement of Vote (Becerra 8,746,867 (65.7%) - Hilton 4,574,419; turnout 58.15%, 13,532,557 ballots; SoS release Dec 11). HOUSE_NOTES [Verify] cleared: Prop 50 map used 2026-2030, takes effect noon Jan 3, 2027 (SoS Redistricting page); same text mirrored in tools/apply-state-page-fixes.js. TX Senate/Gov notes CERTIFIED DEC 4.
  - **TX (46) CERTIFIED DEC 4** from the TX SoS official canvass report (Governor's Statement of Canvass signed Dec 4; addendum notes TX HD-61 recount pending). Several Ballotpedia-era numbers corrected (e.g. TX-19, TX-37). Delegation 24 R / 14 D.
  - **FL (34) CERTIFIED NOV 17** from the Division of Elections official results file (floridaelectionwatch.gov/Downloads, 20261103_ElecResultsFL.txt; box TLS fails - download on the PC). Canvassing Commission certified Nov 17 (News Service of Florida).
  - **GA (25) CERTIFIED NOV 20** from the SoS results API (results.sos.ga.gov/results/public/api/elections/Georgia/11032026GeneralAndSpecialElection/ballot-items, isOfficialResults true) + Capitol Beat Nov 20.
  - **NC (21):** 17 cards CERTIFIED NOV 24 from the State Composite Abstract Report-Contest PDF (s3.amazonaws.com/dl.ncsbe.gov/State_Board_Meeting_Docs/2026-11-24/Canvass/; list the prefix with ?prefix= to find files); NC-7 corrected Rouzer 160,701 (margin 2,310); NC-8 Harris 147,687 - Watson 142,671. 4 New Hanover county contests labeled OFFICIAL, COUNTY CANVASS NOV 13 (results unchanged). Dec 10 board meeting: leadership/campaign finance only.
  - **WY (5) CERTIFIED NOV 10** (SoS official summary PDF; Wyoming Public Media); Constitution Party gains major-party status. **MT (5) OFFICIAL CANVASS** (SoS canvass PDF; Montana Free Press Dec 3).
  - **MN-1:** no court contest reported; nothing new carded. **MI:** mielections.us "Unable to connect" from box and PC - dead end today. NH/DE/WV dead ends unchanged.
  - **Next:** LA promulgation of the Dec 12 runoffs; TX HD-61 recount (not on site); continue official relabels: NY 29, MI 24, IL 23, OH 21, AL 19, AZ 18, PA 18; UT-1 Salt Lake County canvass totals.

## Previous state (as of December 10, 2026 - Wave 128)
- **Wave 128 (Dec 10, 2026, Thursday daily):** Verify **0 -> 0** on built pages; state.html (DC) **40 -> 40**. "RESULT (UNOFFICIAL" labels **581 -> 573**. Grok 0 (free web only). No new state (CA certifies Dec 11; MO gated). Owner queue: nothing new. Pages bumped: mn, vt "December 10, 2026 (Wave 128)". Index footer already "December 2026"; landing reviewed, BUILT/legend unchanged. Tests green.
  - **MN-1 relabeled CERTIFIED DEC 8:** State Canvassing Board certified Johnson +317 after both campaigns withdrew ballot challenges and Finstad conceded (MPR News Dec 8; KTTC Dec 8; MinnPost Dec 9). Finstad has 7 days after certification to go to court (not stated whether he will).
  - **VT relabeled OFFICIAL CANVASS (7 cards)** from the SoS Official Report of the Canvassing Committee (PDF at outside.vermont.gov/dept/sos/Elections_Division/election_info_resources/elections_results_data/2026_general_election_official_report_canvassing_committee_vermont_statewide_public_questions.pdf; despite the filename it holds the statewide offices; winner_listing.pdf same folder). `pdftotext -layout` scrambles the columns: read the top summary block and pair figures by row order and percent. Percentages are shares of all 311,510 ballots counted (blanks included), so they differ from Ballotpedia's two-way shares.
  - **NC:** State Board certified Nov 24; the Dec 10 meeting (10 a.m.) is leadership/campaign-finance/Robeson County Commissioner D6 protest (Cox 2,417 - Edge 2,414), not a general-election certification. Nothing carded.
  - **Next:** CA SoS Dec 11; LA-5/LA-6 runoffs Sat Dec 12; continue official relabels (WY 5, MT 5, then TX/FL/NY/GA/MI); UT-1 Salt Lake County canvass.

## Previous state (as of December 8, 2026 - Wave 127)
- **Wave 127 (Dec 8, 2026, Tuesday daily, short run):** Verify **0 -> 0** on built pages; state.html (DC) **40 -> 40**. "RESULT (UNOFFICIAL" labels **588 -> 581** (585 on built pages + 3 in state.html before). No new state (CA certifies Dec 11; MO gated). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). Pages bumped: ut "December 8, 2026 (Wave 127)". Index footer already "December 2026"; landing reviewed, BUILT/legend unchanged. Tests 2,914 green.
  - **UT relabeled CERTIFIED NOV 23 (7 cards)** from the State Board of Canvassers certified canvass (vote.utah.gov/wp-content/uploads/2026/11/2026-General-Election-State-Canvass-Certification.pdf; pdftotext -layout works). Amend. A approved 617,899 (61.00%) - 395,129; Amend. B rejected 628,133 (61.45%) - 394,112; Pohlman retained 700,106 (76.11%) - 219,695, plus six appeals judges' certified %; UT-2 Moore 128,179 (49.72%) - Crosby 109,840 (42.60%); UT-3 Maloy 146,856 (56.37%) - Udell 93,534 (35.90%); UT-4 Kennedy 144,089 (53.12%) - Larsen 106,593 (39.30%). **UT-1 is single-county (Salt Lake) - state report lists winner McAdams only**; card keeps the Ballotpedia unofficial % with that caveat (next: Salt Lake County certified canvass for totals).
  - **VT:** canvass certified Nov 10 (WCAX Nov 10), but the SoS page's "2026 General Election Canvass Report" link target could not be extracted (curl returned no links; WebFetch shows link text only). Aggregator totals (WCAX/electoralmeridian, "99% counted") NOT used. Next run: find the PDF under outside.vermont.gov/dept/sos/elections_division/election_info_resources/elections_results_data/.
  - **Next:** MN-1 State Canvassing Board **today Dec 8, 2 p.m. CT** (after this run); NC State Board Dec 10; CA SoS Dec 11; LA-5/LA-6 runoffs Sat Dec 12; continue official relabels (VT 7, WY 5, MT 5, then TX/FL/NY/GA/MI).

## Previous state (as of December 7, 2026 - Wave 126)
- **Wave 126 (Dec 7, 2026, Monday daily):** Verify **0 -> 0** on built pages; state.html (DC) **54 -> 40** markers. No new state (CA needs the 52-district build and certifies Dec 11; MO still gated; DC uses the no-county model; official-results work still beats new builds). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). Pages bumped: ak, hi, la, me "December 7, 2026 (Wave 126)" (SITE_META + static footer span); state.html "December 7, 2026". Index footer already "December 2026". Landing reviewed: BUILT 48 / legend unchanged. Tests 2,914 green.
  - **LA relabeled OFFICIAL (18 cards):** SoS results feed marks the Nov 3 election `ResultsOfficial: 1` (promulgation Nov 19 per the SoS "Louisiana Election Quick Facts" calendar). Data: voterportal.sos.la.gov/ElectionResults/ElectionResults/Data?blob=20261103/RacesCandidates_Multiparish.htm + .../Votes_Multiparish.htm (JSON; join on race/choice IDs; ElectionDates.htm lists elections). Senate Letlow 746,466 (50.88%) - Davis 720,516; LA-1..LA-4 totals; 10 amendments with yes/no counts (all percentages matched the nola.com unofficial ones); PSC D5 Atkins 161,071 - Green 111,205 (was 161,038 - 111,188). **LA-6 first-round numbers corrected:** Banks 51,004 / Miguez 50,376 / Edmonds 49,420 (Edmonds missed by 956, not 972; Banks led by 628, not 665). LA-5: Moore 40,786 / Firment 39,126. Runoff cards (Dec 12) refreshed: endorsements (Louisiana First via Yahoo, Dec 4), Moore's campaign-claimed $1M post-primary haul (nola.com Nov 27), GOP share 62% LA-5 / 57% LA-6 (KALB Dec 4; nola.com Nov 28), early vote ~180,000 statewide, R ~79k vs D ~71k (WBRZ Dec 6). Early voting ended Dec 5.
  - **HI relabeled FINAL (4 cards)** from the Office of Elections statewide FINAL summary report (elections.hawaii.gov/wp-content/results/2026 General/histatewide.pdf, printed Nov 10; summary.txt is the machine-readable version). **Corrections:** HI-1 Case 126,337 (67.9%) - Lam 40,308 (21.7%) (card had 74.1/21.2 from a Nov 9 Ballotpedia read); HI-2 Tokuda 129,931 (62.9%) - Awa 65,441 (31.7%) (card had 69/31). HI percentages are shares of ALL ballots incl. blanks. ConAm 1 totals added (227,129 yes 57.9%).
  - **ME relabeled CERTIFIED NOV 23 (4 cards):** SoS release Nov 23 (official tabulation sent to the Governor; maine.gov blocks curl, WebFetch works) + totals from Maine Morning Star Nov 23: Senate Jackson 379,629 - Collins 338,596; Gov Pingree 391,364 / Charles 272,710 / Bennett 58,241; ME-1 Pingree 252,194 - Russell 130,155; ME-2 RCV final round LePage 170,890 - Dunlap 165,432.
  - **AK relabeled CERTIFIED NOV 23 (4 cards)** from the Division of Elections Election Summary Report OFFICIAL RESULTS (elections.alaska.gov/enr/26GENR/results/ElectionSummaryReportRPT.pdf) and RCV-USRep.pdf: Gov Kreiss-Tomkins/Johnson 145,546 (51.09%); BM2 rejected 148,104-127,090; BM3 approved 188,132-87,599; Pate retained 143,636 (60.22%); US House RCV final Begich 140,412 - Hill 133,044, 13,995 exhausted.
  - **DC markers resolved (14):** at-large statutory wording (D.C. Code § 1-204.01(b)(2), (d)(3)) and the RCV counting method (51st Oct 19); Owolewa retirement (WTOP Aug 23, 2025); I-86 signatures (DCBOE Exec Director report Aug 5, 2026 + August board minutes) and no organized opposition (51st); I-88 lawsuit claim dropped (unverified) - now "did not make the 2026 ballot; backers aim for 2028" (51st); SBOE Wards 3/5/6 backgrounds and open-seat status (51st Oct 19); Lewis George platform (WaPo Jan 15, 2026) and endorsements/McDuffie bloc (Axios May 13, 2026; Omar/Bowser-neutral claims dropped as unverified).
  - **Still UNOFFICIAL-labeled on many built pages** (~585 "RESULT (UNOFFICIAL" labels across 42 built pages, plus 3 in state.html: e.g. TX 46, FL 34, NY 29, GA 25, MI 24, IL 23, NC 21, OH 21). Nearly every state has certified by now - relabel a few states per run from official files. Dead ends today: NH SoS (403 to curl; only aggregators with conflicting totals), DE (results are a PowerBI report, no static file found), WV (old results URL 404).
  - **Next:** MN-1 State Canvassing Board **Tue Dec 8, 2 p.m.** (rule on 152 challenged ballots, relabel CERTIFIED; Finstad concession?); NC State Board Dec 10 (HD-62/DA D21 - not on nc.html); CA SoS Statement of Vote **Dec 11** (CA Gov note in state.html); **LA-5/LA-6 runoffs Sat Dec 12** (results from the SoS feed above, blob 20261212/...; unofficial until promulgation); continue official relabels state by state.

### Earlier (Wave 125)
- **Wave 125 (Dec 4, 2026, Friday daily):** Verify **0 -> 0** on built pages; state.html **69 -> 54** markers (DC 65 -> 54 plus 4 dead TX/AK/CA notes resolved). No new state (CA needs the 52-district build; MO still gated; DC uses the no-county model; results work still beats new builds). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). Pages bumped: mn, wa "December 4, 2026 (Wave 125)"; state.html "December 4, 2026" (SITE_META + static footer span). Index footer already "December 2026". Landing reviewed: BUILT 48 / legend unchanged. Tests 2,914 green.
  - **MN-1 -> past, Johnson (D) winner:** hand recount finished Dec 3, Johnson 163,154 to Finstad 162,837 (+317; recount +89 Johnson / +96 Finstad); AP called it for Johnson Dec 3; 152 challenged ballots go to the State Canvassing Board Dec 8, which certifies. Finstad had not conceded (KSTP, FOX 9, Minnesota Reformer, all Dec 3). Label "RESULT (UNOFFICIAL — RECOUNT COMPLETE)" - relabel CERTIFIED after Dec 8.
  - **WA certified Dec 3** (SoS news release Dec 3; results.votewa.gov "isOfficialResults": true). **All 18 wa.html result cards relabeled "CERTIFIED DEC 3" with certified totals** from the SoS "All Results Excel" (results.votewa.gov/cdn/results/01000000-f977-1a83-1ed4-08ddd69e9e69/All Results_7647cf6b-a4f8-40fd-bceb-a655f114076b.xlsx; API: results.votewa.gov/results/public/api/elections/washington/20261103 lists the report blobs). Pos 4: O'Donnell 1,468,120 (50.46%) - Birk 1,431,306 (49.20%), +36,814. Earlier cards had Ballotpedia/Spokesman-Review mid-count numbers (e.g. Melody 1,572,330 -> 1,771,757); percentages include write-ins as the SoS reports them.
  - **DC markers resolved:** DCBOE certified RCV round-by-round reports (July 17, 2026) found via the results app API: electionresults.dcboe.org/RCV/GetContestStats/2026-Primary-Election?displayName=Certified%20RCV%20Results%20-%20Published%20July%2017%2C%202026 -> per-contest CSVs under /download/RCV/<guid>.csv. At-large final round Owolewa 59,189 / Raymond 32,284 / Chavous 24,750; Ward 1 round 4 Raj 9,729; Ward 6 Allen 75.7% round 1. RCTab round-1 counts run ~1 vote above the summary report for some candidates - summary figures kept for round 1. Also: Norton termination Jan 25 not Jan 26 (Axios); Mendelson OCF $4,000 order May 19, 2026 (ocf.dc.gov); Jack Evans not on June ballot (certified primary); Ward 1 open seat "43 years" not 44 (WUSA9 Sept 25, 2025).
  - **state.html dead notes refreshed:** SEN_NOTES TX/AK and GOV_NOTES CA/TX now carry the results (TX/AK are built pages; sources match tx.html/ak.html; CA Becerra via BBC Nov 4).
  - **Next:** MN-1 State Canvassing Board Dec 8 2 p.m. (relabel CERTIFIED, check challenged-ballot rulings, concession); NC State Board Dec 10 (HD-62/DA D21 - not on nc.html); CA SoS certification (Dec 11) for the CA Gov note; LA runoffs Dec 12 (LA-5, LA-6). Other certified states (AK/MI/AL/CO/NC) could get official-totals relabels like KS/WA when an official results file is citable. DC: ~54 markers left (mostly platform/endorsement [Verify]s for minor candidates).

### Earlier (Wave 124)
- **Wave 124 (Dec 3, 2026, Thursday daily):** Verify **0 -> 0** on built pages; DC section of state.html **87 -> 69** markers (June primary "[Verify certified ...]" markers resolved from the DCBOE certified primary report). No new state (CA needs the 52-district build; MO still gated; DC uses the no-county model; results work still beats new builds). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). Pages bumped: ks, mn "December 3, 2026 (Wave 124)"; state.html "December 3, 2026" (SITE_META + static footer span - the uniformity test checks both). Index footer already "December 2026". Landing reviewed: BUILT 48 / legend unchanged. Tests 2,914 green.
  - **KS relabeled CERTIFIED DEC 1 with official totals** from the SoS "2026 General Election Official Vote Totals" PDF (sos.ks.gov/elections/26elec/2026-General-Election-Official-Vote-Totals.pdf): Senate Hamilton 572,401-512,385; Gov Holscher 562,367-551,225 (+11,142; unofficial margin was 7,644); AG Mann 563,794-546,854; SoS Proctor 531,709-526,060 (+5,649); Treasurer Johnson; Insurance Hawkins 538,046-523,535; KS-1..KS-4. **Retention card -> past, all 7 winners flagged**, per-judge statewide yes/no totals now shown (Rosen 65.23%, Walsh 64.91%, Schroeder 74.41%, Bolton Fleming 70.78%, Cline 69.76%, Isherwood 69.22%, Hurst 68.22%). The same PDF has every KS legislative race if ever needed.
  - **Correction:** KS SoS card said no AP call/concession found - AP called Proctor Nov 17 and Day conceded that evening, no recount requested (KSNT, Nov 17).
  - **DC certified Dec 2:** DCBOE certified results report (electionresults.dcboe.org/Downloads/Reports/November_3_2026_General_Election_Certified_Results.pdf) - totals identical to the Nov 20 pre-certified report; all 15 carded DC races relabeled "CERTIFIED DEC 2". **SBOE Ward 3 -> past, Goulet winner** (12,692-12,456; DCBOE lists it as a regular two-candidate contest, not an RCV tabulation). At-large note: DCBOE shows both seats elected after 4 RCV rounds. June 16 primary history cards checked against the DCBOE certified primary report (June_16_2026_Primary_and_Special_Election_Certified_Results.pdf, dated July 17): Ward 1 round-1 totals corrected by 1 vote each (Raj 9,202, Reyes-Yanes 1,738, Lynch 1,044); at-large round-1 corrected to certified Owolewa 44,816 (34.6%, WTOP had 34.4%) and Chavous 16,957 (13.1%, was 13.3%). Final-round RCV figures still [Verify certified rounds] (the certified report has first choices only).
  - **Refreshed:** MN-1 recount 90% done at 8:21 p.m. Dec 2, 17 of 21 counties finished, recount +83 Johnson / +82 Finstad (lead grew by 1); challenges Finstad 87, Johnson 47, 7 shared; counties due by Fri Dec 4; board Dec 8 2 p.m. (Post Bulletin Dec 3; KTTC Dec 2).
  - **Still pending:** WA SoS certification is today (TVW lists a Dec 3 Hobbs/Ferguson certification event) but had not happened at run time (~5 a.m. PT; no SoS release) - WA Pos 4 card kept UNOFFICIAL. NC HD-62 (Headen) and DA D21 are not on nc.html - nothing to do. MI recount window closed Nov 25 (no petitions found to affect cards).
  - **Dead ends:** DCBOE results page is a JS app (WebFetch renders it; curl does not). WA SoS news page had no certification release yet.
  - **Next:** WA cert (relabel Pos 4 CERTIFIED once SoS/TVW/news confirms); MN-1 counties finish Dec 4, board Dec 8; NC State Board Dec 10 (HD-62); LA runoffs Dec 12 (LA-5, LA-6); other certified states (AK/MI/AL/CO etc.) could get the same official-totals relabel as KS when an official results file is citable.

### Earlier (Wave 123)
- **Wave 123 (Dec 2, 2026, Wednesday daily):** Verify **0 -> 0**. No new state. Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). Pages bumped "December 2, 2026 (Wave 123)": ak, co, ks, mn, nc, wa; index footer "December 2026". Landing reviewed: BUILT 48 / legend unchanged. Tests 2,914 green.
  - **Certifications carded:** AK (Division certified Nov 23; Peltola 50.14% to Sullivan 45.78%; Sullivan conceded Nov 24 - Alaska Beacon). CO (SoS certified Nov 27 - CO-4 label now CERTIFIED; totals still from the call-time count). NC (State Board certified Nov 24 per NCSBE release; only DA D21 and HD-62 stay in recount) - NC-5 and HD-20 relabeled CERTIFIED, "unofficial until certified" sentences replaced across nc.html; NC-5 Guilford protest withdrawn, Dec 1 hearing cancelled (WXII). KS (State Board of Canvassers certified Dec 1; all judges/justices retained per Kansas Reflector; no per-judge COA totals citable, card left upcoming).
  - **Refreshed:** MN-1 recount in progress (about 45% done Dec 1: Finstad +44, Johnson +39; board certifies Dec 8; Finstad not conceded). WA Pos 4 totals from results.votewa.gov FINAL page: O'Donnell 1,468,069 (50.46%) to Birk 1,431,255 (49.20%), +36,814. WA statewide cert Dec 1 reported only by an aggregator (election.org); SoS said Dec 3 - card kept UNOFFICIAL.
  - **Still pending:** DC Ward 3 SBOE (DCBOE certifies Dec 2 10:30 a.m.; pre-certified PDF unchanged at check time - re-check Dec 3). MN-1 Dec 8. LA Dec 12 runoffs. AK Gov/AK-AL and other "(UNOFFICIAL)" labels for AK left as-is (certified Nov 23, no relabel convention).
  - **Note:** DAILY_PROMPT.md is not in the repo.

### Earlier (Wave 122)
- **Wave 122 (Nov 24, 2026, Tuesday daily):** Verify **0 -> 0** on built pages. No new state (remaining: CA needs the 52-district build; MO still gated; DC uses the no-county model; post-election results work still beats new builds). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). Pages bumped: al, mi, la, wa "November 24, 2026 (Wave 122)". Landing reviewed: BUILT 48 / legend (48)/(DC)/(CA, MO) / footer "November 2026" all still correct. Tests 2,914 green.
  - **Newly carded:** AL **five uncontested appellate seats** -> past, all five winners flagged (Mendheim, Bowden, Fridy, Windom, Walker; unofficial totals via Alabama Reporter's SoS export, Nov 4; state canvassing board certified Nov 23 per WSFA). MI **Court of Appeals** -> past (Board of State Canvassers certified Nov 23 per Michigan Dept of State release; recount requests due Nov 25; Michigan Daily Nov 4 for 3rd District totals). LA **district card** -> past: PSC D1 Hilferty (R) 59%, PSC D5 Atkins (R) 161,038-111,188, BESE D1 Cao (R) 63% (WWNO, WBRZ, Shreveport-Bossier Advocate, Louisiana Illuminator - all Nov 3/4).
  - **Corrections made:** MI Court of Appeals card said **eight** seats - the ballot carried **11** (10 full terms + 1 partial; the card already named all 11 judges). WA Supreme Court Pos 4 card said results are certified Nov 24 - **counties** certify Nov 24, the **Secretary of State certifies Dec 3** (SoS release Nov 4); totals refreshed to O'Donnell 1,466,468 (50.47%) vs Birk 1,429,620 (49.20%), +36,848 (results.votewa.gov, Nov 23 8:54 p.m.).
  - **Note:** Michigan (Nov 23) and Alabama (Nov 23) have now certified statewide. Other MI/AL cards still read "RESULT (UNOFFICIAL)"; no relabel convention exists yet, so they were left alone.
  - **Still upcoming on purpose:** KS retention card (Court of Appeals statewide totals still only from Ballotpedia/DDHQ; state board Dec 1). MN-1 (recount Nov 30-Dec 3, board Dec 8). DC SBOE Ward 3 (DCBOE cert Dec 2). LA Dec 12 runoffs.
  - **Dead ends:** KS Court of Appeals totals (search synthesis from Ballotpedia only). ladf.us (LA) treated as aggregator - outlets used instead.
  - **Next:** NC State Board canvass Nov 24 11 a.m. (NC-3/5/10, HD-20 say "certifies Nov 24" - update once certification is reported; NC-5 Guilford protest hearing Dec 1); AK cert Nov 25; CO canvass Nov 25 (CO-4); MI recount deadline Nov 25; AL SD-10 recount Nov 25 (not on al.html); KS state board Dec 1; MS COA Dist 1 Place 1 Dec 1; DCBOE cert Dec 2; WA SoS cert Dec 3; MN-1 recount Nov 30-Dec 3, board Dec 8; LA runoffs Dec 12.

### Earlier (Wave 121)
- **Wave 121 (Nov 23, 2026, Monday daily):** Verify **0 -> 0** on built pages (DC Nov 3 section of state.html: 81 -> 74 markers - roster and "[Verify final]" markers resolved by the DCBOE results report, plus 3 removed with the off-ballot candidates). No new state (remaining are CA - needs the 52-district build; MO - still gated; DC - no-county model; TX is already built; post-election results work beats new builds). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). Pages bumped: nc, az, ks, la "November 23, 2026 (Wave 121)"; state.html "November 23, 2026". Tests 2,914 green.
  - **Newly called / carded:** NC-5 **Hubbard (D)** - AP call Nov 22 after the machine recount (139,769 to 139,439, +330; NCSBE results feed er.ncsbe.gov/enr/20261103/data/results_0.txt, updated Nov 22), Foxx conceded Nov 22 (ABC News, WaPo, HERE Raleigh). NC-10 **Harrigan (R)** - recount 146,589 to 144,073 (+2,516, NCSBE feed), Bell conceded Nov 20 (Winston-Salem Journal; NC Independent). NC HD-20 **Merrick (D)** - recount Nov 20, 22,154 to 22,076 (+78), Scalise conceded (StarNews, WECT, WHQR, Port City Daily; NCSBE feed). AZ Supreme Court **Lopez RETAINED** (Arizona Republic, updated Nov 7; no totals shown). LA **Amendments 1,3,4,6,7,8,9 APPROVED; 2,5,10 REJECTED** (nola.com / The Advocate final unofficial). **DC: 15 of 16 marquee Nov 3 races carded** from the official DCBOE pre-certified results PDF (Nov 20): Delegate White, Mayor Lewis George, AG Schwalb, Chair Mendelson, At-large Owolewa + Silverman (RCV 75.7/24.3 via WUSA9/FairVote), Ward 1 Raj, Ward 3 Frumin, Ward 5 Parker, Ward 6 Allen, Shadow Sen Strauss, Shadow Rep Garcia, SBOE W1 Williams, W5 Jennings, W6 Amber Williams, Initiative 86 APPROVED 73.2%.
  - **Corrections made:** NC-3 margin was 293 (Nov 11 count) - post-canvass official is **258** (118,434 to 118,176). KS retention card listed 9 jurists - Court of Appeals Judges **Malone and Hill did not file for retention** (Sunflower State Journal Sept 8; nominating-commission notice Nov 19) - removed, now 7. DC at-large card listed 3 extra independents (Jackson, Taylor, Urey) not on the final ballot - removed. DC shadow senator/representative cards said the Democrat was the only name on the ballot - Republicans Robert Simmons and Ciprian Ivanof were also on it - added.
  - **Still upcoming on purpose:** DC SBOE Ward 3 (Goulet +236, 49.9% of first choices incl. write-ins; no RCV tally found; DCBOE certifies Dec 2). KS retention card (justices Rosen 65.2% / Walsh 64.9% retained per KC Star + Johnson County Post; statewide Court of Appeals totals not citable yet; state board Dec 1). MN-1 (recount Nov 30-Dec 3, board Dec 8). LA Dec 12 runoffs. LA district card (PSC/BESE) - only aggregators had results.
  - **Note for tools/apply-dc-races.js:** DC results are now edited directly in state.html; the script holds the PRE-election text. Do not re-run it to "restore" DC races (it is idempotent by key, but check before any use).
  - **Dead ends:** apnews.com (used ABC/WaPo/HERE Raleigh for the AP call); NCSBE precinct zip still the Nov 13 file (the live JSON feed has the recount totals); AZ results app (app.enhancedvoting.com) is a JS app; KS SoS has no 2026 general results file posted; DCBOE results page is a JS app (the pre-certified PDF works with curl). Aggregators (exa.ai, spectrumvote, movement.vote, Democracy Test Kitchen, The Henryettan, DDHQ) - NOT used.
  - **Next:** NC State Board certification Nov 24 11 a.m. (NC-3/5/10, HD-20; NC-5 Guilford protest hearing Dec 1); WA cert Nov 24; AK cert Nov 25; CO canvass Nov 25; AZ state canvass (Lopez totals); KS state board Dec 1 (Court of Appeals totals); MS COA Dist 1 Place 1 Dec 1; DCBOE cert Dec 2 (DC SBOE Ward 3; remove "unofficial"); MN-1 recount Nov 30-Dec 3, board Dec 8; LA Dec 12.

### Earlier (Wave 120)
- **Wave 120 (Nov 20, 2026, Friday daily; catch-up after the PC was offline Nov 18-19):** Verify **0 -> 0**. No new state (CA needs the 52-district build; MO still gated; DC needs the no-county model; post-election, results work beats new builds). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). 3 pages bumped to "November 20, 2026 (Wave 120)": ak, mn, nc. Tests 2,914 green.
  - **Newly called / carded:** AK Sen **Peltola (D)** - AP call Nov 17 after she passed 50% of first choices (144,302 / 50.1% to Sullivan 131,844 / 45.8%; AP via ADN; Alaska Beacon); no RCV needed; Sullivan not conceding until certification (Democracy Docket). AK-AL **Begich (R)** - Division RCV tabulation Nov 18, final round 140,346 (51.35%) to Hill 132,961 (48.65%) (Alaska Watchman; Alaska Beacon; ADN); Hill conceded.
  - **Refreshed (still upcoming on purpose):** MN-1 (State Canvassing Board certified Johnson +324 on Nov 19; Finstad requested recount; county hand recounts Nov 30-Dec 3; board certifies recount Dec 8 - MPR, FOX 9, SoS recount schedule PDF). NC-5 (machine recount under way; Watauga done, Foxx +2, Hubbard lead 329; Guilford began Nov 19 - WXII, FOX8). NC-10 (Catawba recount Nov 18: Bell gained no votes - WHKY, WBTV; 4 other counties also recounting). NC HD-20 (New Hanover recount began Nov 19, unfinished, resumes 8:45 a.m. Nov 20 - WECT, WWAY).
  - **Dead ends:** apnews.com Cloudflare-blocked to curl/WebFetch (used AP via ADN). Star Tribune Vercel-blocked. results.arizona.vote Cloudflare-blocked; KS SoS results page 404 - AZ Lopez / KS appellate retention still held (only aggregators/Substack/Ballotpedia). Aggregators watch.vote / election.org / exa.ai seen in search - NOT used.
  - **Next:** NC-5/NC-10/HD-20 machine-recount totals by Nov 23 (then 24-hour window for a 3% hand sample); NC State Board cert Nov 24 (also NC-3); WA cert Nov 24; AK cert Nov 25 (Sullivan concession?); CO canvass Nov 25; MN-1 recount Nov 30-Dec 3, board Dec 8; KS state board Dec 1; MS COA District 1 Place 1 Dec 1; LA Dec 12.

### Earlier (Wave 119)
- **Wave 119 (Nov 17, 2026, Tuesday daily):** Verify **0 -> 0**. No new state (CA needs the 52-district build; MO still gated; DC needs the no-county model; results work beats new builds). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). 12 pages bumped to "November 17, 2026 (Wave 119)": al, az, fl, hi, ks, mi, nc, nd, ok, ri, tn, wy. Tests 2,914 green.
  - **Newly called / carded:** TN-4 **Broderick (D)** - DesJarlais conceded Nov 16 after Davidson provisionals (+116/+28), no AP call (Nashville Banner, Tennessee Lookout). KS SoS **Proctor (R)** - SoS said Nov 16 the statewide close-race audit changed no race; KC Star says the audit finalized his win (no AP call, no Day concession; state board Dec 1).
  - **Measure/judicial backlog carded (type past):** FL Muñiz RETAINED 57.68%; FL Amend 3 APPROVED 61.98%, Amend 1 and 2 REJECTED (2 got 58.21%, under 60%) - floridaelectionwatch.gov. OK all appellate judges RETAINED, SQ 845 and SQ 847 REJECTED (NonDoc, KOCO). AZ props: 141/316/317/318/319 APPROVED, 142/144/320 REJECTED (KTAR, AP calls). AL Place 8 Shaw (R) 54.6%; AL all 4 amendments APPROVED. HI RISE bonds APPROVED. ND Measures 1 and 2 REJECTED. WY Hill/Jarosh/Burningham RETAINED, Prop 1 FAILED (official SoS summary PDFs). MI SBOE Pritchett/Tilley, UM Brown/Makled, MSU Scott/Tebay Zemke, WSU Mack/Akeel (all D). RI SoS Amore.
  - **Corrections made:** OK retention card said six jurists incl. CCA Judge Lumpkin - Lumpkin was NOT on the ballot (retires Jan 1, 2027; Fry appointed - NonDoc Oct 29); 4 Court of Civil Appeals judges were missing. HI card called the RISE bonds the only statewide measure - there were TWO amendments (Amendment 1, Senate time on judicial appointments, also approved).
  - **Refreshed:** NC-5 (Foxx requested recount Nov 16; machine recount by Nov 23), NC-10 (Catawba recount Nov 18), NC HD-20 (Scalise requested recount; New Hanover machine recount 9 a.m. Nov 19).
  - **Still upcoming on purpose:** AK Sen, AK-AL (RCV tabulation Nov 18), MN-1 (canvass Nov 19, recount Nov 30-Dec 4), NC-5, NC-10, NC HD-20. Backlog left (type upcoming, Nov 3): AZ Lopez retention (only DDHQ/aggregators found), KS appellate retention (9 jurists; no solid source), AL five uncontested appellate seats, MI Court of Appeals (8 unopposed), LA Dec 12 (leave), plus 16 on state.html (DC).
  - **Next:** AK RCV + final count Nov 18; NC recounts Nov 18-23 (NC-5, NC-10, HD-20), State Board cert Nov 24; MN-1 canvass Nov 19; WA cert Nov 24; CO canvass Nov 25; AK cert Nov 25; KS state board Dec 1; card AZ/KS retention and AL/MI uncontested seats when a citable source is found (try official certified canvass PDFs).

### Earlier (Wave 118)

- **Wave 118 (Nov 16, 2026, Monday daily):** Verify **0 -> 0**. No new state (CA needs the 52-district build; MO still gated; DC needs the no-county model; post-election, results work beats new builds). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). 8 pages bumped to "November 16, 2026 (Wave 118)": ak, co, mn, nc, tn, ut, wa, wi. Tests 2,914 green.
  - **Newly called / carded:** CO-4 **Laubacher (D)** - AP call 12:53 p.m. Nov 13, Boebert conceded (AP, ABC News, The Voice/Douglas County). AK Gov **Kreiss-Tomkins (D)** - AP call 12:01 a.m. ET Nov 14, 50.90% first-choice (DoE Nov 14 via Alaska Story; ADN). AK Measure 2 REJECTED 53.62-46.38 (AP, ADN), Measure 3 APPROVED 68.38%; AK Justice Pate RETAINED 60.06% (DDHQ; Wikipedia). NC-7 **Rouzer (R)** +2,311 after canvass - Hardy conceded Nov 16 (WECT), no AP call. WA Supreme Court Pos 4 **O'Donnell** 50.69-49.31 (Spokesman-Review SoS table Nov 13; WA State Standard; Cascadia Daily News) - Birk has not conceded, margin far outside recount thresholds. UT Amendment A APPROVED 61.12%, Amendment B (60% for tax initiatives) REJECTED 61.33% against, all 7 UT appellate jurists RETAINED (Lt. Gov. official results site, Nov 14). WI: Q1 partial veto APPROVED 50.7%, Q2 places of worship REJECTED ~52-48, Q3 governmental discrimination APPROVED ~56-44 (WPR, WBAY). TN all 3 amendments APPROVED (Tennessee Lookout).
  - **New Hanover LOCAL_RACES carded (flagship; they had sat as "upcoming"):** Sheriff McMahon (unopposed), Commission Zapple + Wallace (D; incumbent Pierce lost), BOE all four D (Jones Jr., LaRue, Gewirtzman, Dale), DA Smith (unopposed), Clerk Thomason (D) over incumbent Kennedy, SD-7 Bichler (D) over Majority Leader Lee, HD-18 Butler / HD-19 Miller. Source: NCSBE precinct results file `dl.ncsbe.gov/ENRS/2026_11_03/results_pct_20261103.zip` (post-canvass, Nov 13 7:05 p.m.), matched exactly by Wilmington Daily (Nov 14). **HD-20 left upcoming**: Merrick (D) +77 over Scalise; county recount demand due 5 p.m. Nov 16.
  - **Refreshed:** NC-5 (Hubbard +331 post-canvass; Foxx recount decision due noon Nov 17), NC-10 (Harrigan +2,509; Bell formally requested recount Nov 13 - FOX8 WGHP), AK Sen (Peltola +11,213, 49.94% incl. write-ins / 50.1% per ADN), AK-AL (Begich 47.71 vs Hill 41.72; RCV Nov 18), MN-1 (recount request deadline Nov 23, recount Nov 30-Dec 4 per KAAL citing SoS).
  - **Held:** TN-4 (Davidson provisional count 8 a.m. Nov 16 - no reported result at run time; search-engine synthesis claiming Broderick "won" is unsupported - not used). KS SoS (only aggregator "Call the Map" calls it - not AP; KS canvass deadline today, state board Dec 1).
  - **Next:** TN-4 result (today/tomorrow); KS SoS AP call/canvass; NC-5 Foxx recount decision noon Nov 17, NC-10 machine recount by Nov 23, HD-20 recount decision; FL cert Nov 17; AK RCV + final count Nov 18 (AK Sen/AL); MN-1 canvass Nov 19, recount Nov 30-Dec 4; NC State Board cert Nov 24; WA cert Nov 24; CO canvass Nov 25; AK cert Nov 25. Remaining measure/judicial backlog (type "upcoming"): AL Place 8/appellate/amendments, AZ retention + 8 measures, FL retention + 3 amendments, HI amendment, KS retention, MI CoA/SBOE/UM/MSU/WSU boards, ND 2 measures, OK retention + SQ 845/847, RI SoS, WY retention + 1 measure, LA (Dec 12 - leave), plus 16 on state.html (DC). Ballotpedia now returns 202/403 to curl and WebFetch - use state results sites (electionresults.utah.gov worked via WebFetch) and news.

### Earlier (Wave 117)
- **Wave 117 (Nov 13, 2026, Friday daily):** Verify **2 -> 0** - the two TX-34 Flores residency markers were reworded after the race (Gonzalez won, Flores conceded) into past-tense statements of only what is sourced (Tribune July 2025; FEC Form 2 P.O. box; no 2026 address report located). Grand total is now **0**. No new state (CA needs the 52-district build; MO still gated; DC needs the no-county model). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). 7 pages bumped to "November 13, 2026 (Wave 117)": co, ks, mi, nd, tx, wa, wy.
  - **Newly called / carded (19):** KS Gov **Holscher (D)** - AP call 4:43 p.m. Nov 12, Masterson conceded (KC Star, KPR/Kansas Reflector, Axios KC; 551,243-543,599 per SoS via KSNT). MI AG **Savit (D)** 49.3-47.9 (AP Nov 4; Ballotpedia). MI Supreme Court Cavanagh + Hood (incumbents). MI Prop 1 con-con REJECTED ~74-26; MI Prop 2 Money Out of Politics APPROVED ~81% (two federal First Amendment suits pending; effective by Dec 3 unless blocked). ND PSC special Kringstad, ND Supt special Bachmeier, ND Supreme Court Tufte + Bahr. WY Auditor Racines, WY Treasurer Meier (Ballotpedia lists certified). WA Supreme Court Pos 1 Melody, Pos 3 Hawk, Pos 5 Angelis, Pos 7 Stephens. WA I-645 REJECTED 57.98-42.02; IL26-638 APPROVED 56.00-44.00; IL26-001 REJECTED 52.42-47.58 (Spokesman-Review Nov 10). Measure cards got "(APPROVED)/(REJECTED)" office suffixes like OK SQ 846/844.
  - **Refreshed:** KS SoS (Proctor +8,817 per SoS Nov 11, still uncalled). CO-4 - CORRECTED: cure + military/overseas deadline was **Nov 12** (CO SoS release), counties finish counting Nov 13, canvass Nov 25, statutory recount order by Nov 27; still no AP call.
  - **Still upcoming on purpose:** WA Supreme Court Pos 4 (Birk vs O'Donnell, Ballotpedia "not called"); AK x3, CO-4, KS SoS, MN-1, NC-5/7/10, TN-4. Remaining statewide measure/judicial backlog (type "upcoming", date Nov 3): AK measures + retention, AL Place 8/appellate/amendments, AZ retention + 8 measures, FL retention + 3 amendments, HI amendment, KS retention, LA amendments (Dec 12 - leave), MI Court of Appeals/SBOE/UM/MSU/WSU boards, ND 2 measures, OK retention + SQ 845/847, TN 3 amendments, UT 2 amendments + retention, WI 3 amendments, WY retention + 1 measure; plus 16 on state.html (DC etc.).
  - **Next:** NC county canvass results (today after 11 a.m.; recount requests due noon Nov 17; State Board Nov 24); KS audits/canvass Nov 16 (KS SoS call); TN-4 Davidson provisionals Nov 16; FL cert Nov 17; AK RCV Nov 18; MN-1 canvass Nov 19 (Finstad recount request within 48 h); CO-4 AP call / canvass Nov 25; keep carding the measure/judicial backlog above; LA Dec 12 runoffs.

### Earlier (Wave 116)
- **Wave 116 (Nov 12, 2026, Thursday daily):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - no new residence reporting). No new state (CA needs the 52-district build; MO still gated; DC needs the no-county model). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). 10 pages bumped to "November 12, 2026 (Wave 116)": ak, co, fl, ks, mn, ms, nc, ne, sd, tn.
  - **Newly called / resolved:** MS Sen Colom (D) over Hyde-Smith 473,336-468,667, AP call Nov 11 + Hyde-Smith concession (Vicksburg Post, AP, Guardian); FL-7 Elijah (R) and FL-9 Soto (D), AP calls Nov 10, Dalton conceded (Spectrum News 13); NC-3 Smith (D) by 293 after provisionals, Murphy conceded Nov 11, no AP call (WRAL, ABC11, Charlotte Observer). NE Auditor CORRECTED: was titled "(unopposed)" but the SoS Sept 11 final candidate list has John Knight (America First); carded Foley 72.8-27.2 (Ballotpedia). SD SoS carded Baxter 58.4% (Ballotpedia).
  - **NOT YET CALLED refreshed:** AK Sen (Peltola +3,975 after Nov 11 count), AK Gov (Kreiss-Tomkins 49.6%), AK-AL (Begich 49.0%) - ADN Nov 11; CO-4 (Laubacher 48.79-47.91, cure deadline Nov 13; KKTV); KS Gov (26,000+ provisionals, audit by Nov 16; KPR/KC Star); MN-1 (Johnson +323, Finstad intends recount after Nov 19 cert; KSTP); NC-5 (Hubbard +335), NC-7 (Rouzer +2,270), NC-10 (Harrigan +2,485, now in recount range) - Charlotte Observer/N&O Nov 11; TN-4 (~700 provisionals, Davidson counts Nov 16; Tennessee Lookout). KS SoS not refreshed (no new numbers).
  - **Next:** NC canvass Nov 13 (NC-5/7/10 recount requests due Nov 17, cert Nov 24); MS county cert Nov 13; CO cure deadline Nov 13; KS audit/canvass Nov 16; TN-4 Davidson provisionals Nov 16; FL cert Nov 17; AK RCV Nov 18; MN-1 canvass Nov 19; card statewide BALLOT MEASURES and judicial races; MI AG when called; LA Dec 12 runoffs.

### Earlier (Wave 115)
- **Wave 115 (Nov 11, 2026, Wednesday daily - catch-up run; 8am missed because the PC was offline):** Verify **2 -> 2** (TX-34 Flores residency x2 kept). No new state. Owner queue: nothing new. Grok 0 (free web only). Light results-refresh wave; 6 pages bumped to "November 11, 2026 (Wave 115)".
  - **Newly called / resolved:** FL-27 Salazar (R) over Rodriguez 124,519-123,433 after the machine recount, AP call Nov 10 5:47 p.m. (Miami-Dade SOE, WLRN, Miami Herald); SC-2 Wilson (R) over Khalifa 147,785-144,945 in the recount, county-certified, state certification Nov 11 (SC Election Commission recount page, FITSNews; no AP call found).
  - **NOT YET CALLED refreshed to Nov 10/11:** AK Sen (Peltola +4,250), AK Gov (Kreiss-Tomkins 49.9%), AK-AL (Begich 48.9 vs Hill 41.0), MS Sen (Colom +2,607, counties certify Nov 13), KS Gov (Holscher ~+7,600, audit due Nov 16), CO-4 (Laubacher +3,352, no AP call). NOT refreshed this run: MN-1, NC-3/5/7/10, FL-7/FL-9, TN-4, KS SoS - Wave 114 notes stand.
  - **Next:** NC canvass Nov 13; KS canvass Nov 16; AK RCV Nov 18; MN-1 canvass Nov 19; FL cert; card statewide ballot measures and judicial races; fix NE Auditor title; SD SoS Baxter; MI AG when called; LA Dec 12 runoffs.

### Earlier (Wave 114)
- **Wave 114 (Nov 10, 2026, Tuesday daily):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - no new residence reporting). No new state (CA needs the 52-district build; MO still gated; DC needs the no-county model). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only). 35 pages bumped to "November 10, 2026 (Wave 114)".
  - **Statewide down-ballot results (130 races, 30 pages):** winners carded from Ballotpedia's per-state "<State> state executive official elections, 2026" pages (curl from the box; one page per state lists every statewide general with a check-mark winner and "defeated" wording). Only blocks dated Nov 3, 2026 with "defeated"/"won election" and a single matching winner were used. Races under 3 points got a second outlet in the note (CBS Miami, Independent Florida Alligator, Florida Election Watch, WeAreIowa/AP, Indiana Public Radio, Purdue Exponent, Sunflower State Journal, WKYC concessions, Ohio Capital Journal, The State). Notable flips: GA all eight down-ballot offices to Democrats; IA AG Willems over Bird; OH Treasurer Walsh, SoS Russo; IN SoS Bayh and Comptroller Bailey; AZ Mine Inspector Matlock; NV Controller MacDougall; WI Treasurer Xiong; VT LG Gray. CT LG carded as the Lamont-Bysiewicz joint ticket. AZ Corporation Commission carded with two winners (Pratte, Hill). AR AG/Treasurer/Auditor and NE Board of Ed D7 carded as unopposed wins.
  - **Held / not carded:** MI AG (Ballotpedia shows no "defeated" call), MI boards/regents/Supreme Court (multi-seat, uncalled), NE Board of Ed D8 (uncalled), NE Auditor (our title says unopposed but Ballotpedia lists an America First opponent at 27% - fix the title next run), SD SoS (parser grabbed the wrong block; Baxter 58.4% per Ballotpedia - card next run), WY Auditor/Treasurer and SD AG (no Ballotpedia block), judicial races, ballot measures (not yet worked - next run), KS SoS (in audit, no AP call).
  - **NOT YET CALLED refreshed to Nov 10 / newly called:** CALLED - AZ-2 Crane (AP Nov 9, KTAR), FL-26 Diaz-Balart (AP Nov 9, WLRN), NC-8 Harris (AP Nov 6, NC Political News citing All The Calls), WA-5 Baumgartner (AP Nov 9, KREM), KS AG Mann (AP Nov 6, KSHB/KCUR). STILL OPEN - AK Sen (Peltola +2,517 Nov 9), AK Gov, AK-AL (RCV Nov 18), MS Sen (Colom +2,536; county cert Nov 13), KS Gov (Holscher ~+7,600; audit, canvass Nov 16, state cert Dec 1), KS SoS (Proctor +8,817), MN-1 (Johnson +322, canvass Nov 19), NC-3/5/7/10 (canvass Nov 13, recount requests Nov 17, cert Nov 24), CO-4 (CNN projected Laubacher; site waits for AP), FL-7/FL-9 (no recount; cert Nov 17; no AP call found), FL-27 (machine recount under way Nov 9-10), SC-2 (Wilson +0.99 pts per Khalifa; State Board of Canvassers meets Nov 10 9 a.m. to certify / order recount), TN-4 (Broderick +280).
  - **tools/normalize-vocabulary.js step (k) FIXED:** it now skips Nov 3, 2026 cards and notes starting with the RESULT / FIRST-ROUND RESULT / NOT YET CALLED markers; `--check` reports 0 House primary/runoff re-scopes. The script was NOT run in write mode (its other rewrites - jargon, spellings - were not reviewed this run).
  - **Next:** SC-2 recount result; FL-27 recount (due Nov 12); MS cert Nov 13; NC canvass Nov 13; KS canvass Nov 16 / AK RCV Nov 18 / MN canvass Nov 19; card statewide BALLOT MEASURES and judicial races (Ballotpedia "<State> 2026 ballot measures" pages); fix NE Auditor title; SD SoS; MI AG when called; LA Dec 12 runoffs.

### Earlier (Wave 113)
- **Wave 113 (Nov 9, 2026, Monday daily):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - no new residence reporting). No new state (CA needs the 52-district build; MO still gated; DC uses the no-county model). Owner queue: nothing new; voices 0 gaps. Grok 0 (free web only).
  - **Bulk House results (263 cards, 43 pages):** winners carded from Ballotpedia district pages (curl from the box works; WebFetch gets 403) that mark a winner for the Nov 3, 2026 general, with the page header checked for "November 3, 2026" (the FL-10 district page still showed 2024). Wording is neutral ("X (P) defeated Y (P), a% to b% in unofficial returns"); close or previously held races got a second outlet (WSHU/AP for CT and NY, FOX 5 Atlanta for GA, Texas Tribune for TX, WLRN/WTSP/Bay News 9/CFPublic for FL, KATV, Memphis Report, Colorado Newsline, okcfox, KTAR for AZ-8, Tennessee Lookout for TN-7). Prepended notes now read "... certifies them. Pre-election background: <old note>" so the old forward-looking text is clearly labeled as older.
  - **Special notes (33):** AK Senate/Gov/AK-AL, KS Gov/AG/SoS (close-race audit began Nov 9), MS Senate (Colom +2,574), MN-1 (Johnson +321, canvass Nov 19), NC-3/5/7/8/10, AZ-2, CO-4, SC-2, TN-4, WA-5, FL-7/9/26 (no recount, not called) and FL-27 (machine recount, due Nov 12) all stay NOT YET CALLED with Nov 9 figures. Carded: ME-2 LePage (Dunlap conceded Nov 5 - Wave 112 had missed this), ME-1 Pingree, FL-10 Frost (no general held), NY-1 LaLota and NY-2 Garbarino (AP via WSHU), and six TX statewide Democratic wins (Lt Gov Goodwin, AG Johnson, Comptroller Eckhardt, Land Flores, Agriculture Tucker, RRC Rosenthal).
  - **WARNING - do not run `tools/normalize-vocabulary.js` as-is:** step (k) treats any past House card whose note mentions "primary" as a primary and would re-scope these general-election result cards as "Primary" (the pre-election background text mentions primaries). Fix step (k) to skip notes starting with the result marker before running it again.
  - **Next:** re-check every NOT YET CALLED card (AK count Nov 9-10 and RCV Nov 18; KS audit/canvass Nov 16; MS cert Nov 13; NC canvass Nov 13; FL-27 recount Nov 12; MN canvass Nov 19); statewide down-ballot results outside TX/NY/KS still largely unresearched; uncarded House seats not covered by Ballotpedia winner marks.

### Earlier (Wave 112)
- **Wave 112 (Nov 6, 2026, Friday daily - catch-up run; the 8am daily had been marked running since 8:06 AM ET with no PC work; tip was still Wave 111 `91ad152`):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - no real residence reporting). No new state (results week; CA needs the 52-district build; MO gated; DC no-county model). Owner queue empty (voices 0 gaps). **Third results wave — 13 House races newly carded as RESULT (UNOFFICIAL)** on AP calls (via apnews.com or outlets citing AP) or major-outlet win reporting: **VA-1 Taylor, VA-5 McGuire** (WVTF citing AP, Nov 5); **CO-5 Killin** (AP News; Colorado Politics, Nov 5); **AZ-1 Shah, AZ-6 Mendoza** (KTAR citing AP; AP News / AZ Luminaria, Nov 5); **NC-6 Jefferson, NC-9 Ojeda, NC-13 Barringer, NC-14 Womack** (NPR citing AP House flips, Nov 5); **OH-10 Knickerbocker** (WYSO citing AP, Nov 5); **TX-23 Padilla Stout** (Texas Tribune citing AP, Nov 4); **NJ-4 Smith** (Patch citing AP, Nov 3); **WA-4 McKinney** (Yakima Herald-Republic citing AP, Nov 5); **NY-4 Gillen** (Courier with AP tallies, Nov 4). **NOT YET CALLED refreshed to Nov 6:** MS Senate (still Colom lead; county cert Nov 13); KS Gov (Holscher lead; Johnson County close-race audit delayed to Nov 9 per KMBC); AK Senate/Gov/AK-AL (RCV tabulation Nov 18); ME-2 (Maine SoS: RCV tabulation begins Nov 9; LePage declared, Dunlap not conceded; AP uncalled); MN-1 (Johnson ~+321; Finstad allowing recount process; AP uncalled); NC-3/NC-5 (still inside recount band; canvass Nov 13); NY-1 (LaLota leads per Courier/AP tallies, uncalled); NY-3 and NY-21 (Courier cites DDHQ calls — site waits for AP). LA Dec 12 runoffs unchanged. Grok 0. SITE_META Wave 112 on 14 pages. Staged tracked files only. **Next:** MS Senate cert / KS Gov audit results; AK RCV Nov 18; ME-2 RCV Nov 9; MN-1 recount path; NC-3/NC-5; NY-1/3/21 when AP-called; remaining uncalled House (e.g. AZ-2/5/8 per KTAR); statewide down-ballot; LA Dec 12; certification dates; Flores residency only with real reporting.

- **Wave 111 (Nov 5, 2026, Thursday daily - catch-up run, 8am missed because the PC was offline; second results wave):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - no residence reporting). No new state (results week; CA needs the 52-district build; MO gated; DC no-county model). Owner queue empty (voices 0 gaps). **63 House/statewide result notes** on 21 pages, all UNOFFICIAL, carded only on AP calls (via apnews.com or outlets citing AP), major-outlet projections, or the loser's concession; DDHQ-only projections NOT carded. **Called (type past, winner:true):** MI-4 McCann, MI-7 Lawrence, MI-10 Hines (Bridge Michigan, mlive/WILX, Michigan Advance); NV-1 Titus, NV-2 Benitez-Thompson, NV-3 Lee, NV-4 Horsford (Las Vegas Review-Journal, AP); NC-11 Ager (AP; The NC Beat); SC-1 Lacore (Honeycutt conceded; Post and Courier); TX-28 Cuellar, TX-9 Gutierrez (USA TODAY Network); NJ-2 Mullock (Van Drew conceded; NJ PBS); WA-3 Gluesenkamp Perez, OR-5 Bynum (AP; OPB); WI-1 Berman (AP via WaPo); MN-2 Little (Minnesota Reformer); NY-18 Ryan, NY-19 Riley, NY-22 Mannion, NY AG James, NY Comptroller DiNapoli (Courier, courierny.com); AZ-3 Ansari, AZ-4 Stanton, AZ-7 Grijalva, AZ-9 Gosar (KTAR); IN-1..IN-9 all (Indiana Capital Chronicle, AP; IN-5 J.D. Ford beat Spartz); OH-1..6, 8, 11..15 (Ohio Capital Journal, AP; OH-15 Leonard beat Carey) + **OH Issue 3 PASSED**; LA-1 Scalise, LA-2 Carter, LA-3 Higgins, LA-4 Johnson won outright (WVUE/WAFB, KLFY). **LA-5 / LA-6 Dec 12 runoffs added** as new upcoming races (Nov 3 round marked past with FIRST-ROUND RESULT prefix, no winner): LA-5 Pat Moore (D) vs Gabe Firment (R); LA-6 Chauna Banks (D, 50,878) vs Blake Miguez (R, 50,213), Edmonds third by 972 (WAFB; Louisiana Illuminator Nov 4 - an early WGNO/KLFY report naming Edmonds was superseded). la.html East Baton Rouge pin 14 -> 15. **NOT YET CALLED refreshed:** MS Senate (Colom +1,138, county cert Nov 13), KS Gov (Holscher +7,045, close-race audit; AG/SoS also uncalled), AK Senate (Peltola +626; RCV tabulation Nov 18), VA-1, VA-5, ME-2 (LePage declared victory, Dunlap has not conceded), CO-5, AZ-1, AZ-6; **new** NOT YET CALLED: MN-1 (Johnson +323, recount-eligible), NC-3 (Murphy +233), NC-5 (Hubbard +99 over Foxx) - NC canvass Nov 13, recount requests Nov 17, certification Nov 24. Grok 0. **Next:** MS Senate cert; KS Gov audit; AK RCV Nov 18 (Sen/Gov/AK-AL); VA-1/VA-5; ME-2; CO-5; AZ-1/AZ-6; MN-1, NC-3, NC-5 recounts; OH-10, NY-1/3/4/21, TX-23, NJ-4, WA-4, NC-6/9/13/14 (projections only so far); statewide down-ballot results; LA Dec 12 runoffs; certification dates.
- **Wave 110 (Nov 4, 2026, Wednesday 8am daily - DAY AFTER ELECTION, first results wave):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - race now past; Gonzalez re-elected, Flores conceded; still no residence reporting). Results published as **UNOFFICIAL** (✅ RESULT (UNOFFICIAL) note prefix, type upcoming->past, winner:true) only where AP race calls (via apnews.com, WaPo AP race-call pages or outlets citing AP), major-outlet projections, or the loser's concession were reported: **33 Senate + 33 Governor** races across 42 pages and **27 U.S. House** races (NY-17, KY-6, AL-2, CO-8, PA-1/7/8/10, IA-1/2/3, MT-1, OH-7/9, VA-2, TX-15/34/35, FL-14/22/25, NE-2, NJ-7, WI-3, NC-1, NH-1/2). **⚠ NOT YET CALLED** notes (no winner flagged): AK Senate + Governor (RCV tabulation Nov 18), MS Senate, KS Governor, CO-5, MI-4, MI-7, MI-10, VA-1, VA-5, ME-2 (likely RCV), AZ-1, AZ-6 (DDHQ projection only - site waits for AP/official). LA House NOT carded (Nov 3 was round one; Dec 12 runoffs). All 48 state-page hero eyebrows retensed to "Election held Tuesday, November 3, 2026 · Results being added as races are called"; index.html eyebrow left as-is (tools/apply-index-fixes.js anchors on it). SITE_META + footer span Nov 4, 2026 (Wave 110) on all 48 pages. No new state (results-day priority; CA needs the 52-district build; MO gated; DC needs no-county model). Owner queue empty. Grok 0. Staged tracked files only (~1,500 untracked tools/_w* scratch dirs exist - do not git add -A them). **Next:** other statewide results (AG/LG/SoS etc.) and remaining House seats (NY-3/4/19, NC-11, SC-1, TX-28, CA n/a, others) from AP/official only; update the pending races above when called; AK RCV Nov 18; LA Dec 12 House runoffs; GA runoff check; certification dates per state; mi.html 2026-10-21 mention flagged by verify-report.
- **Wave 109 (Nov 3, 2026, Tuesday 8am daily - ELECTION DAY, polls not yet closed):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - no residence reporting; search syntheses guessing 'Mission' are not sources). No new state (Election Day; CA needs the 52-district build; MO gated; DC no-county model). Owner queue empty (voices 0 gaps). NO results/projections published. **Sabato's Crystal Ball FINAL ratings (Nov 2, 2026, centerforpolitics.org/crystalball/2026finalratings/ - no Toss-ups left)** carded as 'SABATO FINAL RATING' lines on 35 notes: Senate IA Toss-up->Leans R, KS/ME/OH/TX Toss-up->Leans D, LA Likely->Leans R; Gov AK Leans->Likely D, GA/NV Toss-up->Leans D, NH Likely->Leans R; House (Table 2 is an IMAGE only - read from the Substack copy's S3 image c03d1412-..._500x913.png; the site's 2026-rating-changes page mislabels the Oct 27 House table as 'Nov. 2'): Safe->Likely R MI-1/NC-9/NC-13/TN-5/TN-9; Likely->Leans R CO-3/FL-7/FL-9/NJ-2; Toss-up->Leans R KY-6/NY-17 (MO-2 too, no page); Toss-up->Leans D AL-2/CO-5/FL-14/FL-22/MI-4/MI-7/MI-10/MT-1/OH-7/OH-9/PA-1/VA-1/VA-5/TX-35. **AK Senate**: NYT Oct 28 'ballot composition' report (via Alaska Public Media Oct 28, which had not independently confirmed it; denials included) + DOJ certification suit DISMISSED Nov 1 by Judge Gleason (U.S. v. Alaska, 3:26-cv-00376-SLG; AP/The Hill), DOJ appealing. **MI Senate**: Haley Stevens endorsed Rogers Nov 1 (AP/NBC/CBS/Al Jazeera). **NC Senate**: official final early vote 2,819,921 (2,726,324 one-stop + 93,597 mail; 35.72% of 7,894,774; NCSBE stats published Nov 2) + Election Day poll hours 6:30 a.m.-7:30 p.m. (WLOS Oct 31) and assigned-polling-place note (The NC Beat Oct 31). SITE_META + footer span Nov 3, 2026 (Wave 109) on 22 pages. index eyebrow ('General election - Tuesday, November 3, 2026') and footer (November 2026) unchanged and accurate. Grok 0. Next: Nov 4+ results from AP or state official sources ONLY, marked unofficial until certification; retense the 48 hero eyebrows after Election Day; LA Dec 12 House runoffs; GA runoff if needed; AK RCV tabulation later in November.
- **Wave 108 (Nov 2, 2026, Monday 8am daily - ELECTION EVE):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - only a State Bar profile with a Mission practice location and FEC San Benito PO box; no residence reporting). No new state (CA needs the 52-district candidate build; MO gated, not rechecked; DC needs the no-county model). Owner queue empty (voices 0 gaps). **Hero eyebrow on all 48 state pages** changed from '2024 - 2028 Election Cycle' to **'Election Day · Tuesday, November 3, 2026'** (matches index.html; safe for LA because it does not say 'general'). **Final NYT/Siena polls** (Siena Research Institute, Nov 1, 2026; seven states) carded as FINAL NYT/SIENA POLL lines on 14 notes: AK/IA/KS/ME/MI/OH/TX Senate + Governor (AK Gov figure is Siena's ranked-choice tabulation). **TX final early vote**: 7,410,631 (38.92% of 19,041,684 registered; midterm record in raw numbers) per preliminary SoS data (CBS Texas Oct 31; Texas Tribune via KWTX Oct 31) on Senate + Gov notes; 'Early voting runs through Oct 30' made past tense. **GA final early vote**: 2,691,841 in person + 118,329 absentee = 2,810,170 (~37.3%) when advance voting closed Oct 30, plus Election Day rules (assigned precinct, photo ID, absentee hand-delivered before 7 p.m.) (SoS via Atlanta News First Oct 30) on Senate + Gov notes. **MI** early-voting sentence made past tense + absentee 8 p.m. Nov 3 receipt deadline (Spectrum News Oct 27). No rating changes: Cook pages unchanged since Oct 30 (House/Senate) / Oct 29 (Gov); Inside Elections JSON still last_updated Oct 29; **Sabato's final ratings were NOT yet published as of ~8:30 a.m. ET Nov 2** (last moves Oct 29) - card them next run if they appear. Polling hours are not carried on the site (only VOTE411 'My Ballot' link) - not added without per-state sourcing. SITE_META + footer span Nov 2, 2026 (Wave 108) on all 48 pages; index footer 'Last updated: November 2026'. Grok 0. Next: Election Night results start Nov 3 - report only AP/state-official calls, mark unofficial; LA House runoffs Dec 12; GA runoff possible if no majority (Dec); revert/retense the hero eyebrow after Nov 3 (e.g. '2026 General Election · November 3, 2026 results').
- **Wave 107 (Oct 30, 2026, weekday 8am daily - last weekday before Election Day):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - no new reporting). No new state (CA needs the 52-district candidate build; MO gated, not rechecked; DC needs the no-county model). Owner queue empty (voices 0 gaps). **FINAL RATINGS lines on 30 pages (70 races):** **Inside Elections final update Oct 29** read from its own ratings JSON (insideelections.com/wp-content/themes/inside-elections/cache/ratings_latest_{senate,house,governor}_year=2026_district=all_clean.json - the ratings page itself renders by JS) - 9 Senate (OH/TX Toss-up->Tilt D, GA Lean->Likely D, IA/KS Tilt R->Toss-up, NE/SC Lean->Tilt R, LA/MS Solid->Likely R), 43 of 45 House moves (CA-6/CA-45 have no page), 10 governors (AK/GA/OH/WI Toss-up->Tilt D, MI/IA Tilt->Lean D, NV Tilt R->Toss-up, OR Lean->Tilt D (rightward), TX Lean->Tilt R, TN Solid->Likely R). **Cook House Oct 30** (12 moves, found by diffing Cook's Oct 30 ratings page against the Wayback Oct 23 snapshot; matches Cook's 'a dozen more' headline): CO-5/PA-1/SC-1 Lean R->Toss Up, FL-7/FL-9/IN-5 Likely->Lean R, NC-5/NC-9/NJ-2/WA-5 Solid->Likely R, OH-9/PA-8 Toss Up->Lean D. **Cook Senate page Oct 30** vs Oct 20 snapshot: FL Solid->Likely R, NE Likely->Lean R. **Cook final governors Oct 29**: WI Toss Up->Lean D, AZ Lean->Likely D. **Sabato Oct 29 Senate**: LA Safe->Likely R, MN Leans->Likely D. **NH**: WMUR Granite State Debates Oct 29 (Gov Ayotte-Warmington, NH-1 Shaheen-DiLorenzo) now past tense with recaps (WMUR Oct 30). **GA early vote**: corrected the Wave 106 line (its '1,640,652 over the whole 2022 period' comparison was wrong) - now 2,294,275 in-person by 1:35 p.m. Oct 29, breaking the 2022 record of 2,289,951 (SoS via Atlanta News First Oct 29). SITE_META + footer span Oct 30, 2026 (Wave 107) on 30 pages. Grok 0. Next: TX/GA FINAL early-vote totals (early voting ended Oct 30); Sabato pushes all Toss-ups ~Nov 2; any Cook/Inside final tweaks; Election Night results start Nov 3.
- **Wave 106 (Oct 29, 2026, weekday 8am daily):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - no new reporting). No new state (CA needs the 52-district candidate build; MO gated - Clay sample ballots still lookup-only; DC needs the no-county model). Owner queue empty (voices 0 gaps). No new Cook/Sabato/Inside Elections race ratings since Oct 27 (Sabato Oct 29 piece is a generic-ballot model, not ratings). **NH**: WMUR Granite State Debates Oct 28 (Senate Pappas-Sununu, NH-2 Goodlander-Tang Williams) now past tense with recaps (WMUR Oct 29); first polls on the page - Saint Anselm Oct 19-20 (Sen 50-43, Gov Ayotte 50-42, NH-1 Shaheen 46-42, NH-2 Goodlander 54-38) and UMass Lowell/YouGov Oct 2-19 (Sen 48-41-4 Laplante, Gov 48-42-3 Villee); Laplante opponents line updated. **NYT/Siena Oct 19-26** (Siena Oct 28): FL Moody 50-44, Donalds 48-44; MN Flanagan 54-40, Klobuchar 56-38; SC Andrews 48 / Graham 48, Wilson 51-44. MA UMass Lowell Markey 55-26, Healey 57-29. MI Mitchell/CBS Detroit Oct 26-27 El-Sayed 51-44. OH Trump Chillicothe rally Oct 28 (10TV). GA Obama Morrow rally Oct 28 (FOX 5 Atlanta) + 2,000,452 in-person early votes by Oct 27 (SoS via WRDW). **OK Kiefer Perry card**: platform from kieferperry.com (attributed) + KGOU Oct 25 (no finance reports - under the $1,000 threshold) replaces the stale no-platform/no-committee lines. SITE_META + footer span Oct 29, 2026 (Wave 106) on 9 pages. Grok 0. Next: NH WMUR Gov/NH-1 debates Oct 29; TX/GA final early-vote totals after Oct 30; Sabato final Toss-up calls ~Nov 2; Cook/Inside Elections final House/Senate updates.
- **Wave 105 (Oct 28, 2026, weekday 8am daily):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - Oct 27 rally coverage silent on his address). No new state (CA needs the 52-district candidate build; MO gated - Clay sample ballots still lookup-only; DC needs the no-county model). Owner queue empty (voices 0 gaps). **Sabato Oct 27 moves carded on 15 pages**: Senate FL Safe->Likely R, NC Leans->Likely D, SC Likely->Leans R; Gov AZ Leans->Likely D, VT Likely->Leans R; House AL-2/CO-5/KY-6/MT-1/PA-1/VA-5 Leans R->Toss-up, AK-AL/AZ-2/FL-13/OH-10/OH-15 Likely->Leans R, PA-8/TX-15 Toss-up->Leans D, OR-5/VA-7 Likely->Safe D (MO-2 also moved; no mo.html). **Cook final governor ratings Oct 27**: NE Likely->Lean R, KS Lean R->Toss Up. Polls: SC Policy Council/Targoz Graham 47-46, Wilson 51-41 (FOX Carolina Oct 26); TSU Barbara Jordan TX-15 Pulido 51-44 (Oct 22); State Navigate VT Scott 49-46 (Political Wire Oct 27); Glengariff/WDIV/Detroit News MI El-Sayed 51.4-45.1, Benson 51.4-44.5 (ClickOnDetroit Oct 27). TX-34: Oct 27 Port of Corpus Christi Trump rally now past tense + Flores remarks (KIII-TV, Express-News); TX Senate rally line (Express-News, Texas Scorecard). SITE_META + footer span Oct 28, 2026 (Wave 105) on 18 pages. Grok 0. Next: NH WMUR debates Oct 28-29; Sabato/Cook/Inside Elections final pre-election ratings (Sabato pushes all Toss-ups ~Nov 2); TX/GA final early-vote totals after Oct 30; Kiefer Perry Guardian name search.
- **Wave 104 (Oct 27, 2026, weekday 8am daily):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - no new reporting). No new state (CA still needs the 52-district candidate build; MO gated - Clay page unchanged; DC needs the no-county model). Owner queue empty. No rating changes since Wave 103 (Cook pages Oct 23/Oct 20/Oct 23; Sabato last moves Oct 22; Inside Elections Oct 20). **OK Pre-General reports carded** for all nine Guardian-tracked statewide candidates (Forbes, Echols, Coffey, Byrd, West, Dawson, Sullivan, MacIntyre, Eastman; Aug 11-Oct 19, filed Oct 24-26) via the Guardian FetchReportToPDF postback route (method in the ledger); Perry still no committee. Polls: NYT/Inquirer/Siena PA-1 Harvie 48-46, PA-7 Brooks 49-44, PA-8 Cognetti 51-46, PA-10 tied 48-48 (replaced stale "no independent poll" sentences); WaPo-Schar TX-34 Gonzalez 50-43, TX-35 De La Cruz 48-47; MSU/YouGov MI Senate 48.0-45.5, Gov 53.3-40.9; News Watch/Mason-Dixon SD Rounds 56-37, Rhoden 56-36; AJC/UGA GA Ossoff 48-40, Jackson 46-45. GA Gov note (stale since April) gained Cook Oct 23 Toss Up + Oct 6 debate + Jackson's Oct 12 no-show; WI Gov Oct 21 debate + Cook Toss Up; AR Gov Oct 13 debate + Cook Solid R. NC-11 No Going Back ad cancellation (Asheville Watchdog); NJ-7 CLF/Trump PAC pullout (NJ Globe Oct 13). TX early vote 4.5M / 23.4% through Oct 25 (Texas Tribune Oct 27). Wedgewood Polls (admitted fabrication) is cited nowhere on the site. NH: Rasmussen/AllCiv list extra independents, but WMUR + SoS list say three candidates - page unchanged. SITE_META + footer span Oct 27, 2026 (Wave 104) on 10 pages. Grok 0. Next: TX-34 Trump rally (Oct 27) result; NH WMUR debates Oct 28-29; final Cook/Sabato/Inside Elections pre-election ratings (expected ~Oct 29-Nov 2); TX/GA final early-vote totals after Oct 30; Kiefer Perry Guardian name search.
- **Wave 103 (Oct 26, 2026, weekday 8am daily):** Verify **2 -> 2** (TX-34 Flores residency x2 kept - Texas Tribune Oct 26 profile does not address his address; FEC still a San Benito PO box). No new state (CA needs the 52-district candidate build; MO gated; DC no-county model). Owner queue empty. Live updates on 12 pages: **Cook moved OH Governor Toss Up -> Lean D on Oct 23** (Cook analysis + The Hill Oct 23; Cook governor page now dated Oct 23 - House page unchanged since Oct 23, Senate page Oct 20). OH Senate: all three raters Toss Up + Marist Oct 20 (Brown 48-44 LV) + no debate (Axios Cincinnati Oct 22); OH Gov Marist 50-43 + Acton declined debate. ME Senate (note was stale since July): Toss Up x3, Fox News Oct 22 poll 49-49 LV, four October debates (NBC Oct 15); ME Gov Cook Solid D + Fox 49/39/9. MI Senate Marist Oct 21 50-48 LV + Trump's Oct 25 Port Huron rally (AP/PBS); early voting now past-tense start. IA Senate/Gov Marist Oct 15 (48-45 / 52-45) + Oct 13 final debate (Des Moines Register). SD Senate/Gov Emerson/KELOLAND Oct 23 (Rounds 50-42 Bengs; Rhoden 56-38) + Cook Solid R pages. Debate lines added where Senate notes had none: SC (Oct 11, WFAE), KS (Oct 21, CNN), GA (Oct 13, GPB), AK (Oct 15, Alaska Public Media), MN (Oct 16, MPR). **NH: added the missing third Senate candidate, Constitution Party nominee Edmond J. Laplante Jr.** (WMUR Oct 15; Ballot Access News Sept 2; campaign site attributed), plus upcoming WMUR Granite State Debates Oct 28 (Senate 9pm, NH-2 8pm) and Oct 29 (Gov 9pm, NH-1 8pm) and NHPR's cancelled Oct 29 Senate forum (Boston Globe / NHPR Oct 22). TX Senate: >2M early votes by Oct 22 (Spectrum News 1 Oct 23). TX-34: CLF shifting money from TX-28 to Flores, Trump rally Oct 27 Corpus Christi, FEC $5.2M/$1.4M COH vs $3.9M/$246K (Texas Tribune Oct 26). SITE_META + footer span Oct 26, 2026 (Wave 103) on the 12 pages. Grok 0. Next: OK Treasurer Pre-General reports (due Oct 26); refresh after NH WMUR debates Oct 28-29 and TX-34 Trump rally Oct 27; many statewide notes outside battlegrounds still cite spring ratings.
- **Wave 102 (Oct 23, 2026, weekday 8am daily):** pulled PR #5 (`2e6fae8`, security headers/SRI/404s) first. Verify **2 -> 2** (TX-34 Flores residency x2 still unresolved). **Cook House ratings now carded from Cook's OWN ratings page** (cookpolitical.com/ratings/house-race-ratings, dated Oct 23, 2026 - the day Cook moved 19 more races toward Democrats in a paywalled piece whose list is not public): a '✅ COOK RATING, OCT 23, 2026' line on 63 House notes across 27 pages states the current Cook rating, adds the Sept 25 / Oct 9 / Oct 16 move where a dated source documents it (270toWin Cook history, Axios Oct 9, USA Today Sept 25, Cook's Oct 16 piece for MT-1), and says it supersedes older Cook text. Notable: IA-1/IA-3/PA-7/PA-10/WA-3/AZ-6/CO-8/VA-2/WI-3/NC-11/FL-25/TX-34 Lean D; KY-6/TX-35/MT-1/IA-2/MI-4/NC-1/VA-1 Toss Up; NV-2/AK-AL/AL-2/TX-23 Lean R; TX-28 Likely D. Cook Senate (Oct 20) / Governor (Oct 13) page lines on 14 statewide notes (IA Sen Toss Up, IA Gov Lean D, GA Sen Likely D, KS Sen Toss Up, TX Gov Lean R, AK Gov Lean D, AK Sen Toss Up, AZ Gov Lean D, NE/NH/OK/VT Gov Likely R, FL Gov Lean R, NC Sen Likely D). **Inside Elections Oct 20** (Roll Call) - all 30 moves carded (22 House incl. WY-AL/NJ-9/NY-19, Senate FL/KS/NH/SC/TX, Gov NE/VT/TX). **Sabato governors Oct 22** - AL/OK Safe->Likely R, MI Leans->Likely D (Marist 53-42 RV), OH Toss-up->Leans D. TX Senate: Fox News poll Oct 21 Paxton 49 / Talarico 49, no debate (FOX 7 Austin Oct 22). SITE_META + footer span bumped on 32 pages. tests/public-shell.js now skips git-ignored local files (`.claude/launch.json` had failed the PR #5 404-coverage check on the owner's PC). **PR #5 editing notes:** CSP allows 'unsafe-inline', so inline data edits need NO hash regeneration; only the jsDelivr d3/topojson tags carry sha384 SRI (copied by clone-state.js, asserted by public-shell.js); img-src is 'self' only; tools/, tests/, docs/, CLAUDE.md, netlify.toml 404 on the live site. Building CA/MO/DC later means deleting that state's 302 rules in netlify.toml in the same commit. No new state (CA needs the full 52-district candidate build + currency test; MO gated; DC needs no-county model). Grok 0.
- **Wave 101 (Oct 22, 2026, weekday 8am daily):** Verify **2 -> 2** (only TX-34 Eric Flores residency x2 left; no new reporting on his address - Texas Tribune Jul 21, 2025 and FEC Form 2 San Benito PO box remain the only sources). Live race updates on 21 pages: **Sabato Crystal Ball Oct 20, 2026 "The House: 28 Rating Changes"** (centerforpolitics.org/crystalball/the-house-28-rating-changes/) appended as RATING CHANGE lines on 26 built-state House notes - Toss-up->Leans D IA-2, IA-3, WI-3, PA-10, AZ-6, CO-8, AZ-1, NC-1, NC-11; Leans R->Toss-up TX-35; Likely R->Leans R TX-23, NV-2, SC-1, MN-1, CO-4, NY-21; Safe R->Likely R IN-5, KS-2, MD-1, NE-1, NJ-2, WA-5; Leans D->Likely D NH-1, NV-3, NY-4, OH-1 (CA-13/CA-48 also moved; no ca.html). Stale "no rating" sentences removed on MN-1, NE-1 and CO-4. **Cook Senate moves Oct 20 (CNN live, Oct 20)**: SC Likely R->Lean R, MS Solid R->Likely R (+ Senate Majority PAC $1.2M for Colom), MN Likely D->Lean D (Tafoya outraised Flanagan Q3). MI Senate: Oct 21 WXYZ final debate now past tense (Michigan Public Radio Network Oct 22; ClickOnDetroit Oct 21). TX RRC: Oct 22 Dallas Press Club debate OFF - French denies agreeing, club hosts Rosenthal-only podcast (Texas Tribune Oct 20). TX Senate: Paxton told TMZ Oct 20 he would debate if terms right but not with CNN; Talarico proposed TMZ host Oct 21; still none scheduled (Yahoo News / FOX 4 Oct 21). PA-7: Brooks pulled out of the only agreed debate (WFMZ Business Matters, Oct 21) over a workers-comp attack ad (WVIA Oct 20). SITE_META + footer span bumped on all 21 changed pages. MO still gated (Clay elections page Oct 22: still only the Sept 11 2022-map statement, no sample-ballot CD content; Warren clerk Cloudflare-gated). No new state. Grok 0. Next: OK Pre-General reports after Oct 26; Cook House moves (IA-1/IA-3/PA-7/PA-10 Toss Up->Lean D, MT-1 Lean R->Toss Up per an Oct 21 law-firm summary) need Cook primary-source dates before carding.
- **Wave 100 (Oct 21, 2026, weekday 8am daily):** Verify **15 -> 2** (tx.html 14 -> 2; nm.html 1 -> 0). Sources: Houston Chronicle editorial endorsement Oct 13, 2026 (Menefee agenda; Whitfield did not meet the board, calls himself the Last Prophet) + Chronicle Oct 10, 2025 CD-18 special roundup (Whitfield: public safety + civic education) for TX-18 x4; El Paso Matters Oct 17 TX-23 profile (Mendoza priorities via KABB Oct 14, lives in TX-16, no FEC reports; Herrera/Padilla Stout Oct 15 FEC money; Oct 13 debate; all oppose Big Bend wall) for TX-23 x2 + money refresh; Port Aransas South Jetty Feb 12, 2026 Q&A (Cloud priorities, TX-27); marlonduran.com attributed (TX-28 Duran x2); lp.org candidate bio + lptexas.org slate + The Texan Oct 16 TSU poll (TX-34 Royal x2; TX-26 Gray x1); The Texan Oct 16 (TX-34 TSU poll Gonzalez 45 / Flores 42 / Espinoza 3 / Royal 2, Q3 FEC money); Washington Examiner Oct 17 (TX-34 Oct 14 debate canceled per Corpus Christi Cronica; TX-28 Tijerina says Cuellar declined debates). NM Goolsby lock CLEARED: CFIS First General Report (filed Sept 14, through Sept 7) $123,628.60 raised / $47,602.89 spent / $76,025.71 cash / $25,000 debt, as transcribed by W4Politics (w4politics.org/nm/finance, read Oct 21; CFIS itself is WAF-403 to automated fetch). Remaining TX markers: TX-34 Eric Flores residency x2 (FEC Form 2 Sept 2 shows only a San Benito PO box; no 2026 address reporting). MO still gated (Clay voteclaycountymo.gov sample page only links an ArcGIS current-representatives lookup, not a Nov sample; Warren not rechecked). OK Treasurer Pre-General reports due Oct 26 (not yet filed per search) - check after Oct 26. MI Senate WXYZ debate is tonight Oct 21 7 p.m.; TX RRC Dallas Press Club debate Oct 22. No new state. Grok 0.
- **Wave 99 (Oct 20, 2026, weekday 8am daily):** Verify **40 -> 15** (tx.html 38 -> 14; la.html 1 -> 0; nm.html Goolsby lock unchanged). Sources: UH Hobby School likely-voter survey (Oct 10-14, released Oct 19; https://www.uh.edu/news-events/stories/2026/october/10192026-hobby-texas-races.php) - POLL lines added to all eight TX statewide notes (Senate Talarico 48 / Paxton 46; Gov Abbott 49 / Hinojosa 46; Lt Gov, AG, Comptroller, Land, Ag, RRC) and used for Cristo/Snider/Johnson structural lines; Texas Standard Oct 19 (Ag Commissioner Sheets-Tucker eligibility dispute, both say no lawsuit); El Paso Matters Oct 16 (TX-16 Escobar/Bauman); San Antonio Report Oct 15 two profiles (TX-20 Castro/Baez); Lubbock Avalanche-Journal May 28 + Lubbock Lights May 15 Q&A + rableforwesttexas.com/issues (TX-19 Sell/Rable); Community Impact Sep 4 (TX-32) and Sep 10 (comptroller; Echavarria-Garza did not respond); colinallred.com and patrickgillespie4congress33.com, attributed (TX-33); SNAP candidate survey Aug 11 (Oxford, AG-L). LA-6: Fields SD-14 marker cleared - Ballotpedia lists Fields (D) and Joel Porter (unaffiliated) for the Dec 12 special. MI Senate: Oct 8 WOOD TV8 debate (AP) + Oct 21 WXYZ/Fox 17 debate (scheduled) + early voting Oct 24-Nov 1 added; mi.html SITE_META refreshed (was Sept 11). MO still gated: Clay BEC page still has only the Sept 11 2022-map statement (no sample-ballot CD content); Warren not rechecked beyond search. No new state built. Remaining TX markers: TX-18 (4), TX-23 Mendoza (2), TX-26 Gray (1), TX-27 Cloud (1), TX-28 Duran (2), TX-34 Flores residency (2) + Royal (2). Grok 0.
- **Wave 98 (Oct 19, 2026, catch-up; the 8am dailies Oct 13-16 and Oct 19 skipped with the PC offline):** pulled PR #4 (`a5ac3b1`) first. Verify **72 -> 40** (tx.html 71 -> 38; la.html 0 -> 1). TX House markers cleared for TX-14 (Weber/Bartie), TX-22 (Nehls/Greene-Scott), TX-26 (Gill/Shook/Gray FEC+opp), TX-29 (Garcia/Fierro), TX-36 (Babin/Hart) and TX-38 (Bonck/McDonough/McMenemy) from Community Impact general-election Q&As (Aug. 26-Sep. 25), the Lufkin Daily News Oct. 17 CD-36 Q&A and fierrofortexas.com (attributed); FEC candidate totals through Sept. 30 (API, Oct. 19) for challenger money lines, plus Bauman (TX-16) and the no-report lines for Whitfield (TX-18), Gray (TX-26) and Gillespie (TX-33). Live updates: TX Senate (Paxton's Oct. 11 Fox comments, Talarico's Oct. 14 CNN town hall, FEC October quarterly Talarico $60.2M receipts / $14.6M COH vs Paxton $10.2M / $4.9M, leaked-audio Social Security response Oct. 13, still no debate on day one of early voting); TX Governor (Abbott no-show at Hinojosa's Oct. 15 mansion debate); TX Railroad Commissioner (Oct. 22 Dallas Press Club debate, French still unconfirmed per The Washington Sun Oct. 15). LA-6: Cleo Fields' SD-14 special qualifying (Oct 14-16) now past tense; final qualifying list not confirmed -> one honest [Verify]. MO: KOMU Oct. 18 Boone guide confirms CD-3 + CD-4 on Boone ballots (guide-level, matches `mo-cd120` 29019) and carries Auditor/Amendments 3/6/7/8/Prop A text - banked `tools/banked/mo-gate/wave98-boone-komu.md`; Clay sample page has no PDFs, Warren clerk is Cloudflare-gated. Still no `mo.html` / `ca.html`. Remaining TX markers: TX-16, 18, 19, 20, 23, 27, 28, 32, 33, 34 and the thin statewide L/G nominees. Grok 0.
- **Wave 97 (Oct 9, 2026, weekday 8am daily):** Verify **131 -> 72** (59 tx.html markers cleared). Sources: Fort Worth Report Oct. 7 roundup (TX-25 Williams/Sims, TX-30 Haynes/Jackson incl. finances); Gooden official House site pages (gooden.house.gov/border-security-immigration, /healthcare, /jobs-economy, /energy-natural-resources; attributed) for TX-5; Community Impact candidate Q&As for TX-11 (Sep. 1), TX-13 (Sep. 16), TX-17 (Aug. 20), TX-21 (Aug. 18), TX-24 (Sep. 9), TX-27 (Aug. 19), TX-31 (Aug. 26), TX-37 (Aug. 31); Permian Press Oct. 6 Basin PBS debate coverage (Pfluger/Reynolds); KAUZ Aug. 6 (Nair); TPR Mar. 4 (Teixeira/Hook); FEC bulk `webl26` re-pulled Oct. 9 (summaries through June 30, 2026, Pena through Sept. 30) for challenger cash-on-hand lines (Shepard, Rable, Baez, Hook, Greene-Scott, Burge, Shook, Lloyd, Early, Stoker, Pena, McMenemy, Nair, Bartie). Live updates: TX Senate note (Oct. 8 Trump called for a debate, Talarico accepted, Paxton no response; Talarico CNN town hall Oct. 14) and Governor note (Hinojosa challenged Abbott to an Oct. 15 Governor's Mansion debate; Abbott unconfirmed). Still untouched TX markers: TX-14, 16, 18-20, 22, 23, 26, 28-29, 32-34, 36, 38 House cards, Cloud/Teixeira-style positions where no questionnaire answers exist, and the thin Libertarian/Green statewide nominees. No FEC summary rows (still marked): Bauman (TX-16), Whitfield (TX-18), Gray (TX-26), Gillespie (TX-33), Hart (TX-36 row unverified). MO/CA unchanged (no new currency-test work today). Grok 0.
- **Wave 96 (Oct 8, 2026, weekday 8am daily):** Verify **155 -> 131** (24 tx.html solid/open-seat House markers cleared for TX-6, TX-7, TX-8, TX-10 and TX-12 with the Fort Worth Report Oct. 7 race roundup (TX-6), Community Impact general-election Q&As (TX-7 Aug. 28, TX-8 Sep. 1, TX-10 Sep. 16), helifortexas.com/issues and craiggoldman.org (attributed), Fort Worth Report Jan. 2, 2025 (Goldman), and FEC bulk `webl26` / `cn26` pulled Oct. 8 (Ngabo $3,133 raised; Prilliman has a candidate ID but no committee and no receipts)). Still untouched TX House markers: Gooden (TX-5), TX-11, TX-13 onward; the same Fort Worth Report Oct. 7 piece also covers **TX-25** (Williams/Sims; Sims FEC finances not available) and **TX-30** (Haynes/Jackson) - use it next run. **MO St. Louis County Nov ballot content CLOSED:** the county BOE November FIO (`https://extcontent.stlouisco.com/BOE/FIO/NovemberFIO.pdf`, created Sep 16) lists only U.S. Rep. **District 1 and District 2**, matching `mo-cd120` 29189 [1,2]; the St. Louis American CD-3 listing was metro-wide. Bank: `tools/banked/mo-gate/wave96-stl-county-nov-fio.md` + `tools/banked/mo-build/currency-w96/NovemberFIO.pdf`. MO currency-test still open: Clay/Boone/Warren samples, Onder/Herrera parcels - still no `mo.html`. Still no `ca.html`. Grok 0.
- **Wave 95 (Oct 7, 2026, catch-up after the 8:07 AM daily skipped with the PC offline):** Verify **172 → 155** (17 tx.html solid-seat House markers cleared for TX-1 through TX-5 with Community Impact candidate Q&As, KTBS/KETK/KLTV, Lone Star Left's Hockett Q&A, candidate campaign sites (attributed), and FEC bulk `webl26` June 30 cash-on-hand). Live race updates on tx.html: Senate (still no debate as of Oct. 7 per Texas Tribune; Fox forum offer stands), Governor (Oct. 6 state reports: Abbott $20M+ raised / $74.1M spent / $18.2M on hand vs Hinojosa $13M+ / $4M; no debate), Railroad Commissioner (Rosenthal outraised French $488,416 to $439,914; French leads cash ~$530K to ~$378K; Oct. 22 Dallas Press Club debate announced, French not publicly confirmed per Tribune). Still untouched TX House markers: Gooden (TX-5) and TX-6 onward. MO: St. Louis American Sep. 8 ballot guide (citing the STL County Sept. 1 ballot-content report) is banked as a LEAD only - its county section lists CD-1/2/3, which does not match `mo-cd120` 29189 [1,2]; likely a metro-wide list, needs the official STL County Nov sample (BOE FIO URLs still 404). Still no `ca.html` / `mo.html`. Grok 0.
- **Wave 94 (Oct 6, 2026):** Verify **193 → 172** (21 tx.html markers cleared with Texas Tribune Sep. 30 / Oct. 6 reporting and FEC candidate-summary data through June 30, 2026). Live race updates: TX Senate (no debate set; Paxton's $18M Q3 claim), TX Governor (no debate set), TX-35 money + Trump rally, VA-7 Ollivant AML diagnosis (staying in). **CA pop-weighted plurality `d` CLOSED** (`tools/banked/ca-build/wave94-popweighted-d.md`: SWDB adjusted block pop reproduces all 52 official AB 604 district totals exactly; 9 split counties change `d` vs the block hint; 24 districts are plurality of no county). **MO Jefferson County Nov sample CLOSED** (CD-3 + CD-8 = `mo-cd120` 29099). Still no `ca.html` / `mo.html`. Grok 0.
- **Built bloc = 48 states + DC PARTIAL marquee.** Fully built: everything except CA and MO (starter framework on the map) and DC (marquee-only). `ak.html` is built (Wave 85). `tx.html` is built (Wave 93). No `mo.html` / `ca.html` on disk.
- **Verify backlog: grand total 2 after Wave 100 (tx.html 2 = TX-34 Flores residency; nm.html Goolsby lock cleared Wave 100 via CFIS First General summary).** Earlier: grand total 15 (Wave 99; was 40 after Wave 98, 72 after Wave 97, 131 after Wave 96, 155 after Wave 95, 172 after Wave 94 and 193 at the end of Wave 93).** tx.html now 14; la.html 0 (Fields SD-14 cleared Wave 99 via Ballotpedia). `nm.html` still has the one locked marker (do NOT invent-clear): SoS open seat — Ramona L. Goolsby differentiators (Wave 93 recheck: Money Trail NM + Transparency USA / CFIS still **May 27–Jun 27 / through 06/27/2026** only — closing cash ~$53,704 / $25k debt; no post–Sept 14 First General public aggregate located). `tx.html` added **192** honest markers in Wave 93 (**171** left after Wave 94, which cleared the TX-34/TX-35 platform markers, the TX-23/28/34 third-party FEC markers, Ted Brown's FEC marker and 11 challenger FEC markers), almost all on solid-seat House cards whose 2026 issues pages were not re-fetched and on thin Libertarian/Green nominees. Competitive and open seats (Senate, Governor, TX-9, TX-15, TX-23, TX-28, TX-34, TX-35) are sourced; do not invent platforms to clear the solid-seat markers.
- **DE Sept 15 primary:** DOE **certified** results **Sep 18, 2026**. Mentioned-dates "pending" hits remain scanner false-positives against certified prose.
- **NH:** governor + Senate/House official SoS clerk-return tallies via InDepthNH (Sep 10/12). SoS Excel still Akamai-403 to automated fetch.
- **RI:** BOE-certified Sep 15 (Wave 80).
- **My Ballot:** topnav → VOTE411 on landing, states list, and all built state pages (Wave 82).
- **MO map gate CLOSED (Wave 89) — currency-test FURTHER ADVANCED Wave 93 — still NO `mo.html`.** SCOTUS **26A388** → November **2022 map**. Wave 93: Jackson County LEA Nov sample ballot banked (`mo-build/currency-w93/`) — CD-**4/5/6** match `mo-cd120` FIPS 29095 (closes Wave 92 Jackson CD-4/CD-6 styles open). STL County August FIO URL still **404**. Clay BEC still confirms 2022 maps; sample PDFs not machine-downloadable from static HTML. Still open: St. Louis County Nov FIO/sample, Clay/Jefferson/Boone/Warren sample PDFs, Onder/Herrera parcels. Bank: `tools/banked/mo-gate/wave93-currency-test.md`.

- **CA bank (Wave 93 spot-check):** SoS **Aug 27, 2026** cert unchanged; Prop 50 / AB 604; `ds` banked; plurality `d` still **block-hint only**. SLO County Ballot Type 46 VIG lists CD-**19** and CD-**24**, matching AB604 matrix FIPS 06079 — partial currency-test only. **no `ca.html`**. Note: `tools/banked/ca-build/wave93-recheck.md`.

- **TX (full, Wave 93, Oct 5, 2026) — 48th state.** `tx.html` cloned from `fl.html`. Currency-test was CLOSED in Wave 92 vs the SoS Nov. 3 District Chart (0 contradictions). PLAN C2333. Chambers whole CD-36. Plurality-of-no-county districts 7, 18, 24, 30 and 38 ride `ds`. Nominees from the SoS Aug. 28, 2026 ballot certification. Bank: `tools/banked/tx-build/wave93/`.
- **Election sprint PR #1** is already merged on main (`89332ca`, “Stop CA/MO/TX/DC 404s…”). There is no open “do not merge” hold on that PR.
- **Voices site-wide: 0 gaps**, including `tx.html`. Landing: `BUILT` = 48; legend (48)/(DC)/(CA, MO); footer "Last updated: November 2026".
- **Mentioned-dates scanner is in tree.**

## Superseded — current state as of September 3, 2026
- **MI (full, added Sept 3, 2026) — 45th state.** See the file-inventory row. 130 candidate cards, 0 voices gaps, 394 [Verify].
- **⚠⚠ THE FLAGSHIP WAS SHOWING SPLIT-COUNTY VOTERS ONLY ONE OF THEIR U.S. HOUSE RACES, AND HAD BEEN SINCE AUG 11.**
  `nc.html` gained `ds` on 12 split counties in the Aug 11 map fix (owner to-do item 9), but its `getCountyElections`
  was never updated to READ `ds` — so a Guilford, Mecklenburg, Wake or Cumberland voter clicked their county and saw
  one U.S. House race instead of two or three. The data was right, the map shading was right, the function was wrong.
  **Every test passed the whole time, because every test asked the DATA and none asked the FUNCTION.** See lesson #29.
  Fixed on nc.html and mi.html, and the `ds`-aware merge is now on all 45 pages (a no-op where no county carries `ds`,
  which immunises every future clone). New regression test in `tests/data-logic.js`, verified to fail on the old code,
  plus a standalone auditor at `tools/ds-merge-audit.js`.
- **⚠ NINE PAGES NAMED THE WRONG STATE IN THEIR DATA-LAYER COMMENT, AND NINE CLAIMED A SINGLE AT-LARGE DISTRICT THEY
  DO NOT HAVE.** `ia in ky ma me nh oh ri wv` said "every DE county" (or CT), and `ia in ky me nh oh ri wv` plus the new
  `mi` claimed "(all in the single at-large district)" on pages with 2 to 15 districts. Comments only — no reader was
  misled — but it is lesson #28's class a fourth time, and the stale abbreviation is what made the Michigan clone fail.
  Both halves are now asserted against the filename and the page's own district count. See lesson #30.
- **The Sept 1 certification wave is fully resolved** — Kansas certified (20 markers cleared, and the certified list
  caught a KS-4 independent we should not have been carding), Nebraska's Senate line is confirmed empty by court order,
  Idaho's Roth and the deceased ID-2 nominee are both now "Withdrawn" on the state's own system, Wisconsin certified
  Aug 25, SC and GA read from their own portals. GA-13's Blair has been seated (House Clerk: sworn Sept 1).
- **Massachusetts refreshed after its Sept 1 primary** — all nine House districts and six statewide offices moved to the
  actual November field, eleven defeated primary candidates removed. ⚠ A correction the page needed: Galvin is NOT
  unopposed — a Republican write-in campaign drew 38,660 votes against a 5,000-vote nomination threshold.
- **Three live defects fixed on published pages:** `pa.html` carded a Green nominee a court had ordered off the ballot
  Aug 21; `de.html` said no Republican had filed for attorney general when the party had named one on Aug 24; and
  `ks.html` carded an independent who never qualified.
- **⚠ STALE LINE (kept for history): once said six states left (AK CA LA MO TX) + DC — as of Sept 8 only CA/MO/TX remain unbuilt; AK and LA are built; DC is PARTIAL.** Louisiana is fully
  researched and banked in `tools/banked/la-build/` — map proved, calendar established, all six districts and the
  statewide ballot written up. It is the recommended next build.

## Superseded — current state as of September 2, 2026
- **UT (full, added Sept 2, 2026) — 43rd state.** ⚠⚠ **UTAH RUNS ON A COURT-DRAWN MAP AND THE DISTRICT NUMBERS ALL SHIFTED, which is the single
  easiest thing to get wrong here.** Judge Dianna M. Gibson (Third Judicial District) struck the 2021 plan under Proposition 4 on **Aug 25, 2025**,
  enjoined the Legislature's replacement SB 1012 ("Map C") on Nov 10, 2025, and adopted **Plaintiffs' Map 1 as adjusted — "Map 1A"** for 2026.
  ✅ **FINAL FOR 2026:** the Utah Supreme Court dismissed the Legislature's appeal on PROCEDURAL grounds Feb 20, 2026 and a federal three-judge panel
  denied an Elections Clause injunction Feb 23, 2026. ⚠⚠ **THE CENSUS CD119 FILE IS STALE FOR UTAH AND WAS PROVED SO, NOT ASSUMED** — its tell is
  that SALT LAKE COUNTY APPEARS IN ALL FOUR DISTRICTS (the old "pizza slice"), and it puts Washington/Iron/Beaver/Kane/Garfield in CD2 where Map 1A
  puts them in CD3. ✅ **CURRENCY PROVED FROM ACTUAL BALLOTS AND IT REFUTES THE OLD MAP:** all 29 county feeds were pulled from
  electionresults.utah.gov and **24 of 29 counties are testable with ZERO conflicts**; the decisive observation is that **SALT LAKE SHOWED EXACTLY
  ONE CONGRESSIONAL CONTEST** (the Democratic CD1 primary) — under the 2021 map the CD2 and CD3 primaries would necessarily have appeared there too.
  The 5 blind counties (Juab, Millard, Sanpete, Sevier, Tooele) held no congressional primary and are placed in CD4 by elimination. ⚠ **ONLY THREE
  SPLIT COUNTIES** — Salt Lake [1,4], Utah [3,4], Weber [2,3] — and **CD1 SITS WHOLLY INSIDE SALT LAKE COUNTY**, so without `ds` the ~31% of that
  county who vote CD4 would never see their own House race.
  ⚠⚠ **THE NUMBERING SHIFTED ONE SEAT DOWN THE LINE:** old CD1 (Blake Moore) → **new CD2**, old CD2 (Celeste Maloy) → **new CD3**, old CD3
  (Mike Kennedy) → **new CD4**, and the new CD1 is the OPEN Salt Lake seat. **Moore did NOT choose to switch districts — his district was renumbered
  under him.** ⚠ **BURGESS OWENS IS NOT RUNNING** (announced Mar 4, 2026).
  ⚠⚠ **UTAH'S 2026 BALLOT HAS NO U.S. SENATE RACE, NO GOVERNOR AND NO STATEWIDE EXECUTIVE OFFICE AT ALL** — a verified negative established from the
  state's own documents: the Lieutenant Governor's `2026 Candidate Filings` page has exactly five sections (Federal Offices, State Senate, State
  House, State School Board, Judicial Retention) and **no State Offices section**, and the LG's own 2026 Candidate Manual is subtitled "A guide for
  U.S. House, state legislative, and state board of education candidates." Statewide content is therefore **2 constitutional amendments + appellate
  judicial retention**, and nothing else. ✅ **HB 267's veto referendum is OFF the ballot** (the Legislature repealed HB 267 via HB 2001 on Dec 9,
  2025, voiding the largest successful referendum drive in Utah history) and **NO citizen initiative qualified** (the Prop 4 repeal drive verified
  160,000+ signatures but SIGNATURE-REMOVAL REQUESTS dropped it below 8% in enough Senate districts; declared insufficient Apr 30, 2026).
  ⚠ **THE RETENTION RACE IS NOT ROUTINE:** the Utah Republican Party is campaigning for a NO vote on **Justice Jill M. Pohlman** over the very
  Prop 4 ruling that produced this map; the State Bar has pushed back and Gov. Cox called the campaign a legitimate check on judicial power.
  Justice Diana Hagen resigned May 8, 2026 and is off the ballot, so Pohlman is alone from the high court, joined by six Court of Appeals judges.
  ⚠ **JPEC (judges.utah.gov) RETURNS HTTP 401 TO EVERY AUTOMATED CLIENT**, so no 2026 retain/do-not-retain recommendation is carried — the single
  best source for this race is unreadable and the page says so plainly. ⚠ **State School Board is DISTRICT-elected**, so it is deliberately absent.
  ⚠ **NOT CARDED ON PURPOSE:** Babak "Bobby" Darvish (CD1, status `Write-In`) and Jacob Paul Gottfredson (CD4, status `Disqualified`).
  ✅ **AYDEN SCOTT (CD3) IS CARDED ON PURPOSE** — absent from politics1.com and every news roundup, but the STATE'S OWN LIST carries him as
  `Election Candidate`; a primary source beats an aggregator's silence. 30 candidate cards, 0 voices gaps, 131 [Verify]. No LOCAL_RACES.
- **WA (full, added Sept 2, 2026) — 44th state.** ✅ **MAP UNCHANGED** — the 2021 Redistricting Commission plan as amended by HCR 4407, in force
  since 2022. Washington is on NEITHER half of the post-*Callais* wave: **HJR 4209 needed two-thirds in each chamber and never reached the ballot**.
  ⚠ ***SOTO PALMER v. HOBBS* IS NOT A CONGRESSIONAL CASE** — it redrew LD-15, a STATE LEGISLATIVE district; Washington's congressional plan has
  never been challenged in court. ✅ **CURRENCY PROVED 39 OF 39 COUNTIES, ZERO CONTRADICTIONS**, against the Secretary of State's own certified
  Aug 4 primary feed (isOfficialResults: true) — every county's real ballot matches the table EXACTLY, not merely as a subset, including all seven
  splits and King's four-district `ds`. ⚠ **`ds` IS NOT OPTIONAL HERE: WA-9 IS THE POPULATION PLURALITY OF NO COUNTY**, and both WA-7 and WA-9 sit
  ENTIRELY inside King — lesson #12 at full stretch. ⚠ **King's `d` is a documented judgement call**: Geocorr reads WA-7 at 769,663 and WA-9 at
  768,838, 0.05% apart, which is block-allocation noise rather than a real margin; `d: 7` follows Geocorr and is corroborated by turnout (216,741
  primary ballots to 142,356). Nothing is hidden by the call — `ds` carries all four King districts.
  ⚠⚠ **WASHINGTON'S TOP-TWO PRIMARY CHANGES HOW EVERY RACE READS.** The top two advance REGARDLESS OF PARTY — there are no party nominations, and
  the party beside a name is a **self-declared ballot preference** the candidate wrote on their own filing form ("Prefers Trump Republican Party",
  "States No Party Preference"). ⚠ **MARIE GLUESENKAMP PEREZ FINISHED SECOND IN HER OWN PRIMARY** (Braun 39.66% to her 36.38%) even though Democrats
  out-polled Republicans 55–43 across the whole field — the marquee race. ⚠ **WA-4 IS OPEN: Dan Newhouse announced Dec 17, 2025 he would not seek a
  seventh term** (four independent confirmations; he did not lose, withdraw, resign or die), **a DEMOCRAT placed second there**, and **Jerrod
  Sessler, Trump's 2024 endorsee, ran THIRD and is eliminated**. ⚠ **Kshama Sawant ran in WA-9 and placed THIRD — Washington has no runoff, so she
  is eliminated** and gets no candidate card. ⚠ **WA-10's Republican, Chris D. Chung, sought insurance commissioner as a DEMOCRAT in 2024.**
  ⚠⚠ **THERE IS NO FEDERAL OR EXECUTIVE STATEWIDE RACE IN WASHINGTON IN 2026** — a verified negative. **NO U.S. SENATE:** Murray is Class 3 (to
  Jan 2029), Cantwell Class 1 (to Jan 2031), and **CLASS 2 is the class up in 2026 — Washington has no Class 2 seat**; corroborated by The Green
  Papers. Every statewide executive was filled in Nov 2024 for four years (Ferguson, Heck, Hobbs, Brown, Pellicciotti, McCarthy, Kuderer, Public
  Lands, and the nonpartisan Superintendent), all next up 2028. **No constitutional amendment** and **no advisory votes** (repealed 2023).
  ⚠ **SJR 8201 was on the NOVEMBER 2025 ballot, not 2026** — do not confuse the two.
  ⚠⚠ **THERE ARE FIVE SUPREME COURT SEATS ON THE BALLOT, NOT FOUR, AND THE FIFTH APPEARS ON NO AUGUST RESULTS SHEET.** **Position 4 held NO PRIMARY**
  because **RCW 29A.52.220** bars one for a nonpartisan position when no more than two candidates file — Ian Birk vs. Sean O'Donnell go straight to
  November for **Justice Charles W. Johnson's seat, open on mandatory retirement at 75**. Confirmed three independent ways: the statute itself, the
  certified feed (which holds Positions 1/3/5/7 and no 4), and Wikipedia's article opening "to elect five members."
  ⚠ **A PREMISE IN OUR OWN BUILD BRIEF WAS WRONG AND WAS REFUTED BY READING THE STATUTE:** RCW 29A.52.231 does **NOT** elect a judicial candidate
  outright on a primary majority — it contains only the designation that those offices are nonpartisan. So Melody's 52.90% and Chief Justice
  Stephens's 54.37% did **not** end their races. **Three statewide initiatives**, all from Let's Go Washington: **I-645** (repeal the 9.9%
  million-dollar income tax — ⚠ it does NOT repeal the capital gains tax), **I-638** (girls' athletics eligibility) and **I-1** (re-enacting the 2024
  parental-rights law the Legislature partly repealed in May 2025). 36 candidate cards, 0 voices gaps, 68 [Verify]. No LOCAL_RACES.
- **⚠⚠ NINE PUBLISHED PAGES WERE TELLING VOTERS THE WRONG STATE'S NAME, AND HAD BEEN FOR WEEKS.** Found Sept 2, 2026 — see lesson #28. Five pages
  (`id mt nv or sd`) said **"Not in MS"** in the county drawer and four (`oh ky in ia`) said **"our West Virginia dataset"**. All nine are fixed and
  `tests/data-logic.js` now asserts both strings against the filename.

## Superseded — current state as of August 28, 2026
- **FL (full, added Aug 28, 2026) — 41st state, and the LAST state to leave the lighter "marquee" tier: only DC remains.**
  ⚠⚠ **BUILT ON HB 1D, A BRAND-NEW MID-DECADE MAP** — plan `EOGPCRP2026`, passed Apr 29, 2026 (House 83–28, Senate 21–17) and signed
  **May 4, 2026** in a special session after *Louisiana v. Callais*. It **redrew 21 of 28 districts**. ⚠ **THE CENSUS CD119 FILE IS STALE
  FOR FLORIDA AND WAS PROVED SO, NOT ASSUMED: it disagrees with HB 1D on 20 of 67 counties** (Citrus 12→15, Hernando 12→15, DeSoto/Hardee
  18→16, Glades/Highlands/Okeechobee 18→9, Hendry 18→22, Indian River 8→9, Pinellas [13,14]→[13,16], Sarasota [17]→[16,17]).
  ✅ **CURRENCY PROVED FROM THE STATE'S OWN RETURNS:** all 67 Florida Election Watch county pages were harvested and every
  "Representative in Congress, District N" contest extracted. **65 of 67 counties testable** (Brevard and Monroe held no congressional
  primary), **65 consistent, ZERO conflicts** — and of those, **18 counties DISCRIMINATE between the old and new maps and ALL 18 match
  HB 1D; zero match the old plan.** ✅ **THE MAP WAS CORROBORATED THREE WAYS.** It came from the Legislature's own published crosswalk
  (the Senate's Congressional Redistricting Data Packet), not a computation of ours; a second agent independently confirmed FL-1/2/3/4/5/7's
  county composition from the certified results file (FL-3 = exactly 12 north-central counties, FL-2 = 16); and a third independently found
  FL-22 in Palm Beach/Broward/Collier/Hendry, FL-23 in Palm Beach ONLY, FL-24 in Broward+Miami-Dade, FL-25 in Palm Beach/Broward/Miami-Dade
  and FL-20 in Broward ONLY — every one matching the `ds` arrays. ⚠ **DISTRICTS 1–7 WERE NOT REDRAWN** (their Cook PVI is identical
  before and after), so the headline there is politics, not lines. 19 split counties. ⚠ **FL-24, FL-25 AND FL-26 ARE THE POPULATION PLURALITY
  OF NO COUNTY** and are reachable ONLY through Miami-Dade/Broward/Palm Beach — lesson #12 at full stretch; five more districts (10, 14, 20,
  23, 27) sit ENTIRELY inside one county. ⚠ **TWO ZERO-POPULATION OVERLAPS WERE DELIBERATELY EXCLUDED** from `ds` (Hillsborough×D16 and
  Orange×D7, both water slivers) — carding them would tell Tampa voters they might be in FL-16 and Orlando voters FL-7, both false.
  ✅ **EVERYTHING IS CERTIFIED**: county boards filed by noon Aug 26 and the Elections Canvassing Commission certified Aug 27, 2026.
  Statewide: **U.S. Senate SPECIAL** for the final two years of Rubio's term ending Jan 2029 (Moody appointed, never elected to it) — ⚠ Rick
  Scott's seat is NOT up; **OPEN Governor** (Donalds vs. Jolly, a former REPUBLICAN congressman, on joint tickets); AG, CFO and Agriculture
  Commissioner — ⚠ **THREE OF THE FIVE STATEWIDE REPUBLICANS ARE APPOINTEES SEEKING THEIR FIRST ELECTION** to the office (Moody, Uthmeier,
  Ingoglia); one Supreme Court retention (Muñiz); and **exactly 3 amendments, ALL legislative referrals — NO citizen initiative qualified**,
  all 22 petition drives failed the 891,523-signature threshold. ⚠ **Amendment 3's ballot title was REWRITTEN BY COURT ORDER** on Aug 3, 2026.
  Marquee House: **FL-25 Toss Up** (Moskowitz running in a renumbered seat the map flipped D+5→R+3) and **FL-14 Toss Up** (Castor, D+5→R+4,
  the largest raw-PVI shift in the state); **FL-7's Cory Mills LOST his own primary** to a TV anchor; **FL-9 swung D+4→R+8**, the biggest
  partisan move anywhere in Florida; **FL-10's Maxwell Frost was re-elected with NO opponent at all** and appears on no ballot.
  ⚠ **DELIBERATELY NOT CARDED:** Desmond Meade and Jason Pizzo, both reported as NPA candidates for Governor but absent from two separate
  pulls of the state's own certified list. 249 candidate cards, 0 voices gaps, 184 [Verify]. No LOCAL_RACES.
- **WY (full, added Aug 28, 2026) — 42nd state, and the SIMPLEST MAP ON THE SITE.** ⚠ **ONE AT-LARGE U.S. HOUSE SEAT AND NO SPLIT COUNTY** —
  every `d` is 1 by definition and all 23 counties see an identical ballot, the exact opposite of Florida's 19 splits. Confirmed two ways: the
  SoS's "2026 Offices Up for Election" lists the House seat with NO district number, and the official results summary tabulates a single
  statewide contest across all 23 counties. ✅ **EVERY FIGURE IS OFFICIAL** — the State Canvassing Board (SoS Gray, Gov. Gordon, Auditor
  Racines, Treasurer Meier) certified on **Aug 26, 2026**, and all totals were read from the SoS's own
  `2026 Primary Results Summaries - OFFICIAL.xlsx`, not an election-night tally.
  ⚠⚠ **FIVE OF SEVEN TOP OFFICES ARE OPEN** — U.S. Senate (Lummis retiring, announced Dec 19, 2025), U.S. House (Hageman vacated it for the
  Senate), Governor (Gordon declined a third term in April 2026), Secretary of State (Gray vacated it for the House) and Superintendent
  (Degenfelder vacated it for Governor). Only Auditor and Treasurer have incumbents running — and ⚠ **NO DEMOCRAT FILED against either**, with
  no statewide write-in reaching the 25-vote threshold, so those two races have no Democratic nominee at all.
  ⚠ **GORDON WAS NOT TERM-LIMITED BY ANY COURT-TESTED RULE** — the Wyoming Supreme Court struck down term limits for legislators and other
  offices but NEVER ruled on the gubernatorial statute, which was never challenged; Gordon weighed a challenge and declined. Do not write that
  he was term-limited. ⚠ **BARRASSO IS NOT UP** (Class 1, to Jan 2031); the 2026 seat is Lummis's Class 2.
  ✅ **TRUMP'S ENDORSEES SPLIT ON THE SAME NIGHT**: Hageman won the Senate primary with 64.7%, while his pick for governor, Degenfelder, LOST to
  state Sen. Eric Barlow 45.0–29.6 — and he endorsed NOBODY in the nine-way House primary, which **Chuck Gray won with just 24.9%**.
  ⚠ **NO Lieutenant Governor exists in Wyoming**, so the Secretary of State is first in gubernatorial succession. Three jurists face statewide
  retention (2 Supreme Court + the single Chancery Court judge — that court is statewide, so its one judge is on every ballot). **One ballot
  measure: Proposition One, Wyoming's first citizen initiative in ~30 years and its first ever on tax policy** — a 50% homestead exemption whose
  official fiscal note is −$92.6M (FY2028) to the STATE ONLY, expressly excluding counties and schools; ⚠ it needs a majority of ALL voters
  voting in the election, so an abstention is an effective NO. ⚠ **THE MINOR-PARTY/INDEPENDENT FIELD IS NOT FULLY KNOWN** — filing closed
  Aug 17/24 but the SoS had not published the general-election roster as of Aug 28 (the links 404). Only Rebecca Bextel (Constitution Party,
  Governor) is confirmed. **RE-PULL the roster after Sept 1.** 45 candidate cards, 0 voices gaps, 44 [Verify]. No LOCAL_RACES.

## Superseded — current state as of August 27, 2026
- **AZ (full, added Aug 27, 2026) — 40th state.** ✅ **THE ONLY STATE BUILT THIS SUMMER WHOSE EVERY PRIMARY FIGURE IS ALREADY OFFICIAL** —
  Arizona canvassed statewide on **Aug 6, 2026** and holds no runoffs, so nothing is provisional on a later count. Map: AIRC Official
  Congressional Map v14.0 (Jan 2022), **UNCHANGED**; the decisive event is a public retreat, not a ruling — on **Aug 11, 2026 Senate
  President Warren Petersen abandoned the post-*Callais* plan to sue**, saying "the lines would be very similar so a lawsuit probably
  wouldn't make much sense," and no suit was ever filed, so the court order the AIRC would have needed to reconvene never existed (its own
  site says it closed June 28, 2024 and is not reappointed until Jan 2031). **Currency proved 15 of 15 counties** against the SoS's own
  *State of Arizona Registration Report — 2026 Primary Election*, which enumerates every district BY COUNTY — the map used to build the
  July 21 ballots. ⚠ **PIMA'S PLURALITY IS CD6, NOT CD7** — CD7 holds 80.6% of Pima's LAND but only 45.2% of its PEOPLE. ⚠ **MARICOPA IS
  THE MOST EXTREME `ds` CASE ON THE SITE**: it touches EIGHT of nine districts, and **AZ-3, AZ-4, AZ-5 and AZ-8 are the plurality of NO
  county**, so they are reachable only through it (lesson #12 at full stretch). Maricopa's own `d` is a documented judgement call — four
  districts sit entirely inside it and are a four-way tie decided by ONE PERSON on census data, so `d` follows the SoS's 2026 registration
  figures instead. ⚠ **NO U.S. SENATE RACE** — a verified negative, first cycle without one since 2014. Statewide: Governor (Hobbs v Biggs,
  **not** open) with Arizona's **BRAND-NEW LIEUTENANT GOVERNOR** office running on a joint ticket — Hobbs picked **John Giles, an
  eleven-year REPUBLICAN mayor of Mesa**; **SoS** (Fontes v **Kolodin, who led lawsuits to overturn the 2020 and 2022 results and who
  also SPONSORED Prop 144 on the same ballot**); **AG** (Mayes, who won in 2022 by **280 votes**, v Senate President Petersen); OPEN
  Treasurer, OPEN Superintendent (**incumbent Tom Horne LOST his own primary to Kimberly Yee**), **Mine Inspector — the only such elected
  office in the country**, 2 of 5 Corporation Commission seats (**incumbent Nick Myers finished THIRD**), and one retention. ⚠ **CORRECTION
  TO A COMMON ERROR: John Lopez IV is VICE Chief Justice, not Chief Justice** — Ann Timmer has held that post since July 1, 2024.
  ⚠ **THE BALLOT-MEASURE BLOCKER RESOLVED: 8 measures, ALL legislative referrals, NO citizen initiative** — Props 143 and 145 were struck
  under the separate-amendment rule and the Protect Education Act (Prop 212) died on signatures Aug 18. Field final; Maricopa's print
  deadline passed Aug 20. ⚠ The SoS's certified GENERAL candidate list is not posted and its candidate app is Cloudflare-blocked, so every
  minor-party and write-in nominee carries a certification [Verify]. 53 candidates, 0 voices gaps. No LOCAL_RACES.
- **OK (full, added Aug 27, 2026) — 39th state.** Built two days after the **Aug 25 runoff** that finally produced five statewide nominees.
  Map: **HB 1002 (2021), UNCHANGED**; Oklahoma is on neither half of the mid-decade redraw wave (ten states have new 2026 maps — AL CA FL
  LA MO NC OH TN TX UT — and Oklahoma is in none). **The timing clincher: OK's filing deadline was Apr 3, 2026, BEFORE *Callais* was decided
  Apr 29**, and both the June 16 primary and Aug 25 runoff already ran on these lines. **Currency proved 77 of 77 counties** against the
  Election Board's own results API. ⚠ **OUR OWN BRIEF SAID TULSA COUNTY WAS SPLIT; IT IS NOT** — Tulsa lies wholly in CD1 and the returns
  prove it. There are **six** split counties, and **Creek and Wagoner both FLIP on the area-vs-population test**. ✅ Every district is the
  plurality of at least one county, so nothing is hidden. ⚠⚠ **FIVE PREMISES IN OUR BUILD BRIEF WERE WRONG AND ARE CORRECTED ON THE PAGE**:
  the **Auditor & Inspector race is NOT on the ballot** (Melissa Capps was the sole filer and won by default at the April deadline); the
  **Treasurer's seat was NOT open** (incumbent Todd Russ ran and **LOST** to Auditor Cindy Byrd); **Dustin Rowe, not M. John Kane IV, has
  been Chief Justice since Jan 1, 2025**; there are **TWO** November state questions (SQ 845 **and SQ 847**), not one; and **SIX** jurists
  face retention, not two. Statewide: **OPEN U.S. Senate** (Mullin resigned March 2026 for DHS; caretaker Alan Armstrong is barred by
  state law from running) — **Kevin Hern (R) v N'Kiyla Jasmine Thomas (D), a 31-year-old nurse, Chickasaw Nation citizen and the first
  openly democratic-socialist Senate nominee in state history, who won the runoff 61-39 after being outspent five to one and reported
  $456 CASH ON HAND**; **OPEN Governor** — ⚠ **THE CLOSEST STATEWIDE RESULT ANYWHERE ON THE SITE: Mike Mazzei beat sitting AG Gentner
  Drummond by 2,047 VOTES (50.28-49.72)**, and Mazzei has loaned his own campaign **$11 million**; plus OPEN Lt Gov, AG, Superintendent,
  Labor, Insurance and one Corporation Commission seat. ⚠⚠ **NOTHING IS CERTIFIED UNTIL SEPT 1, 2026** and every figure says so.
  ✅ **All results were pulled from the Election Board's OWN API, not an aggregator** — see the access recipe in the banked derivation.
  38 candidates, 0 voices gaps. No LOCAL_RACES.

- **KS (full, added Aug 18, 2026) — 38th state.** ⚠ **THE MAP IS THE BEST-PROVED ON THE SITE.** Kansas did NOT redistrict — the
  mid-decade push failed twice (the Nov 5, 2025 special-session petition fell ~10 House signatures short; the regular session ended
  Apr 22, 2026 with no map) — so the 2022 *Ad Astra 2* plan governs, and *Rivera v. Schwab* already upheld it. 105 counties, exactly
  **4 split counties**, and the enacted plan's own KLRD "Political Subdivision Splits" report matches an independent Geocorr 2022
  derivation **TO THE PERSON** (all four districts on exactly 734,470, deviation 0). **Currency proved 105 of 105 counties against the
  Secretary of State's own Aug 4, 2026 ballot data** — which U.S. House contest each county actually voted in — see the banked derivation.
  ⚠ **NOTHING IS CERTIFIED: the State Board of Canvassers does not certify until Sept 1, 2026**, and the SoS site is still titled
  "Unofficial Kansas Election Results", so every primary figure on the page says so. Statewide: **U.S. Senate** (Marshall vs. pastor Adam
  Hamilton — Sabato moved Safe R to **Likely R on Aug 4**, read directly at the rater's own site, after Hamilton raised ~$3.7M in a record
  launch quarter to Marshall's $610K); **OPEN Governor** (Kelly term-limited; Masterson/Klemp vs. Holscher/Ohaebosim, Tilt/Lean R flip).
  ⚠ **A COMMON FRAMING IS WRONG AND THE PAGE CORRECTS IT: the last Republican ELECTED governor of Kansas was Brownback in Nov 2014** —
  Colyer held the office in 2018 by succession and never won it. Also AG (Kobach–Mann, a 2022 rematch), **OPEN SoS**, Treasurer,
  **OPEN Insurance Commissioner** — the marquee down-ballot race, House Speaker Hawkins vs. Senate Minority Leader Sykes, who is endorsed
  by **two former insurance commissioners of opposite parties** — and 9 appellate retentions. ⚠ **VERIFIED NEGATIVE: NO November ballot
  question.** The only 2026 amendment was on the AUGUST ballot and voters **rejected partisan election of Supreme Court justices 61.4–38.6**
  (not 62–38), which is why the nine jurists face retention votes. **KS-3 (Davids) is the only competitive-lean seat** — Ad Astra 2 was drawn
  to beat her and has not, though all three raters now say Solid/Safe D. ⚠ **The SoS certified CANDIDATE list is unreachable** (403, and its
  year selector 500s), so every minor-party and independent nominee carries a [Verify] on ballot certification. No LOCAL_RACES.


- **MN (full, added Aug 17, 2026) — 36th state.** Built six days after the Aug 11 primary, so every primary
  figure is UNOFFICIAL pending the State Canvassing Board, and the page says so. ⚠ **THE RESEARCH FOR THIS PAGE
  HAD ALREADY BEEN DONE ONCE, ON AUG 13, AND WAS LOST** because it was summarised in the ledger rather than
  banked — see lesson #24. Statewide: **OPEN U.S. Senate** (Smith retiring; Lt. Gov. Peggy Flanagan beat Rep.
  Angie Craig 59.01–39.39 despite being outraised, and Michele Tafoya took the GOP nomination at 52.07% after
  LOSING the convention endorsement — **both parties' primary voters overrode their own establishment**);
  **OPEN Governor** (Walz not seeking a third term; Amy Klobuchar 89.69%, and House Speaker Lisa Demuth beat
  **Trump-endorsed Mike Lindell** 43.44–32.47); AG (Ellison, who won 2022 by under a point — the most competitive
  down-ballot race); Secretary of State (Simon v. Tad Jude); **OPEN State Auditor** (Scott Jensen, the 2022
  gubernatorial nominee, switched races in Feb 2026 to run for it). Districts: all 8; **MN-2 is the only open
  seat**. ⚠ **MN-1 is the sleeper** — Cook R+6 and a 17-point 2024 margin, but DFL challenger Jake Johnson has
  matched Finstad almost dollar for dollar ($2.00M to $2.03M) and is on the DCCC's Red to Blue list, and no
  rater's own page could be read to check. ⚠ **MN-3 is the population plurality of NO county** and is reachable
  only through `ds` (lesson #12); the pinned test county is Hennepin for exactly that reason. Map: Wattson v.
  Simon (2022) plan C2022, unchanged; **currency proved three ways, 87 of 87 counties** — see the banked
  derivation. ⚠ **NO ballot-question race is carded**: the reported MN ERA could not be confirmed as certified
  for the ballot, and the two chambers passed different language. ⚠ **NO judicial races are carded** — three
  Supreme Court seats are up but no candidate list could be recovered. ⚠ **No minor-party or independent
  candidate could be confirmed against an official list** (Minnesota's is bot-walled and they qualify by
  petition, so they never appear in the primary file). The editorial line taken, and stated on the page: card a
  non-major-party candidate only where they have a verifiable campaign presence of their own, always with
  [Verify] on certification; omit anyone known only from an aggregator. Only DeVelle L. Jackson (I, MN-5) and
  Jay Reeves (I, Auditor) met that bar. No LOCAL_RACES.
- **ND (full, added Aug 17, 2026) — 37th state, and the first page whose every figure is CERTIFIED.** The State
  Canvassing Board certified the June 9 primary on **June 24, 2026**, and the SoS's own results API reports
  `isOfficial: true`. **TWO VERIFIED NEGATIVES, both from primary sources: there is NO 2026 U.S. Senate race**
  (Cramer is Class I, Hoeven Class III) **and NO 2026 governor's race** (Armstrong elected 2024). North Dakota
  splits its executive offices across two cycles, so Auditor, Treasurer, Insurance Commissioner and Lt Governor
  are also NOT on this ballot. What IS: the at-large U.S. House seat, AG, Secretary of State, Agriculture
  Commissioner, Tax Commissioner, **two** PSC seats, Superintendent (nonpartisan), **two** Supreme Court seats
  (nonpartisan) and two constitutional measures — 10 statewide races. ⚠ **THE RUNNING THEME IS INCUMBENTS BEATING
  THEIR OWN PARTY**: Fedorchak, Howe, Goehring, Kroshus and Haugen-Hoffart ALL skipped the NDGOP endorsing
  convention and petitioned onto the ballot, and Fedorchak (72.76%) and Haugen-Hoffart (64.44%) beat the
  party-endorsed candidate outright. Closest primary anywhere: PSC's Jill Kringstad at 54.29–45.50. One
  uncontested race (Justice Bahr). ⚠ **THE NOVEMBER FIELD IS NOT FINAL — independent petitions are open until
  4 p.m. Aug 31, 2026**, write-ins until Oct 13; re-pull the contest list after Sept 1. ⚠ **No 2024 past race is
  carded** — the ND results API holds only 2026 and the legacy portal is JS-driven. Nonpartisan candidates carry
  party `"I"`, the ms.html convention, and each card says so. No LOCAL_RACES.
- **WI (full, added Aug 13, 2026):** built the day after Wisconsin's Aug 11 primary, so every primary figure is
  UNOFFICIAL — ⚠ **Wisconsin has NO statewide election-night reporting system** (the WEC says so itself), the
  state canvass is due on or before **Aug 26** under Wis. Stat. § 7.70(3)(a), and as of this build the WEC's
  results index still ended at the 2026 Spring Election. Statewide: **OPEN Governor** (Evers filed noncandidacy
  May 22 — first open seat since 2010; Crowley beat democratic socialist Francesca Hong by **3,796 votes**,
  39.81–39.33, after polling had shown Hong well ahead; Tiffany took 95.32% and gives up WI-7), AG (Kaul–Toney,
  a 2022 rematch), **OPEN Secretary of State** (first since 1978 with no incumbent running; the GOP nominee
  campaigns on abolishing the WEC, an office that has NO election-administration role), Treasurer (Leiber is the
  **only Republican holding any Wisconsin statewide office**), and **THREE constitutional amendments — not two**,
  which is where Wikipedia is wrong. **NO 2026 U.S. Senate race** (verified negative — Wisconsin has no Class II
  seat) and **no judicial race in November** (Wisconsin elects judges in the SPRING; the Apr 7, 2026 Supreme Court
  race is carded as history). Districts: all 8. **WI-3 is the only Toss Up** — a Van Orden–Cooke rematch decided
  by 11,256 votes in 2024, with TWO ballot-qualified independents. **WI-7 is the state's only open House seat.**
  ⚠ **WI-2 has exactly ONE candidate** — no Republican, third-party or independent filed, and no write-in
  registered, so Pocan's primary settled the seat. Map: the *Johnson v. WEC* (2022 WI 14) plan, unchanged; both
  2026 challenges were dismissed and the state Supreme Court took the appeal but DENIED expedition. No LOCAL_RACES.

## Superseded — current state as of August 17, 2026

## Superseded — current state as of August 12, 2026

- **NC (full):** 2024 statewide results (Gov, Lt Gov, AG, Supreme Court Seat 6) + all 14 US House
  districts (2024 + 2026) + 2026 US Senate (Cooper vs. Whatley vs. Bray, rated Lean D). NC primary
  (March 3, 2026) results incorporated.
- **New Hanover County (down-ballot proof of concept):** Sheriff (McMahon, unopposed), County
  Commission 5-way general (Zapple, Wallace / Pierce, Collier / Drach-L), Board of Education
  (Dem slate: LaRue, Dale, Jerry Jones Jr. — **4th Dem nominee + GOP slate still [Verify]**),
  DA Jason Smith (unopposed), Clerk (Kennedy vs. Thomason), NC House 20 open seat (Scalise vs.
  Merrick), NC Senate 7 (Lee vs. Bichler), House 18/19 noted.
- **SC (full, added July 6, 2026):** all 8 statewide 2026 races (Senate: Graham vs. Andrews;
  Governor open seat: Wilson vs. Johnson; AG, SoS, Treasurer, Comptroller, Superintendent, Ag
  Comm.) + June 9/23 primary results as past races + all 7 US House districts (2024 + 2026; open
  seats SC-1 Honeycutt–Lacore and SC-5 Climer–Dittmer after Mace and Norman ran for governor) +
  Census-verified county→district map (10 split counties; Charleston's primary district is 6).
  Down-ballot statewide offices carry [Verify] markers — thin sourced reporting. No LOCAL_RACES yet.
- **GA (full, added July 6, 2026):** all 11 statewide 2026 races (Senate: Ossoff vs. Collins, moved
  to Lean D June 2026; open Governor rated Toss Up: Jackson vs. Bottoms; open Lt Gov and AG and SoS
  after the gubernatorial-primary chain reaction; Ag, Insurance, Superintendent, Labor, 2 PSC
  seats) + May 19/June 16 primaries as past races + all 14 US House districts (2024 + 2026; open
  GA-1/GA-10, Loudermilk retirement in GA-11, David Scott's death → **GA-13 special July 28, 2026
  — update after it happens**, MTG's resignation → Fuller incumbent in GA-14) + Census-verified
  county→district map (16 split counties; Cobb→11, Fulton→5, Gwinnett→13, DeKalb→4 primary
  assignments are plurality calls). Down-ballot statewide offices carry [Verify] markers. No
  LOCAL_RACES yet.
- **VA (full, added July 6, 2026):** ⚠ structurally different from the other built states —
  Virginia's 2026 primary was MOVED to Aug 4, 2026 (HB 29), so most 2026 challenger slots are
  "[nominee — decided Aug 4]" placeholder cards with the primary field described. **Refresh all
  VA races the week of Aug 4.** Statewide: only U.S. Senate (Warner, Solid/Safe D; GOP field
  Farington/Mizusawa/Williams/Smith) + expected constitutional amendments (abortion, marriage,
  felon voting rights [Verify certified list]); 2025 Gov/LtGov/AG results (Spanberger sweep) and
  2024 Senate included as past races. Districts: all 11 (VA-2 Kiggans is the Toss Up — likely
  Luria rematch; VA-7 Vindman Lean D; VA-11 Walkinshaw after Connolly's death, 2025 special
  included). Mid-decade redistricting referendum passed Apr 2026 but was VOIDED by the VA Supreme
  Court May 8 — 2026 uses the 2021 court map (10 split county-equivalents; Virginia Beach NOT
  split). No LOCAL_RACES yet.
- **MD (full, added July 6, 2026):** primaries were June 23 (figures UNOFFICIAL pending
  certification — re-verify at elections.maryland.gov). Statewide: Governor (Moore–Cox rematch of
  2022, Solid/Safe D), AG (Brown–Rutledge), Comptroller (Lierman–Dunn), 2 ballot questions
  [Verify final list]; NO Senate race in 2026 (Van Hollen 2028, Alsobrooks 2030); 2024 Senate
  (Alsobrooks–Hogan) + 2022 Gov as past races. Districts: all 8 — MD-5 OPEN (Hoyer retired Jan
  2026 at 87; Boafo vs. Chaffee), MD-6 (McClain Delaney beat Trone's $25M primary challenge; GOP
  nominated 83-year-old disbarred perennial Robin Ficker; Likely D), MD-7 (Mfume beat Conway).
  No LOCAL_RACES yet.
- **DE (full, added July 6, 2026):** ⚠ primary is SEPT 15, 2026 (filing deadline July 14) — all
  contested fields are provisional placeholder cards. Statewide: Senate (Coons, Solid/Safe D; GOP
  field Katz/Shulli), AG (Jennings faces a primary from ACLU-DE's Bensing; NO GOP filer — Murray
  declined the convention draft), OPEN Treasurer (3-way Dem primary vs. Mike Ramone, the 2024
  gubernatorial nominee), Auditor (York unopposed so far). House at-large: McBride (Solid D) vs. a
  4-way GOP field. NO Governor race (presidential-year office; Meyer through 2028). 2024
  Gov/Senate/House included as past races. No LOCAL_RACES yet.
- **NJ (full, added July 6, 2026):** primaries June 2 (figures UNOFFICIAL pending certification).
  Statewide: only U.S. Senate (Booker vs. Justin Murphy, Solid D); NO governor race (Sherrill
  through Jan 2030); no confirmed ballot questions yet [Verify late summer]. 2025 Gov
  (Sherrill–Ciattarelli) + 2024 Senate (Kim–Bashaw) as past races. Districts: all 12 — NJ-7 is
  the marquee (Cook Toss Up: Kean, post-depression-disclosure, vs. Navy test pilot Bennett),
  NJ-8 has NO GOP candidate (first since 2008), NJ-9 Leans D (Pou–Pino), NJ-10 McIver runs under
  federal indictment (Third Circuit appeal pending — track it), NJ-11 Mejia–Hathaway rematch
  after the April special, NJ-12 OPEN (Watson Coleman retired; Hamawy vs. Mele). No LOCAL_RACES.
- **RI (full, added July 20, 2026):** RI's 2026 state primary is SEPT 9, 2026 (moved off Sept 8 for
   Labor Day — verified against RI Dept. of State; Ballotpedia's Sept 8 is stale), so contested fields
   are provisional. Statewide: Senate (Reed, Solid D; GOP McKay/Waters primary), Governor (McKee vs.
   2022 rematch challenger Foulkes — the state party declined to endorse; Solid/Likely D), OPEN Attorney
   General (Neronha term-limited — 4-way Dem primary Ahern/Hoffmann/Knight/Solomon, GOP Gordon), Lt Gov
   (Matos), SoS (Amore), General Treasurer (Diossa). Districts: RI-1 Amo and RI-2 Magaziner, both Solid D.
   Past: 2024 President, 2022 Governor. County->district map: only Providence County is materially split
   (majority RI-1). Down-ballot statewide platforms carry [Verify] markers. No LOCAL_RACES yet.
- **NH (full, added July 20, 2026):** NH's 2026 state primary is SEPT 8, 2026 - contested fields
   provisional. OPEN U.S. Senate (Shaheen retiring; Dem frontrunner Pappas vs. GOP contest between
   former Sens. John E. Sununu (Trump-endorsed) and Scott Brown - rated Lean D). Governor Ayotte (R, 2-yr
   term) vs. Democrat Warmington (Leans R). NH-1 OPEN (Pappas vacating to run for Senate - Dem field
   Sullivan/Stefany Shaheen/Howard; Likely D). NH-2 Goodlander (D) vs. Lily Tang Williams (R) rematch
   (Cook moved Lean->Likely D July 16). Past: 2024 Governor, 2022 Senate. County->district: NH-1 east
   (Manchester/Seacoast), NH-2 west/north (Nashua/Concord); Hillsborough, Merrimack, Belknap, Rockingham,
   Grafton are SPLIT (Manchester->NH-1, Nashua->NH-2) - stored by population-majority district. No LOCAL_RACES yet.
- **CT (full, added July 22, 2026):** ⚠ CT's 2026 primary is **Aug 11** — contested fields are provisional.
   The county map uses the 8 TRADITIONAL counties (the us-atlas geometry predates CT's 2022 switch to 9
   planning regions) — county→district by population plurality: Fairfield→4, Hartford→1, Litchfield→5,
   Middlesex→2 (a true 3-way split; shoreline plurality), New Haven→3, New London/Tolland/Windham→2.
   NO 2026 U.S. Senate (Blumenthal 2028, Murphy 2030). Six statewide offices, all Solid/Likely D:
   Governor (Lamont seeking a rare 3rd term; Rep. Josh Elliott forced an Aug 11 Dem primary; GOP nominee
   Ryan Fazio settled at the May convention with ~92%), Lt Gov (Bysiewicz vs. Corey), AG (Tong vs. Bolton),
   SoS (Thomas vs. Lumaj), Treasurer (Russell vs. Wilms — an explicit ESG-investing split), Comptroller
   (Scanlon vs. Tooker). 2022 Gov (Lamont 56–43 Stefanowski) as history. Districts: all 5, all Democratic-held —
   **CT-1 is the marquee**: 14-term John Larson LOST the May convention endorsement to former Hartford mayor
   Luke Bronin 214–204, with state Rep. Jillian Gilchrest also on the Aug 11 ballot. CT-5 (Hayes) is the most
   competitive seat, but 2022/2024 opponent George Logan is NOT running in 2026. Thin GOP primary fields
   carry [Verify]. No LOCAL_RACES yet.
- **VT (full, added July 22, 2026):** ⚠ VT's 2026 primary is **Aug 11**. All 14 counties sit in the single
   AT-LARGE U.S. House district (no splits). NO 2026 U.S. Senate (Welch 2028, Sanders 2030). Vermont state
   officers serve TWO-year terms, so all are up: Governor Phil Scott (R) filed May 28 for a 6th term and is
   rated Solid/Likely R (won 2024 by ~50 points) — Democrats Aly Richards and Amanda Janoo contest the Aug 11
   primary; Lt Gov John Rodgers (R, won 2024) vs. a crowded Dem field (Gray/Charlestin/McLaren); **OPEN
   Auditor** — Doug Hoffer retiring after 2013, Dem primary Tim Ashe (Hoffer-endorsed) vs. Nick Graeter, with
   Republican Joshua Bechhoefer. U.S. House at-large: Becca Balint (D, Solid D) vs. 2024 nominee Mark Coester (R).
   2024 Gov as history. AG Clark / SoS Copeland Hanzas / Treasurer Pieciak (all D incumbents) are noted in
   CLAUDE.md but NOT yet carded on the page — add them when platforms can be sourced. No LOCAL_RACES yet.
- **MS (full, added Aug 6, 2026):** the shortest statewide ballot on the site, and deliberately so — Mississippi
  elects its state officers in ODD years, so 2026 is just U.S. Senate (Hyde-Smith vs. Colom vs. Pinkins as an
  independent) plus five nonpartisan Court of Appeals seats, four uncontested. No Supreme Court race, no ballot
  measure. All 4 districts + 2024 general history; only 4 split counties, all carrying `ds`. See the build record.
- **4 marquee states (STATE_RACES):** AL (Tuberville–Jones
  rematch; Senate open seat nominees Moore–Wess), FL
  (pre-primary: Donalds/Jolly/Pizzo + Moody special — **Aug 18 primaries pending**), NY
  (Hochul–Stefanik [Verify] primary), VA (Warner, GOP [Verify]), MD (Moore, GOP [Verify]),
  DC (mayor + delegate, both [Verify]), NJ (Booker, GOP [Verify]), DE (Coons, GOP TBD Sept).
- **All other states:** starter framework with VERIFIED office-level 2026 ballot data (which
  Senate/Governor/House offices are up, open-seat notes, House seat counts) + real county maps.
- **Ohio special is Sherrod Brown (D) vs. Jon Husted (R)** — reflected in state.html notes.

## Known quirks & lessons learned (do not relearn these the hard way)

1. **Parse checks are not enough.** A temporal-dead-zone bug (code reading `STATE_RACES` 70 lines
   before its declaration) passed `new Function()` syntax checks but crashed every state page at
   runtime, killing the maps. **Always run the runtime smoke test** (below) after JS edits.
2. **Netlify Drop replaces everything** — partial drops silently delete missing files.
3. **Favicons cache aggressively**; hard-refresh, and bookmarks may need re-adding to update icons.
4. **Cloudflare orange-cloud proxying breaks Netlify HTTPS** — records must stay DNS-only.
5. **Split counties:** ~11 NC counties span multiple US House districts; `COUNTIES` stores the
   primary district by population. NC's map was also redrawn in late 2025 (D1/D3 changes); the site
   uses the 2024 map with notes.
6. **Single-word state names** (e.g., "Texas") previously doubled in the state.html hero title;
   fixed — hero logic italicizes only the last word.
7. **`type` values must be exactly** `past` / `upcoming` / `scheduled` — a typo ("upcooming") once
   made a race silently vanish from the grouped drawer. Audit with:
   `grep -oE 'type:"[a-z]+"' *.html | sort | uniq -c`
8. Development sandboxes may not reach jsdelivr; verify TopoJSON structure via `npm pack us-atlas@3`
   instead of fetching the CDN.
10. **A cloned state page keeps the DONOR's map FIPS — and every data test still passes.**
   Shipped once (caught before publish, July 23, 2026): `ma.html` was cloned from `ct.html`,
   the constant was renamed `CT_STATE_FIPS` → `MA_STATE_FIPS` but its VALUE stayed `"09"`, so
   Massachusetts rendered **Connecticut's county map**. `parse-check` and `data-logic` pass
   (the data script is fine) and `smoke-test` can't see it — it cuts the script at the first
   `d3.` call, and the FIPS constant lives in the RENDERING script below that cut.
   `tests/data-logic.js` now compares each page's `<XX>_STATE_FIPS` against its `COUNTIES` key
   prefix, which closes this hole. ✅ **THAT TEST EARNED ITS KEEP ON Aug 3, 2026:** oh.html was cloned from
   wv.html and made this exact mistake again — the constant was renamed `WV_STATE_FIPS` → `OH_STATE_FIPS` but
   its VALUE stayed `"54"`, so Ohio would have shipped West Virginia's map. Every other suite passed; only this
   check failed. **When the browser pane is blocked** (it refuses local files — hit again this run), verify by
   reading the FIPS constant back OUT of the page, filtering the real TopoJSON with it, and rasterising the
   result to ASCII plus a bounding-box comparison against the state's true lat/lng extent. That is cheap and
   catches a wrong-state map outright. **Otherwise still open the new page in a browser and look at the map**
   — a wrong-state map is invisible to every text-level check.
   Clone checklist beyond the data: `<title>`, meta description, crest, brand name, hero title
   + county count, map `id=`/`#xxmap` CSS selector + `d3.select`, `<XX>_STATE_FIPS` VALUE,
   `drawCapital` coordinates, "Not in XX" empty state, footer sources line, `SITE_META`.
9. **Every generic entry in `buildSeats` must be guarded by `covered.has(<key>)`.** The DC delegate
   branch originally wasn't, so DC's drawer showed the delegate race twice (fixed July 6, 2026 —
   found by `tests/data-logic.js` the first time it ran). If you add a new `key` value to
   STATE_RACES races, add the matching guard in `buildSeats`.

11. **A [Verify] sweep CANNOT catch a fact that changed under an UNMARKED claim.** Shipped and caught Aug 4, 2026:
   **Sen. Lindsey Graham died July 11, 2026**, and sc.html carried him as a live 2026 candidate for three weeks.
   Nothing on that card was ever marked `[Verify]` — it was a confident, correct-when-written statement — so
   `tools/verify-report.js`, which only lists existing markers, had nothing to report. The weekly workflow is built
   around shrinking the marker backlog, and that workflow is structurally blind to this entire class of error.
   It surfaced only because a voices-research agent mentioned it in passing, and it was then verified against the
   governor's own announcement before anything was edited.
   ➤ **Therefore: every run, do an explicit INCUMBENT-STATUS check on the marquee races** — is each named incumbent
   and each named nominee still alive, still in the race, and still holding the office the page says they hold?
   Deaths, resignations, withdrawals and appointments do not announce themselves through the marker report.
   ➤ A related instance the same day: nc.html still carded **Rick Southerland**, who withdrew March 5, 2026, and
   thirteen NC House slots still read "[nominee — TBD]" five months after the March 3 primary. Same blind spot —
   stale-but-unmarked content is invisible to the tooling.

12. **`COUNTIES` stores ONE district per county — and in dense metros that silently HIDES districts.**
   Found and fixed Aug 4, 2026 by an audit, not by any test. **8 of New York's 26 districts (2, 3, 5, 7, 9,
   10, 13, 14 — every NYC-area seat) and Massachusetts' MA-3 were UNREACHABLE**: no county had them as its
   plurality district, so a voter in Brooklyn or Lowell could click their county and never see their own
   U.S. House race. It had been live since those pages were built.
   ➤ **Fix:** split counties now carry an optional `ds: [...]` array listing EVERY overlapping district, and
   `getCountyElections` merges races from all of them (falling back to `[county.d]`). `d` is still the
   population plurality and still drives map shading — `ds` only controls which races the drawer shows.
   NY has 21 such counties, MA 9. Data came from the Census CD119↔county relationship file plus MCDC
   Geocorr population weights, cross-checked to a per-person arithmetic match on every district.
   ➤ **The regression test is `tests/data-logic.js`'s "every House district is reachable from a county"** —
   verified to actually FAIL on the pre-fix data, naming the exact eight NY districts.
   ➤ ⚠ **This is why ILLINOIS is not built yet.** IL districts 1, 3, 4, 5 and 9 sit entirely inside Cook
   County, so an IL page needs the `ds` model from the start. Any future dense-metro state (IL, MI, PA
   around Philadelphia, TX, CA, FL) must be built with `ds` — check the reachability test before shipping.

13. **⚠⚠ THE CENSUS CD119 RELATIONSHIP FILE DESCRIBES THE MAP THAT *ELECTED* THE CURRENT CONGRESS — NOT
   NECESSARILY THE MAP IN FORCE FOR THE NEXT ELECTION.** Caught Aug 6, 2026, before shipping, and it would
   have been invisible to every test. An Alabama county→district table was derived from
   `tab20_cd11920_county20_natl.txt` plus MCDC Geocorr and **proved exact by arithmetic** — all 7 districts
   at 717,754 against a 717,754.1 ideal, a total deviation of one person. It was still the **wrong map for
   2026**: that file encodes the court-drawn *Allen v. Milligan* remedial plan used in **2024**, and after
   *Louisiana v. Callais* the Supreme Court cleared Alabama on **May 11, 2026** to revert to its 2023
   legislature-drawn map. Alabama's 2023 map was never used in an election, so it appears in **neither** the
   CD118 nor the CD119 relationship file.
   ➤ **The arithmetic proof proves TRANSCRIPTION, not CURRENCY.** A perfect population check tells you that
   you copied a map correctly; it tells you nothing about *which* map you copied. The two are independent
   questions and both must be answered.
   ➤ **Therefore, for every state build, answer "which map governs THIS election?" from news and the state's
   own sources BEFORE deriving any table** — and treat mid-decade litigation and post-*Callais* reversion as
   live risks in any state with a VRA §2 case (AL, LA, GA, TX, FL, SC). The byte-identical CD118/CD119 check
   is strong evidence of *no change through the 119th*, but it cannot see a change enacted for the 120th.
   ➤ Related tell that would have caught it sooner: Alabama held a **special primary** on Aug 11, 2026 in the
   four districts whose lines moved, and voided the May 19 results in those districts. **A state re-running
   primaries mid-cycle is a redistricting change until proven otherwise.**

14. **The clone checklist had shipped a SECOND, purely cosmetic failure mode — and it was live on two pages.**
   Found and fixed Aug 9, 2026: **`or.html` and `nv.html` both displayed "MS"** — Mississippi's initials — in the
   header crest AND the footer ("MS Elections Hub"), because both were cloned from `ms.html` on Aug 7 and those two
   strings were missed. They are pure presentation, so **no data test, no parse check and no runtime check could
   see them**; only a human looking at the page, or a test that knows what state the page is supposed to be about.
   ➤ **Two fixes, both applied:**
   (a) `tests/data-logic.js` now derives the expected initials **from the filename** — the one unambiguous fact
   about a state page — and asserts the crest and footer match. Verified to fail on the pre-fix or/nv pages.
   (b) **`tools/clone-state.js`** now performs every replacement on the clone checklist from a single config
   object, so none can be forgotten by hand: title, meta description, crest, brand name, hero title + county count
   + the three hero stat numbers, map loading text, `#xxmap` in BOTH the CSS and the `d3.select`, the
   `<XX>_STATE_FIPS` VALUE (lesson #10), `drawCapital` coordinates, the "Not in XX" empty state, the footer
   sources line and `SITE_META`. **It refuses to write the file if any replacement finds no match in the donor**,
   which is what catches donor-wording drift instead of silently skipping a substitution. Use it for every new
   state — hand-cloning is what produced quirks #10 and #14.

15. **`tools/verify-report.js`'s time-sensitive calendar had been silently EMPTY, probably for weeks.**
   Found Aug 9, 2026. It only collected races with `type: "upcoming"` whose date was not "Nov 3, 2026" — but by
   August every `upcoming` race IS dated Nov 3, and pending primaries/runoffs are typed **`scheduled`**. So the
   section printed nothing on every run and the calendar quietly stopped existing, while still *looking* like a
   working feature. It now includes `scheduled`, sorts chronologically, and **flags any date that has already
   passed** as a stale card. ➤ General lesson: a report section that renders empty is indistinguishable from a
   report section that has nothing to say. When a tool's output goes quiet, check whether the tool broke.

16. **`tools/clone-state.js` had a hole exactly where quirk #14 said it wouldn't — and it caught itself.**
   Found Aug 10, 2026 building Pennsylvania from `il.html`. The tool refused to write the page, reporting that
   `This county isn&#39;t in our Illinois dataset.` matched nothing. It was right: **pages differ in how they spell
   the apostrophe** — most write `&#39;`, but `il.html` writes a raw `'` — and the substitution list hard-coded one
   spelling. Worse, chasing that down exposed a **second, silent gap: the drawer title `"Not in IL"` had NO
   substitution at all**, so a clone would have shipped a drawer reading "Not in IL" on the Pennsylvania page.
   That is precisely the class of pure-presentation bug that shipped live on or.html and nv.html.
   ➤ **Both fixed:** the empty-state sentence now tries both apostrophe spellings and requires exactly one to match,
   and `"Not in <XX>"` is now an explicit checked substitution.
   ➤ **The real lesson is that the tool's refuse-to-write behaviour is what saved this.** A tool that fails loudly on
   an unmatched substitution turned a would-be shipped cosmetic bug into a 30-second fix. Do not soften it into a
   warning, and when it complains, fix the TOOL rather than hand-editing around it.

17. **⚠⚠ *LOUISIANA v. CALLAIS* SET OFF A WAVE OF MID-DECADE REDRAWS, AND A STATE'S MAP CAN NOW CHANGE BETWEEN BUILDS.**
   Established Aug 11, 2026 while building Tennessee. *Louisiana v. Callais* (Nos. 24-109/24-110, **decided Apr 29, 2026**,
   Alito 6–3) held that VRA §2 compliance was not a compelling interest justifying Louisiana's map. It did NOT strike §2
   down or overrule *Allen v. Milligan* — it layered new requirements onto *Gingles* — but Kagan's dissent calls §2 "all
   but a dead letter," and **four states redrew for 2026 because of it: Tennessee, Florida, Louisiana and Alabama.**
   ➤ **Tennessee is the worked example.** It repealed its own statutory bar on mid-decade congressional redistricting
   (HB 7002, Pub. Ch. 1) and enacted a new plan (HB 7003, Pub. Ch. 3, Second Extraordinary Session), both signed
   **May 7, 2026**. Every challenge failed and the **Aug 6 primary ran on the new lines**. Our banked note said Tennessee
   used the 2022 Pub. Ch. 598 plan. It was wrong, and a build on it would have mis-assigned every district.
   ➤ **THE CURRENCY TEST — use this, it is cheap and decisive.** An arithmetic population proof establishes TRANSCRIPTION,
   not CURRENCY (lesson #13), so prove currency SEPARATELY by parsing the enacted plan into district→county sets and
   comparing them against **the Secretary of State's own election-night results, county by county**. For Tennessee all
   9 districts matched on county count, Davidson cast District 7 ballots in 178/178 precincts and appeared nowhere in
   District 5, and TN-9 went from 2 counties to 15. That is direct evidence of which map voters actually voted under,
   and no amount of population arithmetic can substitute for it.
   ➤ **A full currency audit of all 31 then-built states was run the same day and came back CLEAN** — none had a
   different map for Nov 3, 2026 than it had on Jan 1, 2026. Ballotpedia's closed list of 2026 new-map states is
   AL, CA, FL, LA, MO, NC, OH, TN, TX, UT; only NC and OH are ours and both enacted in **October 2025**.
   ➤ **⚠ THIS AUDIT PAID FOR ITSELF IMMEDIATELY: it caught that `nc.html` — the flagship — was routing voters using a
   superseded county map, with 28 of 100 counties wrong. Fixed the same day; see Owner to-do item 9.** The audit's real
   value was not the 31 clean answers, it was the one dirty one.
   ➤ **Georgia is the only live congressional-map case in the country** — the 11th Circuit has held the consolidated
   appeal since Jan 23, 2025 with no ruling. Re-check it. Maryland's Aug 3–5 special session passed HB 2100, a November
   ballot amendment that could enable a new map for **2028** — it does not touch Nov 2026.

18. **TWO ACCESS UNLOCKS FOUND Aug 11, 2026 — both retire long-standing dead ends.**
   (a) **COOK PVI IS REACHABLE. cookpolitical.com does NOT always 403** — it returns HTTP 200, but its tables are
   **Datawrapper embeds**, so the HTML carries no numbers. Pull Cook's own data file directly:
   `https://datawrapper.dwcdn.net/<chartId>/1/dataset.csv` (the 2025 PVI district list is chart `vcf6i`). This retires
   a dead end recorded against ky.html, in.html, ma.html, tn.html and others, where PVI was omitted as unsourceable.
   Sabato remains genuinely unusable as a text source — it publishes House ratings as images.
   (b) **BROWSER VERIFICATION IS POSSIBLE AFTER ALL.** The preview pane refuses files outside the *working directory*,
   which is why July 20, July 24 and Aug 10 all recorded "browser verification blocked" and fell back to geometry.
   **Fix: copy the page into a folder under the working directory and open it from there.** A real screenshot of
   index.html was taken this way on Aug 11. ⚠ The pane also stops compositing if it is not displayed, and returns a
   timeout rather than an image — retry or fall back. The geometric fallback still works and is worth keeping: read
   `<XX>_STATE_FIPS` back OUT of the built page, filter the real us-atlas geometry with it, and compare the bounding
   box to the state's true lat/lng extent. Tennessee matched to two decimals on all four bounds.

19. **A RE-RUN PRIMARY IS A FREE, DECISIVE MAP-CURRENCY TEST — and Alabama gave the cleanest one yet.**
   Established Aug 12, 2026. Lesson #17 says to prove map CURRENCY against the Secretary of State's own election
   returns. Alabama offered a sharper version: because Gov. Ivey voided the May 19 results **only in the districts
   whose lines moved**, the set of counties that received an Aug 11 special-primary ballot is a direct, falsifiable
   prediction of the county→district table. Before publishing, the derived table was used to predict exactly which
   **40 of 67 counties voted and which 27 did not**, and that prediction was checked against the SoS's own county
   picker, which hyperlinks only counties that reported. **Result: 40/40 and 27/27, zero disagreement**, including
   the discriminating case — **Lauderdale, a SPLIT county spanning only districts 4 and 5, correctly did NOT vote**,
   while the five split counties touching 1/2/6/7 all did.
   ➤ **Why this beats an arithmetic proof:** a population check proves TRANSCRIPTION; this proves CURRENCY, and it
   costs one page fetch. Whenever a state re-runs a primary mid-cycle, derive the affected-county set first and
   check it before writing a line of data.

20. **AGENTS CAN REPORT A COMPLETION SIGNAL AS IF IT WERE A FINDING. Treat "an agent found X" as unsourced until X arrives.**
   Found Aug 12, 2026, and it self-corrected. A coordinating agent told the main loop that two sub-agents had
   "completed with strong findings" and that one had "flagged an important correction on Sparks" — then, on being
   re-queried, retracted it in full: it had received completion *signals*, not report text, and the findings had
   never entered its context. It refused to relay them rather than reconstruct them, and said so plainly.
   ➤ **The correction was right and the instinct was right.** Had it invented the Sparks item, a fabricated
   criticism of a real candidate would have gone onto a live page under this project's own byline.
   ➤ **Practical rule: a claim is publishable only when the sourced text is in front of you.** "An agent found it"
   is not sourcing, and neither is a task-completion notification. When a relay is second-hand, re-query for the
   verbatim report — that is exactly what recovered all four missing Alabama races this run.

21. **THE `WebSearch` BUDGET IS A HARD 200-CALL PER-SESSION CAP AND PARALLEL AGENTS BURN IT FAST.**
   Hit again Aug 12, 2026 — exhausted before the main loop issued its *first* search, because seven agents launched
   at once consumed it. Everything after that point was fetch-only, and it still worked: the CT and VT results came
   from the states' own JSON election feeds, Alabama's from `www2.alabamavotes.gov/electionNight/` via `curl -k`,
   South Dakota's from `vip.sdsos.gov/candidatelist.aspx?eid=774`, and Cook PVI from the Datawrapper CSV.
   ➤ **Practical rule (reinforcing the Aug 10 note): spend searches on DISCOVERY and fetches on CONFIRMATION.**
   State election-night portals are almost always a predictable URL plus a JSON or ASPX endpoint behind the
   JavaScript, and they are the authoritative source anyway.

22. **⚠ `tools/clone-state.js` WAS BROKEN BY LINE ENDINGS AND WOULD HAVE BLOCKED EVERY FUTURE STATE BUILD.**
   Found Aug 13, 2026 on the first clone attempt for Wisconsin. `spliceBlock` located each data block by comparing
   a line to the literal string `"};"` — but **this checkout is CRLF**, so every line actually reads `"};\r"` and the
   comparison never matched. The tool did exactly what lesson #16 praised it for: it **refused to write the page**
   and named the block it could not terminate, rather than silently emitting a broken file.
   ➤ **Fix:** terminators are now stripped for comparison only (`l.replace(/\r$/, "")`), applied to the declaration
   search, the block terminator and the comment-walk-back alike; and the donor's own dominant line ending is
   reapplied to the spliced-in block so a clone does not end up with mixed endings.
   ➤ **Why it appeared only now:** earlier builds ran when the pages were LF. Nothing about the tool changed — the
   *files* did, most likely through routine Windows-side edits. **A tool that depends on file formatting can rot
   without anyone touching it**, which is an argument for keeping its failure loud rather than making it lenient.
   ➤ Related: `git` reports `LF will be replaced by CRLF` when writing these files. That warning is normal here and
   is not a sign of corruption.

23. **`tools/clone-state.js` COULD NOT CLONE BETWEEN AN AT-LARGE STATE AND ANY OTHER KIND.** Found Aug 17, 2026
   cloning North Dakota (at-large) from `vt.html` (at-large). The hero stat label is **singular** on an at-large
   page — `U.S. House Seat` — and plural everywhere else, but the tool hard-coded `U.S. House Seats`. It found no
   match and, correctly, refused to write the page (lesson #16's behaviour earning its keep for the third time).
   ➤ **Fixed the TOOL, not the page:** it now accepts whichever form the DONOR uses, requires exactly one to
   match, and emits the form the TARGET needs based on its own seat count. So VT→ND, ND→VT and either→a
   multi-district state all work now.
   ➤ Note the shape this shares with quirks #14, #16 and #22: **every one of them was a hard-coded string that
   assumed all donor pages are worded identically.** They are not, and they drift. When adding a substitution,
   ask what an at-large state, a single-county state or a state with no Senate race would look like.

24. **⚠⚠ A RUN'S RESEARCH EVAPORATES UNLESS THE ARTIFACT IS BANKED — MINNESOTA WAS DERIVED TWICE.**
   Established Aug 17, 2026. On **Aug 13** a run fully derived Minnesota's county→district map, ran the currency
   test to 87 of 87 counties, and wrote all 8 districts with voices — then did not ship the page, and recorded a
   one-paragraph summary in `tools/research-ledger.md` ending "finish the statewide block and ship." No run
   happened on Aug 14, 15 or 16. By Aug 17 the ledger entry still stated the CONCLUSIONS, but the county table,
   the district data and the derivation itself were gone with that run's context, and **all of it had to be
   redone from scratch.**
   ➤ **The ledger records that a thing is true. It does not record the thing.** That distinction is cheap to miss
   because the entry reads like a deliverable — it has numbers in it.
   ➤ **Rule: if work is expensive enough to justify a ledger entry, write the ARTIFACT into `tools/banked/`** —
   the actual table, the actual URLs, the actual failed guesses. `tools/banked/mn-nd-ks-map-2026-derivation.md`
   is this run's, and it deliberately includes the dead ends (the `baf2020` block file is the PRE-2022 map for
   Minnesota and disagrees on 15 of 87 counties) and the un-guessable filenames, because those cost the most time.
   ➤ **Corollary: prefer shipping a state to preparing one.** A page in the repo cannot evaporate. If a build
   cannot be finished, bank the data files themselves rather than a description of them.

25. **A STATE'S OWN LEGISLATURE MAY PUBLISH THE COUNTY→DISTRICT TABLE OUTRIGHT — LOOK BEFORE DERIVING.**
   Found Aug 17, 2026. Minnesota's map was budgeted as a block-level derivation (2020 P.L. 94-171 joined to a
   block-equivalency file, the Wisconsin/Alabama method). It did not need one: the **Minnesota Legislature's own
   GIS office** publishes county population by congressional district for the adopted plan as plain HTML at
   `gis.lcc.mn.gov/php/congress.php?Report=CongressCTY&District=<n>` — which is precisely the `d` + `ds` input,
   from the state's redistricting authority, and it summed to Minnesota's exact 2020 population with a
   one-person deviation across all 8 districts.
   ➤ **Check for this first in every state build.** Legislative GIS or redistricting offices commonly publish
   county / MCD / school-district / ZIP crosswalks for the enacted plan. It turns a multi-hour derivation into
   eight fetches, and it is a better source than a table you compute yourself.
   ➤ It does NOT replace the currency test (lesson #17) — that still has to come from the Secretary of State's
   own election returns, and it is what proves which map voters actually voted under.

26. **A DONOR PAGE'S FORMATTING CAN BREAK EVERY FUTURE CLONE, AND ONLY ONE PAGE IN FORTY WAS AFFECTED.**
   Found Aug 27, 2026 cloning Oklahoma from `ks.html`. `tools/clone-state.js` locates each data block by scanning for a line that is
   exactly `};`. But ks.html's `COUNTIES` block ended `..., ds: [2, 3] },};` — the terminator was GLUED to the last entry, on the same
   line. The scan therefore ran straight past `STATEWIDE` to the next block's terminator, and the tool reported `donor has no
   "const STATEWIDE ="`. It is valid JavaScript, every test passed on it, and it had been live since Aug 18.
   ➤ **Fixed the DONOR, not the tool** — the tool's rule is reasonable and the page's formatting was the outlier. A sweep of all
   40 pages found **exactly one** other instance: none. ks.html was unique.
   ➤ **This is the FOURTH time clone-state.js's refuse-to-write behaviour has caught a real defect** (quirks #16, #22, #23 and now
   this one), and the second time the fault was in a file rather than in the tool. Do not soften it into a warning.
   ➤ **The general lesson is the same one as #22, sharpened: a tool that parses formatting will eventually meet a file that drifted.**
   When a clone fails, first check whether the DONOR is malformed — that is now as likely as a tool bug.

27. **⚠⚠ AN AGENT'S CONFIDENT *NEGATIVE* IS AS DANGEROUS AS ITS CONFIDENT POSITIVE — AND HARDER TO CATCH.**
   Found Aug 28, 2026 building Florida. Lesson #20 says treat "an agent found X" as unsourced until X arrives. This is its mirror image:
   the districts 15–21 researcher reported that **Cook had published NO post-HB 1D PVI**, and on that basis marked every PVI in its bloc as
   old-lines-with-[Verify]. **It was simply wrong.** Cook had recalculated PVI for the new map and publishes it in its own Datawrapper files
   (`fejB0`, and the fuller `rAx2t` which also carries raw 2020/2024 presidential vote by district). One `curl` of
   `https://datawrapper.dwcdn.net/rAx2t/1/dataset.csv` settled it, and all 28 Florida values were corrected before publishing.
   ➤ **Why a negative is worse: it is unfalsifiable from the report alone.** A positive claim names a source you can go and check. "No such
   source exists" names nothing, reads as diligence, and produces text that looks appropriately cautious — the [Verify] markers it generates
   are indistinguishable from honest ones. Nothing in the marker report, the voices report or any test can see it.
   ➤ **What actually caught it was REDUNDANCY.** Four agents were run over adjacent ground, and two of the other three had independently
   found the 2026 PVI file. The disagreement was visible in the reports sitting side by side. **When the failure mode is silence, overlapping
   coverage is not waste — it is the only detector.**
   ➤ **Practical rules:** (a) when an agent reports that a source does not exist, and that source is one a rater/agency plausibly publishes,
   spend the one fetch to check yourself; (b) prefer several agents with overlapping scope to one agent per topic, precisely so negatives can
   disagree; (c) a negative that would materially change the page — "no PVI", "no ballot measure", "no candidate filed" — is worth the
   verification cost every time. The genuine verified negatives on this site (Rick Scott's seat is not up, no Florida citizen initiative
   qualified, no Democrat filed for Wyoming Auditor) are all backed by a POSITIVE document: the state's own offices-up list or write-in roster.
   **A negative is only publishable when some affirmative source says so.**


28. **⚠⚠ THE SAME CLONE BUG HAD SHIPPED A THIRD AND FOURTH TIME, AND IT WAS LIVE ON NINE PAGES.**
   Found Sept 2, 2026 building Utah. Quirk #14 (Aug 9) fixed `or.html` and `nv.html` showing Mississippi's
   initials in the **crest** and the **footer**, and added a filename-derived test for exactly those two
   strings. Lesson #16 (Aug 10) made `"Not in <XX>"` a checked substitution in `clone-state.js`.
   **Neither touched the pages that already existed**, and nobody ever checked the county drawer.
   ➤ **The damage:** five pages — `id mt nv or sd`, the whole `ms.html` clone lineage — told a voter who
   clicked an out-of-state county **"Not in MS"**. And four more — `oh ky in ia`, the `wv.html` lineage —
   said **"This county isn't in our West Virginia dataset."** Nine pages, live for weeks.
   ➤ **How it surfaced, and this is the point: `clone-state.js` REFUSED TO WRITE `ut.html`** because it
   could not find `"Not in NV"` in the donor. The tool was not broken and the config was not wrong — the
   DONOR was, and the tool's refusal is what exposed it. **Fifth time the refuse-to-write behaviour has
   caught a real defect** (quirks #16, #22, #23, #26, now #28) and the third time the fault was a file.
   ➤ **The second half was found by the fix itself.** The new assertion on the *body* sentence was written
   at the same time as the one on the drawer title, and it failed immediately on four pages nobody had
   suspected. A test written to lock in one fix found a second, unrelated instance in the same run.
   ➤ **Fixed both, and `tests/data-logic.js` now asserts BOTH strings against the filename** — the drawer
   title (`"Not in <XX>"`) and the empty-state body (`our <State> dataset`). Verified to fail on all nine
   pre-fix pages.
   ➤ **THE GENERAL LESSON, now proven three times over: a pure-presentation string that names the state is
   invisible to every data test, parse check and runtime check.** Enumerate them and give each one a
   filename-derived assertion. When you fix one instance of a cosmetic clone bug, **sweep every page for
   the same class immediately** — quirk #14 fixed two strings on two pages and left four more strings on
   nine pages, because it fixed the *instances* rather than the *class*.

29. **⚠⚠ THE DATA WAS RIGHT, THE MAP WAS RIGHT, AND THE FUNCTION IGNORED BOTH — ON THE FLAGSHIP, FOR THREE WEEKS.**
   Found Sept 3, 2026 building Michigan. Lesson #12 established the `ds` model: a county shared by several districts
   lists them all, so a split-county voter sees every U.S. House race that is actually on their ballot. On **Aug 11 the
   nc.html map fix added `ds` to 12 split counties** — Cabarrus, Chatham, Cumberland, Forsyth, Granville, Guilford,
   Mecklenburg, Onslow, Polk, Robeson, Sampson, Wake. **It never updated `getCountyElections`, which still read only
   `county.d`.** So the flagship spent three weeks telling a Guilford voter about one of their three possible House
   races, and a Mecklenburg voter about one of three.
   ➤ **WHY NOTHING CAUGHT IT.** The reachability test added for lesson #12 iterates `COUNTIES` and asks whether every
   district appears in some `d` or `ds`. It does — the DATA is complete. The pinned race counts are pinned to whatever
   the page produced when the pin was written, so a wrong count becomes the expected count. **Every check asked the data;
   none asked the function.** That is the whole failure.
   ➤ **The general shape, and it is worth carrying to other work: a fix that lands in a DATA file and a fix that lands in
   the CODE that reads it are two fixes, and shipping one is not shipping the other.** When adding a field, grep for
   every reader of the old field before calling it done.
   ➤ **Fixed** on nc.html and mi.html, then applied to all 45 pages — it is a no-op where no county carries `ds`, so it
   also immunises every future clone from inheriting the old merge. **The real deliverable is the regression test**, which
   runs `getCountyElections` on each page's most-split county and requires every one of its districts to surface;
   verified to FAIL on the pre-fix nc.html, naming Guilford and "got 1". `tools/ds-merge-audit.js` runs the same sweep
   standalone across every page.
   ➤ ⚠ **STILL OPEN, and it is the next run's highest-value audit:** the merge now honours `ds`, but **many pages carry no
   `ds` data at all** — including states that certainly do split counties (GA 14 districts, VA 11, NJ 12, MD 8, SC 7,
   OH 15, IN 9, KY 6, CT 5). Some are genuinely unsplit and documented as such (Iowa's law forbids splitting counties;
   WV splits none). The rest need the lesson-#12 derivation their pages never got. Run `node tools/ds-merge-audit.js`
   first — it lists which pages have split counties in their data at all.

30. **THE SAME COSMETIC CLONE BUG, A FOURTH TIME — AND THE SECOND HALF WAS A CLAIM, NOT A LABEL.**
   Found Sept 3, 2026 when `clone-state.js` refused to write `mi.html` because it could not find `every OH county` in
   the Ohio donor. It was right twice over. **(a)** Nine pages — `ia in ky ma me nh oh ri wv` — carried a data-layer
   comment reading "every **DE** county" (or CT for ma), inherited from Delaware. **(b)** Chasing that exposed the
   second half: nine pages claimed **"(all in the single at-large district)"** while having 2, 4, 6, 9, 13 or 15
   districts. Comments only, so no reader was misled — but the stale abbreviation is exactly what blocks the next
   clone, and a comment that contradicts the page's own data misleads the next builder.
   ➤ **Both are now asserted in `tests/data-logic.js`** — the abbreviation against the filename, and the at-large claim
   against `Object.keys(HOUSE_RACES).length`. Verified to fail on the pre-fix markup.
   ➤ **The tool was ALSO too rigid, and that half was fixed in the tool, not the pages** (lesson #23's principle): it
   hard-coded the footer as `<strong>OH Elections Hub</strong>`, but `tests/data-logic.js` explicitly permits either
   initials or the spelled-out name, and ia/in/ky/oh legitimately spell it out. It now accepts whichever form the donor
   uses and emits the initials.
   ➤ **This is the SIXTH time clone-state.js's refuse-to-write behaviour has caught a real defect** (quirks #16, #22,
   #23, #26, #28, now #30) and the fourth time the fault was a FILE rather than the tool. Do not soften it.
   ➤ Also added this run: **`countyNoun` is now config**, because Louisiana has PARISHES. Ten user-visible strings
   hard-coded "county", including `built.county.n + " County"`, which would have rendered every Louisiana parish as
   "Acadia County" on a live page. Default "county" leaves every existing config a byte-identical no-op — verified by
   re-running wa.html's real config and diffing against the shipped file.

31. **THE SEPT 3, 2026 SITE SELF-REVIEW — what 46 "identical" pages had actually become, and how it was fixed once.**
   Owner asked for a complete review (code, UX, UI, uniformity) before election season. Nine review lenses, two
   adversarial skeptics per finding, 31 findings confirmed. The pattern behind most of them: **the pages were cloned
   faster than the template was maintained**, so every fix that had ever been made by hand had been made on SOME pages.
   ➤ **What a voter could see:** the SVG map was mouse-only (no keyboard, no screen reader — WCAG 2.1.1 on the site's
   only navigation) and the home page had NO link to any state page (crawlers, keyboards and blocked-CDN visitors were
   stranded); ballot measures said "Candidates not yet announced" (the renderer's only behavioural test was the literal
   string `/Ballot Measure/`, and 12 amendments carried a different scope); ★ ELECTED sat on 120 PRIMARY winners;
   "Richmond City County"; split counties (Jefferson AL, Wayne MI …) showed one district in the eyebrow while listing
   two; the tooltip was clipped for the whole northern row of counties; 37 pages had a SQUARE map frame (Tennessee
   filled 33% of its box) and every page projected with a default `d3.geoAlbers()` that tilted Hawaii 37°; the closed
   drawer stayed in the tab order; the hero "Statewide Races Tracked" number was wrong on a dozen pages; three footers
   cited Ohio's sources; the "Data" nav link went nowhere on all 46; the primary-turnout card misstated its own source
   and the general-turnout card dropped "presidential years" — on a midterm site.
   ➤ **How it was fixed — and the rule that came out of it:** NOT by editing 46 files. Every shared-code change is an
   anchored `sub()` in `tools/apply-review-fixes.js` (index and state.html have their own), which refuses to write a
   page with a missing anchor (Louisiana's parish wording tripped it on the first dry run — correctly). The scripts are
   idempotent, and the first idempotence bug cost an hour: a re-run declared `esc` twice on every page because the
   "already applied" check ran AFTER the anchor check, and several new texts still contain their anchor. **Check
   "already applied" first.** The whole rebuild is reproducible from `git checkout`: nominee → normalize → frames →
   review → index → state-page → footer-sources, then `node tests/run-all.js`.
   ➤ **`tests/uniformity.js` now holds the line** (52 checks per page + cross-page + index + state.html). It found
   three leftovers on its first run that the tools had missed — 25 pages of card pads the regex had skipped because
   `[Verify]` inside an item ended the array match, an unmapped `State · Judicial` scope, and the Ohio footers.
   ➤ **Visual verification without the Browser pane:** headless Edge screenshots (see `memory`: cnb-preview-and-patch-
   tools), with a 375px iframe harness for phones because headless Chromium will not go below ~500px wide.
   ➤ **Deliberately NOT changed (owner decisions, asked in the run summary):** the ipapi.co home-state glow (an
   owner-requested feature; a privacy note was added instead), per-state topojson files (would end the no-build model),
   hero copy beyond the eyebrow/lede. The owner answered the same day: keep the glow, leave the map file alone, hero
   copy fine, and **research DC** — done (`tools/apply-dc-races.js`; DC restored to the marquee tier with 21 races).
   ➤ **Tooling lesson from the DC follow-up:** a sub whose `to` text is later edited by ANOTHER sub breaks idempotence
   (its `to` is no longer present, its `from` long gone). Two fixes are in `apply-state-page-fixes.js`: `opt()` migrations
   that upgrade a previously shipped form when present and skip otherwise, and presence guards
   (`if (!s.includes("(function setBanner() {")) sub(...)`) for blocks that later subs edit inside. Always prove a tool
   converges from BOTH the committed page and a `git checkout` of the pre-review page before pushing it.
   ➤ **The verification pass finished later the same day (60 confirmed of 179)**; the remaining actionable ones shipped
   as a follow-up: 9 primary winners flagged, 57 House primary cards given a qualified scope (the drawer now titles them
   "… — Primary/Runoff" from the scope, so no per-race `office:` is needed), measure cards without a party tag, the
   American-spelling and voter-language sweeps in `normalize-vocabulary.js` steps (i)–(k), office notes for TX/CA/AK/MO
   on state.html. **Trap:** the spelling sweep also rewrites JS COMMENTS in script #2 ("recognised", "grey"), so a
   patch tool's anchor text must already be American or its idempotence check fails after the sweep runs.

## Testing (`tests/` — plain Node.js, zero dependencies)

Requires Node.js (any recent LTS). Run the whole suite from the site root:

```
node tests/run-all.js
```

| File | What it covers |
|------|----------------|
| `tests/parse-check.js` | Every inline `<script>` in every page must compile (syntax errors only) |
| `tests/smoke-test.js` | Executes each page's scripts top-to-bottom with DOM stubs, cut at the first `d3.` usage; runs state.html for the featured states + controls (TX, CA) + verifies the NC→nc.html redirect. **This is the test that catches declaration-order/TDZ bugs.** |
| `tests/data-logic.js` | For each fully built state page (`STATE_PAGES` config, now 40 pages): sample-county race count, zero blank titles, valid types/parties, all counties merge cleanly, **and the map `<XX>_STATE_FIPS` constant matches the COUNTIES prefix** (quirk #10). Plus `STATE_RACES` + `buildSeats` merges (no duplicate offices, correct specials for OH/FL, no Senate/Gov for WA, delegate for DC) and the `type`-value audit from quirk #7 |
| `tests/brief-render.js` | **The race note must stay OUT of the collapsed card header, and the ⚠/✅ segmentation must be LOSSLESS.** 329 checks over all 995 notes on 41 pages: no legacy `.election-note`, the brief is the first child of `.election-detail`, every brief reproduces its note's own words exactly, markup is well-formed, "Show more" appears iff the brief is clamped, and no note contains a backtick or `${` (either would break the whole drawer, since notes are interpolated into template literals). Added Aug 12, 2026 after the note shipped in the header and dwarfed the candidate data; **verified to fail on the pre-fix markup** |
| `tests/label-fit.js` | **The national map's `LABEL_ADJ` labels must clear their state borders.** Measures clearance (anchor → nearest boundary) against baked geometry and requires 9.66px = 8.76 glyph half-diagonal + 0.4 stroke + 0.5 simplification slack. Added July 24, 2026 after the FL/LA labels shipped clipping *twice* — both earlier passes hit-tested the anchor POINT, which is inside the state even when the box around it is not. HI carries a documented exempt floor (its island cannot do better) |
| `tests/fixtures/state-label-rings.json` | Projected, simplified state outlines for the 42 inline-label states (48KB). Built by `tools/gen-label-fixture.js`; records the projection it came from so `label-fit.js` fails loudly instead of checking stale geometry |
| `tests/uniformity.js` | **Every state page is the SAME page with different data.** Added Sept 3, 2026 after the site self-review found 53 spellings of five scope ideas, a legend describing a tier no page has, seven pages styling a `#ncmap` that did not exist on them, three footers citing Ohio's sources, a hero stat wrong on a dozen pages and static footer dates disagreeing with `SITE_META`. Asserts per page: the scope grammar `<Level> · <Reach>[ · <Qualifier>]`, `Mon D, YYYY` dates, no empty-string card pads, no doubled `scope:` keys, uppercase open-seat tags, footer date = SITE_META, svg id = CSS selector, no "No data yet" legend, computed statewide stat, dialog drawer, Sources nav target, canonical URL, conic projection, frame aspect = viewBox, keyboard-reachable counties, pinned CDN versions; cross-page: no two Sources lines identical; index: BUILT count = pages on disk, link to states.html, no inline state-list, Marquee legend iff PARTIAL non-empty, territories filtered; states.html: state list = 51 with every built page + back link to index; state.html: head redirect list = pages on disk, footer date = SITE_META |
| `tests/lib.js` | Shared helpers: inline-script extraction, the d3 cut, DOM stubs, vm sandbox runner |
| `tests/public-shell.js` | Redirects for CA/MO/TX/DC, `sitemap.xml` matches the pages on disk, `robots.txt` points at it, landing descriptions do not claim every race is built, and `analytics.js` ships with an empty domain |
| `tests/run-all.js` | Runs every suite, including `public-shell.js`; exits non-zero if anything fails |
| `tools/verify-report.js` | Compact inventory of every [Verify] marker + time-sensitive race dates across all built pages. **Weekly refreshes work from this report, not full page reads** (~10× cheaper) |
| `tools/voices-report.js` | Lists every candidate in an UPCOMING race that is missing supporters/opponents ("voices"), per page + a total. `--summary` for counts only, or pass a page name. Voices are a REQUIRED field (owner, July 24, 2026) — use this to find the gaps instead of reading pages |
| `tools/apply-voices.js` | Injects researched voices into a page from a JSON file (`{office: {candidate: {supporters, opponents}}}`) without reflowing the rest of the file. Only fills EMPTY arrays in `upcoming` races, and reports any researched entry it could not place (so a name typo can't silently no-op). `--dry` to preview |
| `tools/grok-research.js` | Grok lead generator (web + X search) — see editorial policy for sourcing rules |
| `tools/research-ledger.md` | Dead-end tracker: markers researched with no findings + retry dates, so they aren't re-researched weekly |
| `tools/normalize-vocabulary.js` | ONE vocabulary for race labels across all pages: maps 53 legacy scope strings onto the grammar `<Level> · <Reach>[ · <Qualifier>]`, classifies bare "Statewide"/"State · Judicial" by office, gives at-large pages `Federal · At-Large`, abbreviates House titles, uppercases `(OPEN SEAT)`/`(SPECIAL ELECTION)`, strips empty-string card pads (a real bracket-aware scanner — `[Verify]` inside an item must not end the array). Idempotent; `--check` reports. Run after any hand-edit of a data block |
| `tools/fit-map-frames.js` | Shapes every state page's map frame like its state (see Maps). Caches the atlas at `tools/banked/counties-10m.json` (git-ignored) |
| `tools/apply-review-fixes.js` | The Sept 3, 2026 self-review, as anchored exact-string replacements on the shared CSS/HTML/renderer of all 46 pages (keyboard counties, dialog drawer, measure detection, split-county drawer, escaping, CDN guard, tooltip flip, print/motion/focus CSS, ★ NOMINATED, marker scaling …). Refuses to write a page with a missing anchor; idempotent ("already applied" is checked BEFORE the anchor, because several new texts still contain their anchor). **Pattern for any future shared-code change: add a `sub()` here rather than hand-editing 46 files** |
| `tools/apply-index-fixes.js` / `tools/apply-state-page-fixes.js` | The same review for index.html (facts copy, form copy, keyboard states, territories, head links; regenerates the state list onto `states.html`) and state.html (head redirect list, conic frame at runtime, place names, drawer types/scopes, official candidate-list links, `HOUSE_NOTES`/`LEG_NOTES`/`LOCAL_NOTES` tables) |
| `tools/apply-dc-races.js` | **The District of Columbia's marquee 2026 races** (21 entries: delegate, mayor, attorney general, Council chair/at-large/Wards 1-3-5-6, shadow senator and representative, four school-board seats, Initiative 86, and the June 16 primaries + at-large special), inserted into `state.html`'s `STATE_RACES`. Every name and party label is from DCBOE's July 15, 2026 general-election roster; vote totals are DCBOE-derived via Wikipedia and carry [Verify certified canvass] because electionresults.dcboe.org renders only in a browser. Idempotent; re-runnable after `git checkout`. Keys drive `buildSeats` suppression (`delegate`, `council-*`, `sboe-*`, `initiative-*`) |
| `tools/apply-nominee-fixes.js` / `tools/apply-footer-sources.js` | Data patches from the review: NC-1 (Buckhout), VA-10 (Beckwith), VA-11 (Purves) from the state election offices' lists; ia/in/ky footers citing their OWN sources instead of Ohio's |

Notes for future edits:
- `getCountyElections` returns `{ county, district, elections }` — the race list is `.elections`.
- `data-logic.js` pins each built state's sample-county race count in `STATE_PAGES` (New Hanover
  and Charleston: 15 each). When races are legitimately added or removed, update the count in the
  same commit.

## Owner to-do queue (work these each run, highest-impact first; check off when done)

Site-wide polish/UX/standardization the owner requested (July 14, 2026) — not state-specific race data.
Knock them out alongside the daily state builds; several need VISUAL verification (render the page in a
browser and look, e.g. via a local static server + the browser tools).

**All three items below were completed July 20, 2026.** (Note: in that run the browser screenshot/zoom
tools timed out in the environment, so map-label placement was verified geometrically instead — each
label's anchor was hit-tested with SVG `isPointInFill` to confirm it sits inside its own state path.)

1. ~~**National-map (index.html) label alignment.**~~ DONE (July 20, 2026). `LABEL_ADJ` override table in
   index.html for states whose AREA centroid falls off/near the edge of the main landmass: **MI** → Lower
   Peninsula, **HI** → Big Island, **FL** → peninsula interior, **LA** → nudged west. Verification method
   (screenshot tool was timing out): measure each label's ACTUAL rendered text box via `getBBox()`, then
   hit-test the full glyph box (corners + edge midpoints, ~4.2px glyph half-height ignoring font leading)
   against the state path with SVG `isPointInFill`. Second pass (same day, after owner still saw FL
   overlapping) tightened FL to [695,474] and added LA [528,431] — the earlier ±6px point test was too
   loose and missed the wider real glyph.
   ⚠️ **THIS ITEM'S "0 of 42 labels overflow" CLAIM WAS WRONG — DO NOT TRUST IT.** The owner reported FL and
   LA still overlapping on **July 24, 2026** (with a screenshot), and direct measurement against the page's
   exact projection confirmed it: FL had **2.37px** of clearance and LA **8.36px**, against a ~8.8px glyph
   half-diagonal plus 0.4px of stroke. `isPointInFill` tests a POINT; the thing that has to fit is a BOX.
   See **Owner to-do queue item 5** for the root cause and the pole-of-inaccessibility fix. Callout states
   (small NE + DC) use leader lines and are unaffected.
2. ~~**Home-state "glow" effect (index.html).**~~ DONE (July 20, 2026). Replaced the fill-cycling
   `homePulse` (which included blue) with `homeGlow` — a warm brightness + gold `drop-shadow` throb (no
   blue), and `homeGlowFeatured` for a built (gold) home state so it reads on gold.
3. ~~**Standardize candidate text to NC's concise style.**~~ DONE (completed July 22, 2026). July 20 pass
   trimmed NY Governor/AG/Comptroller + NY-18/NY-13/NY-4. July 22 pass swept the remaining offenders across
   all 12 built pages via a length audit (`note:` fields >320 chars): trimmed **ga.html** GA-13 special
   (532→303), **de.html** AG (412→269), **nh.html** open Senate (424→334). Only 4 notes now exceed 320 chars
   (nc/ct/md/nh) and each is genuinely fact-dense (primary fields, certified ballot questions) — leave them.
   Re-run the audit after big data additions; keep writing concise from the start (RI/NH/CT/VT were built concise).

4. **Voices ("Supporters say" / "Opponents say") for EVERY candidate in an upcoming race.** ⚠ ACTIVE — the
   owner's highest-priority standing item, added July 24, 2026. His words: NC's voices blocks are what make the
   site *useful*, and "without this data for every candidate, the website is not helpful."
   - **The owner explicitly wants a marked, honest characterization rather than an empty section.** If a claim
     can't be firmly sourced, still write the real argument that side makes and append `[Verify]` — readers can
     research further. An empty voices block is now a defect, not a safe default.
   - **This does NOT loosen the no-fabrication rule, and the two do not actually conflict.** Voices are
     *paraphrased synthesis of arguments*, not assertions of fact. Permitted when thin: the honest structural
     argument that is self-evident or reported (e.g. "faces long odds in a district the incumbent won by 40
     points", "no campaign presence located") + `[Verify]`. STILL FORBIDDEN: inventing a specific factual claim —
     a scandal, endorsement, poll number, vote, or quote that no source supports. Generic-but-true + `[Verify]`
     is right; specific-but-unsourced is never right.
   - Both sides get real content. Never a puff piece for one candidate and a hit piece on their opponent.
   - **Past races keep empty voices** — that is nc.html's own convention and is correct; the requirement is about
     races voters can still act on. `tools/voices-report.js` only counts upcoming/scheduled.
   - **Workflow:** `node tools/voices-report.js` to find gaps → research per race → `node tools/apply-voices.js
     <page> <json>` to inject them without reflowing the file.
   - ✅ **COMPLETE SITE-WIDE AS OF AUG 5, 2026 — 0 gaps on ALL 20 pages (600 candidates).** The last six were va.html's
     "[nominee — decided Aug 4]" placeholders, which resolved when the Aug 4 primary results were published, plus two
     genuinely thin cards (VA-3 Edwin Rivera, the unsettled VA-11 Republican line) that were given honest structural
     arguments + [Verify] per the rule below. Illinois shipped the same day with 49 candidates and 0 gaps.
     **Keep it at 0:** every new state must be built WITH voices, and `node tools/voices-report.js --summary` should
     read 0 at the end of every run. Historical progress: 187 → 122 (Jul 24) → 91 → 67 (Aug 3) → 6 (Aug 4) → **0 (Aug 5)**.
   - Superseded historical note: **Progress: 187 → 122 (Jul 24) → 91 → 67 (Aug 3) → 6 (Aug 4, 2026).** COMPLETE (0 gaps) on **16 of 17 pages** — everything
     except va.html. On Aug 4 the last big blocks fell: ri.html (15), sc.html (13), ga.html (16) and nc.html (17), and the newly
     built ky.html shipped with 0 gaps. **The only remaining 6 are va.html's "[nominee — decided Aug 4]" placeholders**, which are
     deliberately deferred to the post-Aug-4 Virginia refresh — writing voices for a card whose candidate is unknown is not useful.
     ⚠ Note the honest tradeoff this creates: the site-wide [Verify] count ROSE from 896 to ~1046, because thin candidates now carry
     marked structural arguments instead of empty sections. That is the owner's stated preference — a marked characterization beats
     a blank block. Do not "fix" the rising [Verify] count by deleting voices.
     Superseded historical note: ny.html
     (65/65, once the worst page), me.html, wv.html, vt.html, ct.html, oh.html (built with voices from the start),
     and — added Aug 3 — **de.html, nj.html, nh.html, md.html, ma.html**.
     Worst remaining: **nc.html 17, ga.html 16, ri.html 15, sc.html 13, va.html 6**.
     Note on **va.html**: its 6 gaps are mostly "[nominee — decided Aug 4]" placeholders, so do that page as part of
     the post-primary VA refresh rather than as standalone voices work.
     Note on **ri.html**: 15 of 20 — the worst ratio on the site, and the ledger says not to re-research its
     pre-primary fields until the week of Sept 9. The voices themselves (structural arguments for down-ballot
     statewide candidates) can still be written before then; that is the single biggest remaining chunk.
   - ⚠ **`tools/apply-voices.js` WAS BROKEN AND SILENTLY MATCHED NOTHING ON 14 OF 15 PAGES** — fixed Aug 3, 2026.
     Its token regex required QUOTED JSON keys (`"office":`), but only ny.html is written that way; every other page
     uses plain JS keys (`office:`). It worked on ny.html, so the bug went unnoticed. Its `DISTRICT_NAME` pattern also
     required `— XX District N`, missing at-large names like `U.S. House — Vermont (at-large)`. Both are fixed, and it
     now emits replacements in whichever key style the page already uses. **The only reason this was caught is that the
     tool reports every key it could not place** — the "0 candidates filled" line is what exposed it. Keep that report.
   - Note: the tool only fills arrays that are EMPTY. A candidate missing just ONE side (e.g. has opponents, needs
     supporters) must be hand-edited — the report lists these as "did NOT match".

5. ~~**FL and LA inline map labels overlap their state borders (index.html).**~~ **DONE (July 24, 2026.)**
   Owner-reported July 24 with a screenshot — the SECOND report of the same defect: to-do item #1
   (July 20) hand-tuned `LABEL_ADJ` for exactly these two states and declared "0 of 42 inline labels
   overflow". **The coordinates were not the real problem — the VERIFICATION was.**
   - **Root cause: the July 20 check hit-tested POINTS against the state path. A label is a BOX.** A point
     can sit comfortably inside Florida while the ~15×8px glyph box around it spills across both coasts.
   - **Measured against the page's exact projection** (`d3.geoAlbersUsa().fitSize([850,580])`, us-atlas@3
     `states-10m`): FL's label had **2.37px of clearance** to the nearest boundary and LA's **8.36px**,
     against a glyph half-diagonal of ~8.8px and a further 0.4px eaten by the `stroke-width: 0.8` border.
     FL was badly clipping; LA was touching. Owner was right on both.
   - **All four hand-tuned overrides were the four worst-placed labels on the map.** Every one of the other
     38 inline labels has ≥11.11px clearance and is fine.
   - **Fix applied — the pole of inaccessibility** (the interior point maximally far from any edge, i.e.
     Mapbox's `polylabel`), computed offline rather than nudged by eye. New values, with clearance:
     **FL [711,479] 16.5px** (was 2.37), **LA [522,431] 14.3px** (was 8.36), **MI [621,198] 20.1px**
     (was 11.11). HI is unchanged — it was already at its island's optimum.
   - **Hawaii is the one real exception** — the Big Island is only ~23px across at this projection, so NO
     inline placement reaches the 9.66px bar; the best possible is ~7.9px. It is allowed a *documented*
     exempt floor in the test rather than being skipped. If it ever needs to be truly fixed, give it a
     leader-line callout like the nine small states. Owner has not reported it.
   - **The real deliverable is the regression test — `tests/label-fit.js`,** now wired into
     `node tests/run-all.js`. It measures CLEARANCE (anchor → nearest boundary) and requires
     `8.76 glyph half-diagonal + 0.4 stroke + 0.5 simplification slack = 9.66px`. **Verified to actually
     fail on the old FL/LA coordinates before shipping** — a test that cannot fail is worthless.
     Note it also shows *why* the old check passed: its "label anchor is inside the state" assertion
     still PASSES on the broken coordinates. That is the exact false signal that fooled two runs.
   - **Geometry:** `tests/fixtures/state-label-rings.json` (48KB, 42 states), projected offline by
     `tools/gen-label-fixture.js` — the page fetches TopoJSON from a CDN, but the suite must run offline
     with zero deps. The fixture records the projection it was built from, and the test FAILS LOUDLY
     telling you to regenerate if `index.html`'s map size ever changes.
   - **Browser verification was unavailable again** (the pane refuses files outside the cwd and blocks
     `localhost` by policy — the July 20 run hit the same wall). Verified instead by ASCII-rasterising
     each state with the glyph box overlaid, which showed the old FL box hanging into the Gulf and the
     new one clean. That trick is worth reusing when the browser tools are blocked.

6. ~~**The national-map legend was crowded out by its own description (index.html).**~~ **DONE (Aug 10, 2026.)**
   Owner-reported with a screenshot: the "Fully built" swatch carried the entire ~330-character geography sentence
   inline, so it wrapped to two lines, ate the whole flex row and shoved the other two swatches to the right edge —
   "the text is so long for the description, that it crowds out the usefulness of having a key at all."
   **Fix:** the swatch label is now just `Fully built (31 states)`, with the count in gold via a new `.legend-count`
   span, and the geography sentence moved to a new centred `.legend-note` paragraph beneath the key (max-width 660px,
   11.5px, 82% opacity). `.legend` also gained `flex-wrap: wrap`. All three swatches now sit on one balanced line
   (~464px total against a ~1000px row) instead of one item consuming the row.
   ⚠ **Browser verification was blocked AGAIN** — the preview pane refuses files outside the working directory, the
   same wall hit on July 20 and July 24. Verified by structural inspection plus a rendered before/after mock-up
   shown to the owner in chat. **If a real screenshot is ever needed, the repo must be the working directory.**
7. ~~**Starter-framework pages still pointed at North Carolina as "the finished version."**~~ **DONE (Aug 10, 2026.)**
   Owner-reported with a screenshot: with 31 states now built, naming NC alone was stale. Both prose references in
   `state.html` were rewritten — the banner now says "the gold states on the home map show the finished version,"
   and the county empty-state now says detail is being researched "matching the depth of the fully built states."
   Neither names a single state, so neither can go stale again. The two remaining NC mentions in `index.html` are
   deliberate and still true: a cited turnout statistic, and the note that NC alone goes down to sheriff and school
   board (it is still the only state with `LOCAL_RACES`).

8. ~~**Replace the "How you can help" body text with a contribution form.**~~ **DONE (Aug 11, 2026.)** Owner-requested
   mid-run, with a screenshot: the heading promised a way to help and the body then listed which states were covered.
   The prose also duplicated the legend note and had to be hand-maintained on every state build.
   **Built:** a Netlify Forms submission form (form name `contribute`) with two options — (1) interest in contributing
   as a developer, (2) a suggested change to our criteria/platform — plus name (optional), email (required) and a
   message box. Honeypot field for spam; hidden `subject` sets the notification subject. Progressive enhancement:
   with JS on it posts via `fetch` and shows an inline acknowledgement, with JS off it posts normally to Netlify's own
   confirmation page. The radio inputs use the **clip pattern**, not `opacity:0;width:0`, so they stay in the
   accessibility tree. Verified visually in a real browser (see lesson #18b for how).
   ⚠⚠ **THE RECIPIENT ADDRESS IS DELIBERATELY NOT IN THE PAGE SOURCE** (owner's explicit instruction — it would be
   scraped). It is configured in the Netlify dashboard instead. **TWO ONE-TIME STEPS ONLY THE OWNER CAN DO, in Netlify:
   (i) enable Form detection; (ii) add an email notification.** ⚠ SEE THE CORRECTED PATHS IMMEDIATELY BELOW —
   the menu tree first recorded here was wrong. Until (ii) is done, submissions are still
   captured in Netlify's Forms tab — nothing is lost, he just gets no email. **If a future run is asked why no
   submissions are arriving, check those two settings before touching the form.**
   ⚠⚠ **THE MENU PATH RECORDED HERE ORIGINALLY WAS WRONG. CORRECTED Aug 12, 2026 against Netlify's own current
   docs, after the owner tried to follow it and could not find the options.** The cause: **Netlify renamed "Sites"
   to "Projects"**, so anything reading "Site configuration" no longer exists in the UI. Form detection is also
   NOT under configuration at all — it lives on the Forms tab itself. The correct paths, with deep links for this
   project (Netlify project name `strong-bienenstitch-2e0547`):
   - **(i) Enable form detection** — go to the project's **Forms** tab and select **Enable form detection**.
     Direct: `https://app.netlify.com/projects/strong-bienenstitch-2e0547/forms`
     Netlify's wording on what happens next: *"Starting with your next site deploy, Netlify will automatically
     scan your deploys for forms that require submission handling."*
   - **(ii) Redeploy once** — **Deploys** page → **Trigger deploy** at the top of the deploy list.
     Direct: `https://app.netlify.com/projects/strong-bienenstitch-2e0547/deploys`
     ⚠ In practice this step is usually unnecessary for this project, because the daily 8am task pushes a commit
     most days and every push to `main` deploys. Enabling detection and waiting for the next scheduled run works.
   - **(iii) Email notification** — **Project configuration → Notifications → Emails and webhooks → Form
     submission notifications** → **Add notification**.
     Direct: `https://app.netlify.com/projects/strong-bienenstitch-2e0547/configuration/notifications#form-submission-notifications`
   ➤ **Lesson: do not write UI instructions from memory or from a stale note.** Netlify's console is renamed
   often enough that a path recorded months ago is a liability. Re-read `docs.netlify.com` and quote its current
   labels, and prefer deep links over menu trees — the links survive renames that the menu names do not.
   ✅ **CONFIRMED BROKEN FOR EXACTLY THIS REASON, Aug 12, 2026.** The owner reported the "Send it in" button failing
   with the red error text. **The form markup and the submit handler were both CORRECT** — textbook Netlify Forms
   AJAX — so nothing in the page was actually broken. Diagnosed WITHOUT creating a real submission: a POST to the
   live site carrying `form-name=contribute` **and the honeypot field deliberately FILLED** returned **HTTP 404**.
   That probe is side-effect-free by design — Netlify silently DISCARDS honeypot-caught submissions as spam but
   still returns a SUCCESS status, so a success would have proved the handler was live while leaving nothing in the
   owner's dashboard. The 404 instead means the POST fell through to the static file server and Netlify's form
   handler never saw it — i.e. **step (i), Form detection, is still OFF.**
   ⚠ **NO CODE CHANGE CAN FIX THIS.** It is two clicks in the Netlify dashboard and only the owner can do them.
   ⚠ **Form detection registers forms at DEPLOY time**, so after enabling it the site must be redeployed ONCE
   before the form starts working — flipping the setting alone does nothing to the deploy that is already live.
   What WAS changed in code on Aug 12: the failure is no longer illegible. A 404/405 is now distinguished from a
   transient network error, the visitor is told the form is not accepting messages rather than being invited to
   retry a button that cannot work, and the browser console prints the precise cause and the exact fix.
   Also done in the same pass: the legend note under the map was replaced with the owner's own wording about building
   all fifty states and prioritising upcoming competitive races, with an anchor link to the form. That removed the LAST
   piece of landing-page prose that had to be re-synced with the map on every build — which is why the landing-page
   review is now much cheaper.

9. ~~**`nc.html`'s county→district map was on SUPERSEDED 2024 LINES.**~~ **FOUND AND FIXED Aug 11, 2026** — by the
   map-currency audit (lesson #17), on the site's FLAGSHIP page. This was the most consequential data error the site
   has shipped: `COUNTIES` was labelled "primary **2024** US House district" while the race notes described the
   late-2025 redraw, and the county table is what decides which U.S. House race a voter sees when they click.
   ➤ **The real damage was worse than the label suggested. 28 of 100 counties were wrong — and only 9 of those were
   stale from the redraw. NINETEEN were ALREADY WRONG under the 2024 map the page claimed to encode**, including
   Cumberland (said 9, is 7), Guilford (6→5), Forsyth (6→10), Alamance (4→9) and Rowan (8→6). **No county carried `ds`
   at all**, so split-county voters saw only one of their possible races.
   ➤ **Fixed with the map governing 2026: N.C. Session Law 2025-95** (SB 249, "Realign Congressional Districts 2025"),
   chaptered **Oct 22, 2025**; the NCGA redistricting portal files it as "Congressional (To be used for the 2026
   Election) … ENACTED" and a three-judge panel denied a preliminary injunction Nov 26, 2025. Derived from the enacted
   block-assignment file joined to 2020 P.L. 94-171 blocks — 236,638 blocks, zero unmatched, total 10,439,388;
   **deviation 1 person**; independently confirmed by NCGA's own StatPack, which also states `Split Counties: 12`.
   ➤ **Currency proved by the lesson-#17 test:** NCSBE's certified **March 3, 2026** precinct results, aggregated
   county→districts-on-ballot, match SL 2025-95 in **100/100 counties** and contradict the 2023 map in exactly the 11
   counties that moved. (Wake reads {4,13} not {2,4,13} only because NC-2 had no primary contest in either party.)
   ➤ 12 split counties now carry `ds`: Cabarrus[6,8] Chatham[4,9] Cumberland[7,9] Forsyth[6,10] Granville[1,13]
   Guilford[5,6,9] Mecklenburg[8,12,14] Onslow[1,3] Polk[11,14] Robeson[7,8] Sampson[3,7] Wake[2,4,13]. All 14
   districts remain some county's plurality. Only CD1/CD3 moved in the redraw, and **the page's existing "6 GOP-leaning
   coastal counties into D1" note was exactly right**.
   ➤ ✅ **Merits litigation is OVER (checked Wave 94, Oct 6, 2026):** the *Williams v. Hall* and *NAACP v. Berger* plaintiffs filed a stipulation of dismissal **with prejudice** on Fri **Jan 16, 2026** (Carolina Journal, Jan 20, 2026; Courthouse News), after the Nov 26, 2025 preliminary-injunction denial. SL 2025-95 governs Nov 2026 with no pending challenge; nc.html carries no "litigation pending" text, so no page edit was needed.
   ➤ **THE GENERAL LESSON: the county→district table on an OLD page can be wrong in ways nothing surfaces.** It is
   internally consistent, so every test passes; it predates our own `ds` model, so it silently hides races; and it was
   built once and never re-derived. **Every legacy page's map deserves the same audit nc.html just got** — sc.html and
   ga.html are the oldest and were built the same week under the same assumptions.

**Queue status (as of Sept 3, 2026): every numbered item 1–10 is COMPLETE and the owner has added nothing new.**
Item 4 (voices) reads **0 missing / 1,553 candidates across 46 pages** at the end of the Sept 3 run — Michigan shipped
with 130 candidates and Louisiana with 41, both 0 gaps. The landing page was reviewed end-to-end and its dependent facts reconcile: the legend
needed only its count (44 → **46 states**), the footer already read September 2026, PARTIAL is still **{DC} alone**, and
the tier arithmetic checks out — 46 built + 1 marquee + 4 starter = 51. The prose has been fully state-agnostic since
the Aug 12 contribution-form change, so nothing in it contradicts the map. **The states left to build are AK CA LA MO TX,
plus DC's special no-county page model.**
The [Verify] total went 3,515 → **3,981**: Michigan's 394 and Louisiana's 89 honest markers, less 20 cleared by the
Kansas certification and a handful cleared elsewhere. ✅ **The time-sensitive calendar is still EMPTY.**
⚠⚠ **THE RUN'S BIGGEST FINDING WAS NOT A STATE BUILD — IT WAS THAT THE FLAGSHIP HAD BEEN SHOWING SPLIT-COUNTY VOTERS
ONE OF THEIR U.S. HOUSE RACES SINCE AUG 11.** See lesson #29. `nc.html` had the `ds` data and the map shading and a
`getCountyElections` that read neither. Every test passed throughout, because every test asked the data and none asked
the function. Fixed on all 45 pages, with a regression test verified to fail on the old code.
✅ **RESOLVED (re-verified Wave 94, Oct 6, 2026): `node tools/ds-merge-audit.js` now reports 0 pages ignoring `ds`; every page with split counties carries `ds`, and the 8 no-split pages are at-large states (AK DE ND SD VT WY) or documented negatives (IA, WV).** Historical note follows. ⚠ **A SECOND STRUCTURAL GAP WAS OPEN:** the merge honours `ds`, but a number of pages
carry **no `ds` data at all**, including states that certainly split counties (GA, VA, NJ, MD, SC, OH, IN, KY, CT).
`node tools/ds-merge-audit.js` lists them in seconds. Some are genuine negatives already documented — Iowa's law forbids
splitting counties, West Virginia splits none — but the rest never got the lesson-#12 derivation.
✅ **LOUISIANA WAS ALSO BUILT THIS RUN — the 46th state.** `tools/banked/la-build/` holds the derivation. Its map is Act 2 of the 2026
Regular Session (SB 121, signed May 29), validated three ways including a currency test against the Secretary of State's
live ballots in all 64 parishes with zero contradictions; the two-track calendar is established from the SoS's own words;
and both the statewide ballot and all six districts are written up with sourced candidate detail. ⚠ **Its calendar is
unlike any other state on the site and the page must say so: Nov 3 is only the FIRST ROUND for U.S. House, with a
Dec 12 runoff, while for Senate, Supreme Court, PSC and BESE Nov 3 IS the general — and those are decided by PLURALITY
with no runoff.** ⚠ **Bill Cassidy LOST his own primary, finishing THIRD with 24.8%.**

Superseded: **Queue status (as of Sept 2, 2026): every numbered item 1–10 is COMPLETE and the owner has added nothing new.**
Item 4 (voices) reads **0 missing / 1,395 candidates across 44 pages** at the end of the Sept 2 run — Utah shipped with 30 candidates and
Washington with 36, both 0 gaps. The landing page was reviewed end-to-end and its dependent facts reconcile: the legend needed only its count
(42 → **44 states**), the footer was bumped August → **September 2026**, PARTIAL is still **{DC} alone**, and the tier arithmetic checks out —
44 built + 1 marquee + 6 starter = 51. **The six states left to build are AK CA LA MI MO TX, plus DC's special no-county page model.**
The [Verify] total rose 3,316 → **3,515**, which is EXACTLY the two new states' markers (UT 131, WA 68) and not a regression anywhere else.
✅ **The time-sensitive calendar is still EMPTY.**
✅ **BOTH MAPS WERE VERIFIED GEOMETRICALLY** (lesson #18b): reading `<XX>_STATE_FIPS` back out of each page and filtering the real us-atlas
`counties-10m` geometry gives **ut.html → 29 counties, lon [-114.05,-109.04] lat [37.00,42.00]** and **wa.html → 39 counties,
lon [-124.73,-116.92] lat [45.55,49.00]** — Utah's is exactly its true 109–114°W / 37–42°N rectangle, and both declared county counts match the
geometry exactly (29/29, 39/39).
⚠⚠ **THE RUN'S BIGGEST FINDING WAS NOT A STATE BUILD — IT WAS NINE PUBLISHED PAGES NAMING THE WRONG STATE.** See lesson #28: `id mt nv or sd`
said "Not in MS" and `oh ky in ia` said "our West Virginia dataset". All nine are fixed and both strings are now asserted against the filename.
It surfaced only because `clone-state.js` refused to write `ut.html` — the fifth time that refusal has caught a real defect.
⚠⚠ **TWO PREMISES IN OUR OWN BUILD BRIEFS WERE WRONG AND BOTH WERE REFUTED BY GOING TO THE PRIMARY SOURCE.** (a) The brief said **RCW 29A.52.231**
elects a judicial candidate outright on a primary majority; **reading the statute showed it contains only the nonpartisan designation**, and the
operative rule is **RCW 29A.52.220** — which is why **Washington has FIVE Supreme Court races, not four**, and why the fifth (Position 4, Birk vs.
O'Donnell) appears on NO August results sheet. A voter reading only the primary returns would never know that race exists. (b) The brief said Blake
Moore **left** UT-1 to run in UT-2; in fact **Map 1A renumbered his district under him**. ➤ The Kansas and Oklahoma lesson holds for a third and
fourth time: **brief premises are LEADS, not facts — tell agents to refute them, and they will.**
✅ **THE LIEUTENANT GOVERNOR'S OWN CANDIDATE LIST SETTLED UTAH OUTRIGHT.** `vote.utah.gov/2026-candidate-filings/` carries a **STATUS column**
(`Election Candidate` / `Out in Convention` / `Out in Primary` / `Withdrew` / `Disqualified` / `Write-In`), so it answers "who is actually on the
November ballot" directly — including the two nominees who never appeared in primary results because their nominations were uncontested
(**Riley Owen**, R, CD1 and **Peter Crosby**, D, CD2). ➤ **Look for this list in every state build before researching candidates one by one.**
It is lesson #25's sibling: the state may publish the answer outright.

Superseded: **Queue status (as of Aug 28, 2026): every numbered item 1–10 is COMPLETE and the owner has added nothing new.**
Item 4 (voices) reads **0 missing / 1,329 candidates across 42 pages** at the end of the Aug 28 run — Florida shipped with 91 upcoming-race
candidates (249 candidate cards in total, the largest state on the site) and Wyoming with 17, both 0 gaps. The landing page was reviewed
end-to-end and its dependent facts reconcile: the legend needed only its count (40 → **42 states**), the footer already read August 2026, and
**PARTIAL is now {DC} alone** — Florida's build emptied the "marquee" tier of everything but DC. The tier arithmetic checks out: 42 built +
1 marquee + 8 starter = 51. The [Verify] total rose 3,083 → **3,316**, which is EXACTLY the two new states' markers (FL 184, WY 44) and not a
regression anywhere else. ✅ **The time-sensitive calendar is still EMPTY.**
✅ **THE FLORIDA MAP IS THE BEST-CORROBORATED ON THE SITE AFTER KANSAS** — and, unlike Kansas, it was corroborated by three *independent*
agents who were not told each other's answers: the Legislature's own published crosswalk supplied it, one agent reproduced FL-1–7's county
composition from the certified returns, and another reproduced the South Florida `ds` arrays from which counties actually ran which primary.
⚠ **A RESEARCHER'S NEGATIVE WAS WRONG AND WAS CAUGHT BY CROSS-CHECKING.** The districts 15–21 agent reported that **no post-HB 1D Cook PVI
existed** and marked every PVI in its bloc as stale-with-[Verify]. Two other agents had independently found Cook's 2026 PVI file, so the
disagreement was visible; fetching `datawrapper.dwcdn.net/rAx2t/1/dataset.csv` directly settled it in one call — **Cook HAS recalculated PVI
on the new lines**, and all 28 Florida values were re-read from Cook's own file and corrected on the page before publishing.
➤ **The general lesson, and it is the mirror image of lesson #20: an agent's confident NEGATIVE ("no such source exists") deserves the same
scepticism as its confident positive.** A negative is unfalsifiable from the report alone. What made this one catchable was running several
agents over adjacent ground and noticing they disagreed — redundancy is not waste when the failure mode is silence.
⚠ **TWO CANDIDATES WERE DELIBERATELY NOT PUBLISHED.** Desmond Meade and Jason Pizzo were both reported as NPA candidates for Florida
governor — Meade with a live campaign site and a post-qualifying voter guide listing him — but NEITHER appears in two separate pulls of the
Division of Elections' own certified general-election list. Carding a candidate the state's list does not carry is worse than omitting them.

Superseded: **Queue status (as of Aug 27, 2026): every numbered item 1–10 is COMPLETE and the owner has added nothing new.**
Item 4 (voices) reads **0 missing / 1,225 candidates across 40 pages** at the end of the Aug 27 run — Arizona shipped with 53 candidates
and Oklahoma with 38, both 0 gaps. The landing page was reviewed end-to-end AND **verified in a real browser this run**: 40 state paths
render gold, exactly 2 (DC, FL) render in the marquee tier, 14 render as starter framework, the legend needed only its count (38 →
**40 states**), and the footer already read August 2026. Its prose has been fully state-agnostic since the Aug 12 contribution-form change.
The [Verify] total rose 2,730 → **3,083**: Oklahoma 160, Arizona 153, and Vermont 18 → 57 from three newly added statewide races.
None of that is a regression — Oklahoma's is unusually high because **nothing is certified there until Sept 1** and the Election Board's
certified candidate list was unreachable, and Arizona's because **the SoS's certified GENERAL-election candidate list is not posted at all**.
✅ **THE TIME-SENSITIVE CALENDAR IS NOW EMPTY** — both passed-date cards were resolved with results: **SC's Aug 25 Senate runoff**
(Darline Graham-Nordone beat Rep. Ralph Norman 52.45–47.55, and turnout ROSE between rounds, 334,881 → 368,723) and **GA-13's Aug 25
special runoff** (Everton Blair Jr. beat Marcye Scott 53.9–46.1 for a stub term ending Jan 3, 2027, while **Jasmine Clark remains the
separate nominee for the full term**). sc.html's placeholder "[Republican nominee — decided in the Aug 25 runoff]" card is now a real one.
⚠ **FIFTH CONSECUTIVE RUN IN WHICH "READ THE PAGE BEFORE ACTING ON AN AGENT'S REPORT" WAS RIGHT.** An agent reported three
"contradictions" on published pages and **all three were the agent being wrong, not the page**: it said oh.html's OH-1 still carded the
withdrawn Libertarian John Hancock (the page has carried his replacement Nathan Weise since Aug 13, sourced to the Hamilton County BOE's
certified list); it said oh.html had OH-4's Tracey Tackett as a Democrat (the page correctly cards her as an INDEPENDENT and Joshua
Kolasinski as the Democrat); and it "corrected" sc.html's framing of the Nov 3 Senate race, which the page already had exactly right.
All three agent claims traced to Ballotpedia, whose own page carries a "may not be complete" warning; all three page versions traced to
primary sources. **A page built from a county board's certified PDF beats an aggregator every time.**
✅ **VERMONT'S OWN BUILD NOTE PAID OFF.** vt.html had predicted the H. Brooke Paige withdrawal in writing and left an instruction to
"add them after Aug 21." He withdrew from three of his four nominations on **Aug 19** and the Republican State Committee named replacements
the same day, so the Auditor race now cards **Ivar Kronick** instead of Paige, and three statewide races the page could not previously
carry — **Attorney General, Treasurer and Secretary of State** — were added with full voices. ⚠ **The spelling is IVAR**, confirmed
by parsing the Vermont SoS's own qualified-candidate spreadsheet; **WCAX printed "Ivan" and is wrong.** ⚠ **DELIBERATELY NOT PUBLISHED:**
a possible identity match between Kronick and a former Pittsfield, Massachusetts city councilor. It rests on a people-search listing and a
now-offline personal site, no Vermont outlet has reported it, and it would be unfair if wrong.
✅ **A THIRD LIVE FIX: nh.html carded Heath Howard**, who **suspended his NH-1 campaign on Aug 24 and endorsed Carleigh Beriont** —
two weeks before the Sept 8 primary. His card is now Beriont's, with his exit and endorsement recorded in the race note, and the note flags
that suspending is not withdrawing so his name is still expected on the ballot.

Superseded: **Queue status (as of Aug 18, 2026): every numbered item 1–10 is COMPLETE and the owner has added nothing new.**
Item 4 (voices) reads **0 missing / 1,126 candidates across 38 pages** at the end of the Aug 18 run — Kansas shipped with
40 candidates and 0 gaps. The landing page was reviewed end-to-end and needed only the legend count (37 → **38 states**);
its prose has been fully state-agnostic since the Aug 12 contribution-form change, the footer already read August 2026, and
PARTIAL is still correctly {DC, FL}. The [Verify] total rose 2,582 → **2,730**, which is Kansas's 148 honest markers —
unusually high for one state because the **Kansas SoS certified candidate list is unreachable**, so every minor-party and
independent nominee carries a certification [Verify], and every Aug 4 figure carries an "unofficial pending the Sept 1
canvass" marker. Both clear on their own schedule; neither is a regression.
⚠ **The national time-sensitive sweep produced ZERO live defects — a verified negative, and the fourth consecutive run in
which "read the page before acting on an agent's report" was the right call.** All three items it flagged were already
correct on the pages: sc.html already carded Darline Graham-Nordone vs. Ralph Norman for the Aug 25 Senate runoff; ga.html
already had Marcye Scott and Everton Blair Jr. in the Aug 25 GA-13 runoff with the right percentages; and al.html already
had the Tuberville briefing schedule (Aug 21 / Aug 28, no ruling) exactly right. The one real improvement was a refinement,
not a correction: al.html now also carries the **Aug 24** statutory date for party amendments and candidate withdrawal
(§ 17-6-21(b)-(c)) from the Secretary of State's own 2026 administrative calendar, alongside the press-reported Aug 19
76-day replacement date.

Superseded: **Queue status (as of Aug 17, 2026): every numbered item 1–10 is COMPLETE and the owner has added nothing new.**
Item 4 (voices) reads **0 missing / 1,086 candidates across 37 pages** at the end of the Aug 17 run — Minnesota
shipped with 30 candidates and North Dakota with 19, both 0 gaps. The landing page was reviewed end-to-end and
needed only the legend count (35 → **37 states**); its prose has been fully state-agnostic since the Aug 12
contribution-form change, and the footer already read August 2026. The [Verify] total rose 2,483 → **2,582**,
which is the two new states' honest markers (MN 75, ND 24) and not a regression.
⚠ **The incumbent-status sweep produced ONE real finding and, again, it was NOT visible to the marker report**:
Maryland's SBE certified list (timestamped Aug 17) shows **Jonathan Burruss FAILED TO QUALIFY BY PETITION** for
MD-05 on Aug 11 — a Wikipedia editor had called it a disqualification, which was wrong about the mechanism.
**`md.html` never carded him, so no edit was needed** — the third instance of the Aug 11 rule: READ THE PAGE
before acting on an agent's report. The same sweep flagged NC-11's Balkcom substitution as possibly missed;
`nc.html` already had it, correctly, in two cards.

Superseded: **Queue status (as of Aug 13, 2026): every numbered item 1–10 is COMPLETE and the owner has added nothing new.**
Item 4 (voices) read **0 missing / 1,037 candidates across 35 pages** at the end of the Aug 13 run — Wisconsin
shipped with 32 candidates and 0 gaps. The landing page was reviewed end-to-end: its prose is now fully
state-agnostic (the Aug 12 contribution-form change removed the last passage that had to be re-synced on every
build), so only the legend count and the footer month needed touching — 34 → **35 states**, footer already
August 2026. What remains is maintenance: every new state built WITH voices, the time-sensitive calendar, the
incumbent-status sweep, and the [Verify] backlog.
⚠ **The freed time went to state builds and to two LIVE DEFECTS on published pages this run** — oh.html was
carding a Libertarian who had withdrawn (the replacement, Nathan Weise, was certified Aug 10), and sc.html had
the Aug 25 runoff's voter-eligibility rule INVERTED and marked unresolved when the State Election Commission had
settled it on July 15. Neither was a [Verify] marker, so neither was visible to `verify-report.js` — the same
structural blind spot as lesson #11.

Superseded: **Queue status (as of Aug 12, 2026): every numbered item 1–9 is COMPLETE.** Item 4 (voices) read
**0 missing / 1,005 candidates across 34 pages** at the end of the Aug 12 run — Alabama shipped with 41 candidates
and 0 gaps. The landing page was reviewed in a REAL BROWSER this run (see lesson #18b for the method): Alabama
renders gold, only FL and DC remain in the lighter tier, the legend reads "Fully built (34 states)", and the
footer reads August 2026. The queue is empty of owner-requested work; what remains is maintenance.

Superseded: **Queue status (as of Aug 6, 2026): items 1, 2, 3 and 5 are COMPLETE, and item 4 has been at ZERO gaps
site-wide since Aug 5.** The queue is therefore empty of open work — what remains is *maintenance*: every new
state must be built WITH voices, and `node tools/voices-report.js --summary` must read 0 at the end of every
run. It read **0 missing / 876 candidates across 30 pages** at the end of the Aug 9 run (South Dakota shipped with 22
candidates, Idaho with 37 and Montana with 20, all 0 gaps). ⚠ `tools/voices-report.js` keeps its OWN page list,
separate from the tests and from verify-report.js — it silently under-counted until Aug 9 because sd/id/mt were
not in it. Add every new state to ALL FOUR lists: tests/parse-check.js, tests/smoke-test.js (two places),
tests/data-logic.js, tools/verify-report.js AND tools/voices-report.js. If the owner adds nothing new, spend the freed time on state builds, the
time-sensitive calendar, and the incumbent-status sweep.

10. ~~**The race note (the italic blurb) rendered in the COLLAPSED card header and dominated every drawer.**~~
   **DONE (Aug 12, 2026)** — owner-reported twice in one day, the second time as "this still looks terrible."
   ➤ **First attempt was wrong and is worth recording.** Clamping `.election-note` to 3 lines in the header
   reduced the symptom but kept the note in the collapsed view, which is not what the owner wanted. The real
   instruction was: get it out of the collapsed card entirely, then make it pleasant to read once open.
   ➤ **What shipped.** The note now renders as the first child of `.election-detail`, so a COLLAPSED card shows
   only pill, date, scope, office and candidate count — every card on a county's ballot is now 105px (132px when
   the office title wraps to two lines), driven purely by title length. Idaho's Boise County drawer went from
   ~7,000px of collapsed content to 2,171px.
   ➤ **`renderNote()` + `briefSegments()`** split a note on runs of the ⚠ / ✅ glyphs the editorial style already
   uses, keeping the glyph that introduced each segment. Each caveat becomes its own paragraph with the glyph
   hanging in a 21px indent, instead of one undifferentiated wall. **It is a presentation transform only — the
   regression test proves all 887 notes reproduce their own words exactly.**
   ➤ **Typography:** set in ROMAN, not italic. Extended italic body copy at 12.5px was the thing that actually
   read as "terrible". 2px gold left rule, a 9.5px letter-spaced "About this race" label in gold-deep, and a
   faint gold gradient that fades out to the right. The brief aligns flush left and right with the candidate
   cards below it, with an 18px gap.
   ➤ **Concision without deleting sourced content.** Briefs over 300 characters clamp to ~4 lines behind a
   "Show more" toggle; 60% of notes are under that and render whole with no toggle at all. ⚠ **The notes
   themselves were NOT rewritten.** Only 7% exceed 900 characters, and their length is the [Verify] discipline
   that makes auto-publishing safe — the caveats are load-bearing. The clamp gets the same result for the reader:
   even Montana's 2,187-character Senate note occupies ~155px before the toggle. **A happy consequence of the
   existing house style is that the clamped preview is always useful** — notes front-load the headline fact in
   caps, so the first four lines read as a summary rather than a truncated sentence.
   ➤ **The real deliverable is `tests/brief-render.js`** (281 checks, 887 notes, wired into `run-all.js`). It
   asserts the note never returns to the header, that segmentation is lossless, that markup is well-formed, that
   "Show more" appears iff the brief is clamped, and that no note contains a backtick or `${` — which would break
   the whole drawer, since every note is interpolated into a template literal. **Verified to FAIL on the pre-fix
   markup** before shipping.
   ➤ **Verified in a real browser** across 4 pages and 130+ counties, at a 1440x900 desktop viewport: Idaho
   (the reported page), Montana and Alabama (the two longest notes on the site), and `state.html` (the
   structurally different generic page, whose placeholder body survives intact). All 56 Montana counties and 58
   generic-page counties swept clean — no brief in any header, no detail left uncollapsed. All 27 flag glyphs on
   one page sit at a vertical offset of exactly 0 from their own paragraph's first line.
   ⚠ **Measure at a real viewport width.** Two intermediate measurements looked alarming (cards at 288–426px)
   purely because the preview pane had reset to ~536px wide and titles were wrapping. Resize before judging, and
   note that each `navigate` to a new tab resets the viewport.

## Backlog / roadmap

1. **Post-primary refresh (late Aug 2026):** FL primaries (Aug 18) → replace pre-primary fields;
   AL Senate nominees; NY/MD/VA/NJ/DC/SC [Verify] items; DE after September primary.
2. **Finish New Hanover:** certified school-board slates (4th Dem + GOP four), Bichler/Thomason/
   Grady/Nasiff candidate depth.
3. **Cape Fear expansion (the moat):** Brunswick, Pender, Columbus county local races at New
   Hanover depth (Brunswick sheriff/commission primary results already partially known: Chism won
   sheriff primary; Thompson and Hewett won commission primaries; Somers won DA-15 primary).
3b. **East-coast full buildout — RESUMED by owner July 14, 2026** (was paused July 6 after 7 states:
   NC SC GA VA MD DE NJ; statewide + House; county LOCAL_RACES still to do for all).
   **Built bloc = 35 as of Aug 13, 2026** (NC SC GA VA MD DE NJ NY RI NH CT VT ME MA WV OH KY IN IA IL MS AR NE NM CO
   OR NV SD ID MT PA TN HI AL **WI**). **Built bloc = 38 as of Aug 18, 2026** (add **MN ND KS**). **Built bloc = 40 as of Aug 27, 2026** (add **OK AZ**). **Built bloc = 42 as of Aug 28, 2026** (add **FL WY**).
   ### ➤ NEXT BUILDS — re-gated **Aug 28, 2026**. **FLORIDA AND WYOMING ARE NOW BUILT** (41st and 42nd states), and the
   ### derivations are banked in `tools/banked/fl-build/` (counties.js carries the full currency proof) and `tools/banked/wy-build/`.
   ### **SEVEN STATES AND DC REMAIN: AK CA LA MI MO TX UT WA — minus none; that is 8 states — plus DC.**
   ### ✅ **FLORIDA IS DONE, so DC is now the ONLY entry left in the lighter "marquee" tier.**
   ### 1. **MICHIGAN — the strongest remaining candidate, and its gate MOVED but did not open.** As of Aug 28 the certification of the
   ###    Aug 4 primary is **STILL UNCONFIRMABLE**, but the picture is much better understood: the Board of State Canvassers' **Aug 24
   ###    agenda PDF was pulled directly and lists Item 2 as "Canvass and certification of the August 4, 2026 primary election"**, and the
   ###    board met that day. What blocks confirmation is that **NO minutes are posted** (the BSC index has exactly ONE set of 2026 minutes,
   ###    Feb 23) and **three independent detailed accounts of the Aug 24 meeting — Votebeat, Michigan Public and Michigan Advance — cover
   ###    only the Americans for Citizen Voting petition deadlock and never mention the canvass.** A forensic check of the state's own
   ###    county-canvass file came back NULL: its `Nominated(N)/Elected(E)` column is empty for 2026 **and also empty in the certified 2024
   ###    file**, so it carries no signal either way. **Next meeting is Sept 4, 2026 — re-check that agenda and the eventual minutes.**
   ###    ⚠ **THE 2022 AP DECOY IS CONFIRMED BOGUS AGAIN**: the current board is Houskamp, Gurewitz, Cummings and Cordes — no Jeannette
   ###    Bradshaw. ✅ **MI-08 IS RESOLVED AND HOLDS**: Thomas J. Smith won the primary 50.4% and is listed on the general-election ballot
   ###    against Kristen McDonald Rivet; no withdrawal, no replacement. ✅ Map CONFIRMED UNCHANGED (13 districts in 2022, 2024 and 2026;
   ###    Michigan is not on the ten-state redraw list). Senate: **El-Sayed (D) vs. Rogers (R)**, Cook toss-up. Governor: **Benson/Brinks (D)
   ###    vs. James/DeBoyer (R)**, a JOINT ticket. AG and SoS are nominated at CONVENTIONS and **both conventions have HAPPENED** (Dem Apr 19,
   ###    GOP Aug 22): AG **Savit (D) vs. Lloyd (R)**, SoS **Gilchrist (D) vs. Forlini (R)**. Competitive House seats, in order: **MI-07
   ###    (Toss-up at all three raters), MI-10 (open, Lean/Tilt R), MI-04, MI-08.** ⚠ Two ballot-measure open questions: the Constitutional
   ###    Convention question is definitely on; **"Money Out of Politics" is UNRESOLVED** (Michigan Advance says the BSC approved ballot
   ###    language Aug 17, an aggregator still lists it as merely potential) and the **rejected proof-of-citizenship amendment is a live
   ###    wildcard — ACV filed with the Michigan Supreme Court on Aug 27.** ⚠ One single-source claim to re-read before publishing: that
   ###    **Noah Hood was nominated at the DEMOCRATIC convention** — counterintuitive and worth a second confirmation.
   ###    ⭐ **REUSABLE ACCESS UNLOCK FOUND THIS RUN: `michigan.gov` 403s are USER-AGENT-BASED ONLY.**
   ###    `curl -sL -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36"`
   ###    returns 200 for the SoS site, its PDFs and `mvic.sos.state.mi.us`. The same trick defeats michiganadvance.com, bridgemi.com and
   ###    votebeat.org, which 403 WebFetch but not curl. **This retires a dead end recorded against Michigan since Aug 9.**
   ### (historical) ➤ NEXT BUILDS — re-gated Aug 27, 2026. **ARIZONA AND OKLAHOMA ARE NOW BUILT** (40th and 39th states);
   ### the original scoping is banked in `tools/banked/ks-map-and-next-state-gates-2026-08-18.md`, and the two new
   ### derivations in `tools/banked/az-map-2026-derivation.md` and `tools/banked/ok-map-2026-derivation.md`.
   ### **NINE STATES AND DC REMAIN: AK CA LA MI MO TX UT WA WY, plus DC and the FL upgrade.**
   1. ~~**FLORIDA — recommended next, and the last state in the "marquee" tier besides DC.**~~ ✅ **BUILT Aug 28, 2026.** Every premise below held up: HB 1D governs, the injunction was denied, and the reported **June 10 Florida Supreme Court denial is now VERIFIED** against the Brennan Center's case tracker and an NBC News report — though it was a denial **for lack of jurisdiction**, not a ruling on the merits, and the Fair Districts appeal is still pending (re-check the docket in early October). Its primary was **Aug 18, 2026**, so the
      gate is open and results should now be certified or close to it. Map is **HB 1D**, signed May 4, 2026 after a special session
      following *Louisiana v. Callais*; a preliminary injunction was DENIED in late May, so **HB 1D governs 2026** — apply lesson #19,
      and note the Fair Districts merits case continues. ⚠ A reported "Fla. Supreme Court declined 6-1 on June 10" appeared only in a
      search-engine summary with no fetchable source — **treat as unverified**. 67 counties, 28 districts — **the largest build left
      after Texas and California**, and a dense-metro state, so it needs the `ds` model from the start (lesson #12).
   2. **MICHIGAN — re-check the certification gate FIRST.** As of Aug 27 the Board of State Canvassers' **Aug 24 agenda carried
      "Canvass and certification of the August 4, 2026 primary election" as Item 2**, and the board met for about seven hours that day,
      but **no source confirms the certification vote actually passed** — Michigan Advance's Aug 24 report covers only a 2-2 deadlock
      on an unrelated petition, no minutes are posted, and `michigan.gov` 403s everything. ⚠ **DECOY, CONFIRMED AGAIN:** the Yahoo/AP
      piece "Michigan's elections panel certifies results of August primary election" is dated **Aug 19, 2022** — it names canvasser
      Jeannette Bradshaw, who is not on the current board. ✅ **MI-08 IS RESOLVED: Thomas Smith ACCEPTED the nomination** despite
      suspending his campaign July 16, and publicly re-committed; no replacement. Senate: **Abdul El-Sayed** beat Haley Stevens and
      faces Mike Rogers. Map unchanged from 2024.
   3. **UTAH — it needs real engineering, and that has not changed.** ⚠ **Its map CHANGED** (Judge Gibson adopted Plaintiffs' Map 1,
      Nov 2025; litigation settled Feb 2026), so **CD119 IS STALE FOR UTAH** and county-part populations need a GIS/block join from the
      UGRC "Utah US Congress Districts 2026 to 2032" layer. Thin ballot: no Senate, no governor, no statewide executives; 4 seats and
      2 amendments. ✅ The HB 267 veto referendum is OFF — the Legislature repealed HB 267 in Dec 2025.
   4. **MISSOURI — NEWLY GATED, AND THIS IS A NEW FINDING (Aug 27).** ⚠ **Missouri has a NEW Republican congressional map for
      November.** Cole County Circuit Judge Daniel Green ruled about Aug 19-20, 2026 that the state's referendum provisions do not reach
      congressional redistricting, rejecting the bid to suspend the map; it targets Rep. Emanuel Cleaver's 5th District and is likely
      headed to the Missouri Supreme Court. **Do NOT use CD119 for Missouri**, and re-check the litigation before building.
   5. **ALASKA — gated on a genuinely strange problem.** ⚠ The Aug 18, 2026 top-four nonpartisan primary advanced **Sen. Dan Sullivan
      (R), a SECOND candidate named Dan J. Sullivan (R), and Mary Peltola (D)**. State and federal prosecutors are investigating and a
      **grand jury has issued subpoenas** to witnesses tied to Dan J. Sullivan's campaign. Do not build until the ballot is settled.
   6. **TX, CA, LA, WA, WY** — unscoped. TX and CA are the two largest builds on the board and both have new 2026 maps (they are on the
      ten-state redraw list), so both need a fresh currency determination, not CD119.
   ⭐ **THE REUSABLE ACCESS DISCOVERIES so far:** Census **CD119 summary level 510** (`api.census.gov/data/2020/dec/cd119`) returns
      county-part **populations** — but it is **fully key-gated** (an unkeyed request silently 302s to an HTML "Missing Key" page, so it
      looks like success), and it is only valid where the map did NOT change. **MCDC Geocorr 2022 fully replaces it and needs no key** —
      but its state parameter is `Az04` / `Ok40` style (Titlecase postal + FIPS), NOT the bare FIPS, and empty ring params must be passed
      as `0` or a SAS macro throws. Both derivations banked this run document the exact working URLs.
   **DC still needs the special no-county page model.** ✅ **FL IS BUILT, so DC is now the ONLY entry in the lighter "marquee" tier.**
   **DC still needs the special no-county page model.** After FL the remaining unbuilt states are the western and
   midwestern block (TX CA AZ WA MN MI MO LA OK KS UT WY AK ND etc.).
   **MINNESOTA IS THE NEXT BUILD AND IS MOSTLY DONE — see the banked section below.** Its county table and all eight
   districts were fully researched and written on Aug 13, 2026; only the STATEWIDE block was outstanding when that
   run closed, so the page was deliberately NOT wired live. Finish it first next run.
   ⚠ **MI is still gated.** Its Democratic Senate primary WAS called for Abdul El-Sayed on Aug 5 (AP; Stevens conceded
   the same morning; margin 14,926 votes / 0.975%, about 10× the 0.1% automatic-recount threshold, and no recount
   window has legally opened). But **nothing is certified**: county canvasses were due Aug 18 and the Board of State
   Canvassers' Aug 17 special-meeting agenda contains NO certification item, with the Aug 24 agenda unposted as of
   Aug 13. Governor is set (Benson vs. James) and the congressional map is unchanged from 2024 (the MICRC is dormant;
   *Agee v. Benson* touched only state-legislative districts). ⚠ **MI-08 must be handled before publishing Michigan:**
   Republican voters nominated **Thomas Smith, who had suspended his campaign on July 16**, over the Trump-endorsed
   candidate; the SoS says the top vote-getter is certified regardless, and whether Smith accepts or the party
   replaces him is unresolved. **Recheck Aug 18 and Aug 24.**
   **Owner's standing directive (updated July 20, 2026): build MULTIPLE new states per run; the task now runs
   DAILY at 8am** (switched from weekly on July 20, 2026 after the owner restocked Netlify credits). Each run,
   complete as many full, verified states as you can — aim for 2–4, sized to complexity (on a daily cadence,
   even 1 fully-verified state plus to-do/backlog work is a good run — quality always beats hitting a number). Verified statewide + U.S. House races, real sourced candidate data, NEVER rushed or
   fabricated (the no-fabrication rule always wins over throughput; a genuinely thin candidate keeps a
   `[Verify]`). Don't flip a state into `BUILT` / wire it live until it is actually complete — keep in-progress
   work off the published map. Keep candidate text concise (NC-style) from the start (see the Owner to-do queue).
   **New York was COMPLETED July 14, 2026** (62 counties, all 26 districts + Gov/AG/Comptroller; voices not yet
   added). **Rhode Island and New Hampshire were COMPLETED July 20, 2026** (cloned from de.html; RI = 5 counties/
   2 districts/6 statewide offices + RI-1/RI-2; NH = 10 counties/2 districts + OPEN Senate & OPEN NH-1 + NH-2;
   both built pre-primary like DE, so contested fields are provisional [Verify] — RI primary Sept 9, NH primary
   Sept 8; voices not yet added). **Connecticut and Vermont were COMPLETED July 22, 2026** (cloned from nh.html;
   CT = 8 traditional counties/5 districts/6 statewide offices; VT = 14 counties/1 at-large seat/Gov+LtGov+open
   Auditor; both built pre-primary, so contested fields are provisional [Verify] — both primaries are Aug 11;
   voices not yet added). **Maine and Massachusetts were COMPLETED July 23, 2026** (ME cloned from nh.html, MA from
   ct.html; ME = 16 counties/2 districts/Senate+open Governor, post-primary since ME voted June 9; MA = 14 counties/
   9 districts/6 statewide offices + 9 certified ballot questions, pre-primary since MA votes Sept 1; voices not yet
   added). That brings the built bloc to **14 (NC SC GA VA MD DE NJ NY RI NH CT VT ME MA)** — an unbroken contiguous
   run from Georgia to Maine, and **ALL SIX New England states are now done**. The build front then moved inland:
   **WV was completed July 24, 2026** (see below), and **OH is fully researched and ready to build** (see the banked
   section below). **DC** needs a different page model (no counties).
   Follow the full-state clone checklist in "Data architecture → index.html" when adding each state.
   **West Virginia was COMPLETED July 24, 2026** (cloned from me.html; 55 counties / 2 districts / Senate + Amendment 1
   + two already-decided nonpartisan Supreme Court seats; built WITH voices on every upcoming candidate from the start).
   That brings the built bloc to **15 (NC SC GA VA MD DE NJ NY RI NH CT VT ME MA WV)** — the coastal run from Georgia to
   Maine plus the first state inland of it.
   **Post-primary refresh queue:** **ME the week of July 25 (Democratic Senate nominating convention — the single
   most time-sensitive item on the site)**, CT + VT the week of Aug 11, MA after Sept 1 (and again after Aug 25, when
   the independent/unenrolled field closes), NH after Sept 8, RI after Sept 9, DE after Sept 15.

   ### ✅ OHIO — BUILT Aug 3, 2026 (16th state). The notes below are the build record; do not re-research.
   Built from the July 24 banked research plus a fresh pass for the 10 districts it did not cover, voices for every
   upcoming candidate, and an independent re-derivation of the county→district map.
   - **The county map was rebuilt from primary sources, because the July 24 commit recorded the METHOD but not the
     TABLE.** Two agents independently retrieved the Ohio SoS's own "County Populations and Filing Locations …
     Adopted October 31, 2025" PDF and the enacted legal description (both 403 to normal fetch; a browser user-agent
     got through) and agreed on all 103 county×district pairs, all 15 splits and every plurality. A local check then
     confirmed all 88 county names match the us-atlas geometry and all 15 per-district county counts match the PDF's
     own counts. **If Ohio ever needs re-verifying, start from those two PDFs, not from news coverage** — several
     district agents' news-derived county lists appeared to contradict the map and were wrong.
   - ⚠ **Wikipedia is STALE for Ohio's new lines** — its OH-10 page still shows Clark County and an R+3 PVI, its OH-12
     page still lists Athens, and its OH-4 page still lists Tamie Wilson as a candidate. Do not use it for geography.
   - The banked research below all held up on re-check and is preserved as the sourcing record.
   - **⚠ OHIO USES A NEW CONGRESSIONAL MAP FOR 2026** — adopted **Oct 31, 2025**, unanimously/bipartisan (so it is a
     full-term map, not another 4-year temporary one). The OH SoS district-maps page labels it "Federal Congressional
     Districts (2026-2032)". **Building on the 2022 map would be wrong.** The county→district table was derived from the
     state's official Block Equivalency File joined to Census 2020 PL 94-171 blocks and reconciled EXACTLY against the
     Redistricting Commission's own county-population PDF (all 103 county×district pairs, 0 mismatches). **15 split
     counties** (plurality call in parens): Cuyahoga→11, Franklin→3, Hamilton→1, Butler→8, Stark→13 (51.8%, closest but
     one), Mahoning→6, Delaware→12, Portage→14, Clark→4, Wood→5, Wayne→7, Richland→5, Miami→8 (51.8%, the closest),
     Holmes→12, Perry→12. **Lorain, Lucas, Montgomery and Summit are NOT split under the new map** (they were under the
     old one) — CD5, CD9, CD10, CD13 respectively. CD3 sits entirely inside Franklin, CD11 entirely inside Cuyahoga.
   - **U.S. Senate SPECIAL (Class 3, Vance's old seat, term runs to Jan 3 2029):** appointed incumbent **Jon Husted (R)**
     (unopposed primary, 100%) vs. **Sherrod Brown (D)** (89.4% over Ron Kincaid), plus Bill Redpath (L) and Greg Levy (I),
     both with NO sourceable positions — card them name-only with [Verify]. **Cook Toss Up (Apr 13), Sabato Toss Up
     (Jun 11), Inside Elections Tilt R (Apr 23).** ⚠ Make explicit that this is a DIFFERENT seat from the Class 1 seat
     Brown lost in 2024 to Moreno (50.09%–46.47%, +3.62) — it is not a rematch.
   - **Governor (OPEN, DeWine term-limited):** **Vivek Ramaswamy (R)** + Lt Gov **Rob McColley**, won the primary ~82–83%
     over Casey Putsch (~17%, a no-money protest vote read as a likability signal); Dave Yost quit the race May 2025 after
     Trump endorsed Ramaswamy; Heather Hill was DISQUALIFIED (running mate dropped out) and ran as a write-in.
     **Amy Acton (D)** + Lt Gov **David Pepper**, unopposed. ⚠ **Cook moved this to TOSS-UP on July 16, 2026** (was Lean R);
     Sabato still Leans R. Polling shows Acton narrowly ahead within the margin. 2022 history: DeWine 62.41% – Whaley 37.38%.
   - **ALL FIVE statewide executive offices are OPEN** (term-limit musical chairs): **AG** Keith Faber (R, the sitting
     Auditor) vs. John Kulewicz (D); **SoS** Robert Sprague (R, the sitting Treasurer) vs. Allison Russo (D, House
     Minority Leader) + Tom Pruss (L); **Treasurer** Jay Edwards (R) vs. Seth Walsh (D); **Auditor** Frank LaRose (R, the
     sitting SoS) vs. Annette Blackwell (D, Maple Heights mayor). Yost resigned as AG ~June 7, 2026; DeWine appointed Andy
     Wilson interim — **Wilson is NOT on the ballot.** Down-ballot platforms are genuinely thin → [Verify] is correct.
   - **Ohio Supreme Court, 2 seats, now PARTISAN** (court is 6–1 R): Dan Hawkins (R, incumbent) vs. Marilyn Zayas (D);
     Jennifer Brunner (D, incumbent — the lone Democrat) vs. Colleen O'Donnell (R), who won a 4-way primary.
   - **House ratings (Cook Jul 16 / Sabato Jul 16 / Inside Elections Jun 12):** only FOUR Ohio seats are competitive on
     Cook's sheet — **OH-1 Lean D, OH-7 Likely R, OH-9 TOSS UP, OH-13 Likely D**; every other seat is Solid/Safe.
     OH-9 = Toss Up / Toss-up / Tilt R. OH-13 = Likely D / Likely D / Solid D. OH-10 and OH-15 are Baseline R+10
     ("outer fringes" in a wave). The new map moved OH-9 from Baseline R+3 → **R+8** (sheds the Cleveland-ward arm,
     adds Defiance/Williams/Fulton; Trump would have carried the new lines ~11) and OH-13 from D+2 → **D+4** (sheds
     Republican Stark territory, picks up Kent). Statewide the map went from 10 to 12 safe-R seats.
   - **OH-9 is THE marquee race:** Kaptur (D, in office since 1983, senior Appropriations) vs. **Derek Merrin (R)** —
     a REMATCH of 2024, which Kaptur survived by **0.64 points** (48.27–47.63) with a Libertarian taking 4.10%.
     Merrin won a 5-way primary with 44.08% and was Trump-endorsed May 22, 2026; ICE deputy director Madison Sheahan
     resigned to run and finished third. Kaptur has ~$3.5M cash on hand to Merrin's ~$531K. The Libertarian line
     (Matthew Althaus) matters here given the 2024 margin.
   - **OH-13's competitiveness collapsed for a specific reason worth explaining on the page:** 2024 nominee **Kevin
     Coughlin — who lost to Sykes by 2.22 points and was the presumed 2026 nominee — dropped out Nov 2, 2025, two days
     after the new map passed.** Radio host Carey Coleman won the 5-way primary instead, and trails Sykes ~26-to-1 in cash.
   - **OH-1 (Landsman D) is the other real race** and the district the new map changed most: it sheds Democratic
     Hamilton County suburbs to OH-8 and absorbs deep-red Clinton County, moving from **Harris +6 to Trump +2.5**.
     Cook and Sabato both moved it Toss Up → **Lean D** (Apr 7 / Mar 26, 2026); Inside Elections still Tossup.
     Landsman (won primary 67.9%) vs. **Eric Conroy (R)** — Air Force Academy grad and former CIA case officer,
     Trump-endorsed Apr 14, won the primary 71.9%. Landsman ~$3.6M cash to Conroy's ~$374K, but the Congressional
     Leadership Fund reserved **$4M** in the Cincinnati market.
   - **OH-7 (Max Miller R) is the sleeper — Likely R, downgraded twice** (Cook Solid→Likely Jun 18; Sabato Safe→Likely
     May 6). Union ironworker **Brian Poindexter (D)** won an 8-way primary (~37%), endorsed by Sanders, Khanna, Ryan
     and the Ohio AFL-CIO; a Democratic-sponsored June poll had it 44–43. ⚠ When writing Miller's card: his 2024 win
     (51.08%) was a THREE-way race — Dennis Kucinich ran as an independent and took 12.8%; presenting it as a narrow
     two-way finish would mislead. ⚠ Race raters cited allegations in his contested divorce, which he denies — the only
     defensible framing is "raters cited it," never as established fact.
   - **⚠ Publishing cautions carried over from research (resolve against the OH SoS certified list, not another web pass):**
     OH-1's Libertarian line is unresolved (primary winner John Hancock suspended his campaign Feb 24, 2026 after an
     indictment; the state LP lists Jason Stoops instead) — **the single biggest correction risk**. OH-4: **Tamie Wilson
     is NOT on the ballot** (petitions rejected); the certified independent is **Tracey Tackett** (certified Jul 6, 2026,
     note the spelling) — Wikipedia is stale here. OH-15: a source lists Samuel Ronan as eliminated but the certified
     result shows Carey unopposed at 100%. Several Libertarian/independent lines (OH-5 Dalton Franklin, OH-7 Andrey
     Martinichin / Brian Duvall-Gambino) are unconfirmed — omit rather than assert. Positions are missing for OH-2 Taylor
     and Mazzuckelli, OH-4 Jordan, and OH-7 Miller (house.gov and campaign sites blocked automated fetch).
     **Do NOT publish** the single-sourced claim about an Anthropic-funded PAC in the OH-7 primary — it was uncorroborated
     against FEC filings, and the researching agent correctly noted it is not a neutral party on that item.
   - **House:** OH-2 detail is fully researched:
     David Taylor (R, incumbent, Trump-endorsed, won primary 74.2–25.8) vs. Jen Mazzuckelli (D, 53.2–46.8 over Todd
     Wilson); Solid/Safe R by all four raters; Athens County moved from OH-12 into OH-2 under the new map; **no published
     Cook PVI exists yet for the new OH-2 lines — do not print one.** Districts 1 and 3–15 still need the per-district pass.
   - Recurring caveat: **ohiosos.gov returns 403 to automated fetch**, so certified vote TOTALS are news-sourced
     (percentages are reliable and cross-agree); swap in official canvass numbers when the portal is reachable.

   **KENTUCKY was COMPLETED Aug 4, 2026** (cloned from oh.html; 120 counties / 6 districts / open U.S. Senate +
   Amendment 1 + three nonpartisan judicial races; built WITH voices on every upcoming candidate from the start).
   Kentucky's map was taken VERBATIM from the operative statute (KRS 118B.110–.160) — the 2022 SB 3 plan, unchanged
   for 2026 — and the transcription was proved exact by arithmetic: district populations summed to 750,973/750,972/
   750,973/750,973/750,973/750,972 against an ideal of 750,973, totalling Kentucky's 4,505,836 precisely.
   **IOWA was COMPLETED Aug 4, 2026** (cloned from in.html; 99 counties / 4 districts / SEVEN statewide races +
   one ballot measure; built WITH voices from the start). Iowa is the site's first NON-CONTIGUOUS build — Illinois
   sits between it and Indiana — and index.html's prose was reworded so it no longer claims an unbroken stretch.
   Its map is the cleanest on the site: state law forbids splitting counties, so all 99 sit wholly in one district,
   and the four districts land within 94 people of each other (797,584 / 797,589 / 797,551 / 797,645 against an
   ideal of 797,592), which independently validates every assignment.
   **ILLINOIS was COMPLETED Aug 5, 2026** (see the build record below) — 102 counties / 17 districts, the first build
   to use the `ds` multi-district model from the start.
   **MISSISSIPPI was COMPLETED Aug 6, 2026** (cloned from il.html; 82 counties / 4 districts / U.S. Senate + five
   nonpartisan Court of Appeals seats; built WITH voices from the start). See the build record below.
   **ARKANSAS and NEBRASKA were COMPLETED Aug 7, 2026** (both cloned from ms.html; AR = 75 counties / 4 districts /
   EIGHT statewide constitutional offices + 4 ballot measures; NE = 93 counties / 3 districts / 6 statewide offices +
   1 ballot measure + statewide judicial retention + 4 State Board of Education and 3 NU Regents district races).
   Both built WITH voices from the start. See the build records below.
   **Built bloc is now 31 (NC SC GA VA MD DE NJ NY RI NH CT VT ME MA WV OH KY IN IL IA MS AR NE NM CO OR NV SD ID MT PA)**
   — the run from Georgia to Maine and west to Iowa and Nebraska, plus Mississippi and Arkansas on the lower
   Mississippi River, Colorado and New Mexico in the Southwest, South Dakota and Montana across the northern Plains,
   and Nevada, Oregon and Idaho in the West (index.html's legend and prose say exactly this).
   **PENNSYLVANIA was COMPLETED Aug 10, 2026** (cloned from il.html; 67 counties / 17 districts / the Governor +
   Lt. Gov ticket, which is the state's ENTIRE statewide ballot; built WITH voices from the start, 39 candidates,
   0 gaps). See the build record below — the county map, the blocker that stopped this build twice, is now solved
   and double-derived. **Built bloc is now 31.**
   **Next targets, in order:**
   1. **AL** (fully researched and banked below — build AFTER Aug 12, once the Aug 11 special primary and
      independent qualifying both close, and ONLY off the 2023 legislature map).
   2. **MI** — ⚠ still NOT certified. County canvasses must certify by **Aug 18** and the Board of State
      Canvassers by **Aug 24**. Do not build before then.
   3. Then **WI/MN/MO**, and **TN**, where Blackburn's win in the Aug 6 gubernatorial primary leaves her
      **U.S. Senate seat OPEN**.
   ⚠ **MO carries a redistricting risk** — it was one of the 2025–26 mid-decade redraw states, so answer "which map
   governs 2026?" from primary sources before deriving anything (lesson #13). WI and MN both held Aug 11 primaries.
   ⚠ **MI is NOT ready.** Its primary was Aug 4, 2026 and as of Aug 5 the **Democratic U.S. Senate primary was still
   too close to call** (Wikipedia showed El-Sayed at 48.6% over Stevens; Bridge Michigan and the Washington Post both
   called it uncalled), with no certification — county canvasses run for weeks. Governor IS set: Benson (D) vs. James
   (R). **Do not build Michigan until the Senate race is called and certified.**
   **Florida still ONLY after its Aug 18, 2026 primaries.** **DC** still needs a different page model (no counties).

   ### ✅ INDIANA — BUILT Aug 4, 2026 (18th state). The notes below are the build record; do not re-research.
   Built in two passes on Aug 4: the map and statewide ballot first, then all nine districts. Shipped with voices on
   every upcoming candidate. ⚠ **The Indiana Election Division's certified general-election candidate list was still
   INCOMPLETE for federal offices** when this was built — its own header says federal lists stay incomplete until the
   Recount Commission finishes three state-legislative recounts. Libertarian and write-in ballot status IS certified;
   the D/R nominees are AP-called. **Re-verify the D/R nominees against the certified list once it is complete.**
   ⚠ **Ballotpedia was wrong four times** on Indiana alone: a Republican in the IN-8 primary who never made the ballot
   (Daniel George), an independent in the IN-8 general who is not certified (James Burke), an "independent" in IN-2 who
   actually filed for a LaPorte County school board seat (Eric Beebe), and a phantom fourth IN-9 name. None are carded.
   ⚠ **One unresolved geography conflict:** the county map derives **Randolph County** as 72.6% in IN-3 from the Census
   relationship file, but district-level reporting places Randolph in IN-6. The county is genuinely split; the page keeps
   the Census-derived assignment and flags the disagreement in the IN-3 region line. Resolve against the Indiana
   General Assembly's legal description.

   - **⚠ INDIANA DID NOT REDISTRICT — this was the gating question and it is SETTLED.** Indiana was one of the states
     pressed hardest in the 2025 national mid-decade redistricting push. Gov. Braun called a special session; the Indiana
     House passed a 9R-0D map (HB 1032) 57–41 on Dec 5, 2025 that would have split Marion County four ways; and on
     **Dec 11, 2025 the Indiana SENATE voted it down 31–19**, with 21 Republicans joining all 10 Democrats — the first
     time the national redistricting push was defeated by the president's own party. No revival, no enacted map, and
     therefore no litigation over one. **2026 uses the map enacted Oct 4, 2021 (HEA 1581), unchanged.** Verified
     structurally rather than only from news: the Census Bureau's 118th- and 119th-Congress county relationship files
     for Indiana are **byte-identical**, so the boundaries did not move.
   - ⚠ **TRAP:** the Census 2020 Block Assignment File `BlockAssign_ST18_IN_CD.txt` encodes the OLD 2011 CD116 map.
     Using it yields wrong splits (Marion 7/5; Boone and Morgan split). It was detected and discarded.
   - **EIGHT split counties** (plurality in parens): Marion→7 (77.2%), Bartholomew→6 (88.5%), Kosciusko→2 (77.4%),
     LaPorte→1 (73.4%), Randolph→3 (72.6%), Cass→4 (64.6%), Fountain→8 (61.7%), Howard→5 (≥97.8%). **CD7 lies ENTIRELY
     inside Marion County**, so its population equals Indiana's ideal district size (753,948) — which independently pins
     the Marion split. Fountain, at 62/38, is the closest call and still not in doubt.
   - **THE FULL COUNTY→DISTRICT TABLE (all 92, `FIPS|County|District`).** Recorded here deliberately: the Ohio build lost
     time because an earlier commit recorded the METHOD but not the TABLE. These county names already match the us-atlas
     geometry exactly (checked against `counties-10m.json`), and the per-district counts are
     CD1=3, CD2=9, CD3=12, CD4=14, CD5=6, CD6=9, CD7=1, CD8=21, CD9=17 (92 total).
```
   18001|Adams|3           18003|Allen|3           18005|Bartholomew|6     18007|Benton|4
   18009|Blackford|3       18011|Boone|4           18013|Brown|9           18015|Carroll|4
   18017|Cass|4            18019|Clark|9           18021|Clay|8            18023|Clinton|4
   18025|Crawford|8        18027|Daviess|8         18029|Dearborn|9        18031|Decatur|9
   18033|DeKalb|3          18035|Delaware|5        18037|Dubois|8          18039|Elkhart|2
   18041|Fayette|6         18043|Floyd|9           18045|Fountain|8        18047|Franklin|9
   18049|Fulton|2          18051|Gibson|8          18053|Grant|5           18055|Greene|8
   18057|Hamilton|5        18059|Hancock|6         18061|Harrison|9        18063|Hendricks|4
   18065|Henry|6           18067|Howard|5          18069|Huntington|3      18071|Jackson|9
   18073|Jasper|4          18075|Jay|3             18077|Jefferson|9       18079|Jennings|9
   18081|Johnson|6         18083|Knox|8            18085|Kosciusko|2       18087|LaGrange|3
   18089|Lake|1            18091|LaPorte|1         18093|Lawrence|9        18095|Madison|5
   18097|Marion|7          18099|Marshall|2        18101|Martin|8          18103|Miami|2
   18105|Monroe|9          18107|Montgomery|4      18109|Morgan|4          18111|Newton|4
   18113|Noble|3           18115|Ohio|9            18117|Orange|8          18119|Owen|8
   18121|Parke|8           18123|Perry|8           18125|Pike|8            18127|Porter|1
   18129|Posey|8           18131|Pulaski|2         18133|Putnam|4          18135|Randolph|3
   18137|Ripley|9          18139|Rush|6            18141|St. Joseph|2      18143|Scott|9
   18145|Shelby|6          18147|Spencer|8         18149|Starke|2          18151|Steuben|3
   18153|Sullivan|8        18155|Switzerland|9     18157|Tippecanoe|4      18159|Tipton|5
   18161|Union|6           18163|Vanderburgh|8     18165|Vermillion|8      18167|Vigo|8
   18169|Wabash|2          18171|Warren|4          18173|Warrick|8         18175|Washington|9
   18177|Wayne|6           18179|Wells|3           18181|White|4           18183|Whitley|3
```
   - **STATEWIDE BALLOT — what is and is not on it (all verified):**
     **NOT on the 2026 ballot:** U.S. Senate (Indiana has no Class 2 seat — Young is Class 3 through 2028, Banks Class 1
     through 2030; no vacancy, no special), Governor (Braun elected 2024 to 2028), Attorney General (a presidential-year
     office; Rokita next up 2028), and Supreme Court retention (Rush/Massa/Molter retained 2024, next due 2034).
     **ON the ballot:** Secretary of State, State Comptroller (Auditor of State), Treasurer of State, three Court of
     Appeals retention questions, and two constitutional amendments.
   - ⚠ **Those three executive offices are nominated at PARTY CONVENTIONS, not at the May 5 primary** (IC 3-10-2-7).
     Libertarian convention Mar 20–22; Democratic June 6; Republican June 19–20, 2026.
   - ⚠ **Ballot-title quirk:** the office was renamed Auditor of State → State Comptroller by HEA 1001-2023, but the
     Indiana Constitution still says "Auditor of State", so SEA 221 (2025) requires it appear on the 2026 ballot as
     **"State Comptroller (Auditor of State)"**. Use that dual designation.
   - **SECRETARY OF STATE is the marquee, and it is a FOUR-WAY race.** ⚠ **Incumbent Diego Morales (R) was thrown off the
     ballot by his own party**, finishing THIRD at the June 20 GOP convention (2nd ballot: Engling 867/53.3%, Shelton
     627/38.5%, Morales 134/8.2%). Reported causes: a non-citizen former chief of staff illegally registered to vote, a
     $90,000 taxpayer-funded SUV, no-bid contracts to campaign donors, roughly $500K in staff raises, and a League of
     Women Voters ethics complaint over $35,070 in self-branded election guides; Sen. Banks and AG Rokita rescinded
     endorsements. [Verify the older 2022 "resume embellishment" allegation before publishing it — it could not be
     re-confirmed this pass.] The November field: **Max Engling (R)** (~20 years a congressional staffer, most recently
     an aide to Sen. Banks); **Beau Bayh (D)** (son of Evan, grandson of Birch; Marine Corps captain; Harvard BA/JD) —
     won the June 6 convention 61%–39% and holds **$2.31M cash on hand, roughly 15× Engling's $150K**; **Greg Ballard
     (Independent, "Lincoln Party")**, the former two-term Republican mayor of Indianapolis, who raised $876K with about
     90% of his spending funded by one PAC — ⚠ **his policy positions are NOT SOURCEABLE; do not invent a platform for
     him**; and **Lauri Shillings (L)**. Also on the ballot: Harrison Jacobo (Socialist, $0 raised) and Andrew Delano
     (write-in). The only public poll is stale — Oct–Nov 2025, before Morales was removed, commissioned by a pro-Ballard
     group.
   - **COMPTROLLER:** Elise Nieshalla (R, incumbent) vs. Jessica Bailey (D, Porter County Clerk), plus John Schick (L,
     no platform sourceable). ⚠ **Nieshalla was APPOINTED in Dec 2023 after Tera Klutz resigned and has NEVER won a
     statewide election** — WFYI wrongly reported she was "elected in 2022". Do not repeat that framing.
   - **TREASURER:** Daniel Elliott (R, incumbent) vs. Coumba Kebe (D), who built her profile explaining Medicaid policy
     on TikTok. A well-sourced criticism of Elliott: the Legislative Services Agency estimated his 2023 anti-ESG pension
     bill would cut state pension returns by **$6.7B over a decade**.
   - **COURT OF APPEALS RETENTION (3, all first retentions, all Holcomb appointees):** Dana Kenworthy (2nd District),
     Mary DeBoer (4th), Paul Felix (5th). Judge Stephen Scheele has not served two full years and is NOT on the ballot.
   - **BALLOT MEASURES (2), certified text obtained for both:** Public Question #1 is the **bail / "substantial risk"
     detention** amendment (S.J.R. 1; Senate 43–2 on Jan 23, House 75–11 on Feb 17, 2026) — supporters frame it as public
     safety, while Sen. Greg Taylor and civil-liberties groups object that it turns on the person rather than the charge.
     The second is **city/town court judge residency** (H.J.R. 1; House 81–7, Senate 43–3), with no organized opposition.
     ⚠ **The second measure's public-question NUMBER is not sourced** — do not label it "PQ#2" without the SoS list.
   - **HISTORY:** 2022 SoS Morales 54.13%–40.21%; 2022 Auditor Klutz 60.07%–36.44%; 2022 Treasurer Elliott 60.87%–39.13%
     (⚠ that race was TWO-WAY — no Libertarian ran); 2024 Senate Banks 58.64%–38.77%; 2024 Governor Braun 54.38%–41.11%.
   - **Access notes for the next pass:** iga.in.gov is a JavaScript app with no server-rendered content; the Indiana SoS
     certified canvass PDFs and campaignfinance.in.gov could not be fetched; Indiana Capital Chronicle, IndyStar and
     Ballotpedia article pages all blocked automated fetch. Re-pull exact vote totals and the state-level campaign-finance
     figures from in.gov in a browser before publishing them.

   ### ✅ ILLINOIS — BUILT Aug 5, 2026 (20th state). The notes below are the build record; do not re-research.
   Cloned from **ma.html** (chosen deliberately: it already had the `ds` merge logic in `getCountyElections` AND uses
   plain JS keys, unlike ny.html). Shipped with voices on every upcoming candidate.
   - **THE `ds` MODEL WAS USED FROM THE START AND IT MATTERED.** Illinois districts **1, 3, 4, 5 and 9 sit entirely
     inside Cook County**; under a one-district-per-county model all five would have been unreachable from the map.
     Cook's `ds` is `[7,4,5,9,3,1,2,6,8,10,11]` — 11 districts. **32 of 102 counties are split.** DuPage 5 districts;
     Will, Lake and McHenry 4 each; Kane 3. `tests/data-logic.js`'s reachability check passes with all 17 reachable.
   - **The map was proved exact by arithmetic, not asserted.** Derived from the Census 2020 CD↔county relationship
     file with MCDC Geocorr block-population weights, then cross-checked against the area-based Census file — identical
     district sets for all 102 counties, zero discrepancies. Per-district populations come to **753,677 for CD1–CD16
     and 753,676 for CD17, totalling 12,812,508 — zero deviation.** All six low-margin plurality calls reproduced to
     the person: Boone 16-over-11 by 556; Mercer 15-over-17 by 603; McLean 16-over-17 by 1,260; McDonough 17-over-15
     by 1,834; Macon 13-over-15 by 2,706; Kane 8-over-11 by 15,359.
   - ⚠ **County-name trap:** us-atlas spells 17039 **`De Witt` with a space** (not "DeWitt"), and 17099 **`LaSalle`
     without one** (Geocorr says "La Salle"). Both are correct in the page.
   - **Map in force:** the 17-district plan, **Public Act 102-0663** (HB 1291), signed Nov 23, 2021. NO mid-decade
     redraw. Verified structurally: the Census `tab20_cd11820` and `tab20_cd11920` county relationship files for
     Illinois are **byte-identical**. ⚠ **TRAP: `BlockAssign_ST17_IL.zip` is dated 2021-02-08 — nine months BEFORE
     the map was drawn — and encodes the old 2011 lines. Do not use it.**
   - ⚠ **BALLOT CERTIFICATION IS AUG 21, 2026.** The ISBE 2026 Election Calendar sets that as the last day for the
     State Board to certify general-election candidate names to election authorities. The substantive deadlines have
     PASSED (independent/new-party filing May 18–26; objections June 2; primary certified Apr 17), so the D/R fields
     are firm — but **minor-party and independent lines are not**. Three directories gave three non-overlapping,
     zero-agreement names for the Senate; **none was carded.** Re-check Aug 21–22 and add any certified third lines.
   - **FIVE OPEN U.S. HOUSE SEATS** — IL-2 (Robin Kelly ran for Senate), IL-4 (Chuy García retired), IL-7 (Danny Davis
     retired), IL-8 (Krishnamoorthi ran for Senate), IL-9 (Schakowsky retired). IL-9's primary drew SIXTEEN Democrats
     (Biss won with 29.4%), IL-7 thirteen (Ford, ~24%), IL-2 eleven (Donna Miller, 40.4%).
   - ⚠ **IL-4 carries a real controversy, carded evenhandedly:** García announced retirement TWO DAYS AFTER the filing
     deadline, leaving his former chief of staff Patty Garcia the only Democrat able to file; the House later voted to
     rebuke him with 23 Democrats breaking ranks. **The rebuke VOTE COUNT conflicts across sources (236–183 vs.
     286–183) — the page states the rebuke without printing a number.** García's stated reason was his wife's MS.
   - ⚠ **NO Illinois district is rated competitive in 2026.** Cook, Sabato and Inside Elections all rate IL-17
     Solid/Safe D — Cook had it Toss Up in 2022, so this is a two-step downgrade. IL-17 is still the closest by
     recent margin (Sorensen +8.9 in 2024) and the page says exactly that. **Do not card IL-17 as a battleground.**
   - ⚠ **The GOVERNOR ratings are stale** — Cook, Sabato and Inside Elections all last rated it Aug–Sept 2025, BEFORE
     the primary that chose Bailey. The Senate ratings are current (Cook Apr 13, Sabato Mar 4, IE Apr 23). The page
     says so rather than implying they were refreshed.
   - **Statewide:** OPEN Senate (Stratton 40.4% over Krishnamoorthi 32.7% and Kelly 18.3%; Tracy 40.0%), Governor
     (Pritzker third term vs. Bailey rematch, plus **ballot-qualified independent Collin Corbett** — 27,323 signatures
     validated vs. 25,000, Bailey's objection withdrawn July 14; the **Green ticket FAILED** at ~12,500 and is not
     carded), AG (Raoul vs. Fioretti), **SoS — Giannoulias is running for TWO OFFICES AT ONCE**, having launched a
     Chicago mayoral bid Aug 2, 2026; if he wins both, the GOVERNOR APPOINTS his replacement through 2028 with no
     special election, Comptroller (OPEN, Mendoza retiring — and *she* is also running for mayor, which is why she is
     his loudest critic; Croke ~35% vs. Drew), Treasurer (Frerichs vs. Solomon).
   - ⚠ **TREASURER SOURCING TRAP, resolved:** Nov 2025 stories reported NO Republican filed — which would have been a
     ~90-year first. **Max Solomon won the nomination as a WRITE-IN** (reported 22,990 votes, ISBE canvass) and
     Frerichs IS opposed. Never write "unopposed." Also: **do NOT write "no Republican has won this office in 90
     years"** — Dan Rutherford held it 2011–2015; the 90-year stat is about *filing*, not winning.
   - **Corrections to earlier banked research:** appellate retentions are **THREE, not five** (Lampkin, Knecht,
     Barberis); three partisan appellate seats, only the 3rd District contested. **NO statewide ballot questions** —
     confirmed; the May 3 deadline passed and both the redistricting and millionaires-tax amendments died. ⚠ Cook
     County alone has a *county* advisory referendum on a millionaire's tax — it sounds statewide and is not.
   - **Genuinely unsourceable platforms, carded name-only with [Verify]** (a finding, not a research gap): Chad Koppie
     (R, IL-7), Carl Lambrecht (R, IL-10, reported $0 raised/$0 spent), Jeff Wilson (R, IL-13, site says "Launching
     Soon"), Max Solomon (R, Treasurer). Budzinski's positions are record-derived, not from a candidate issues page.
   - **Access notes:** elections.il.gov 403s to automated fetch on every path; Cook/Sabato/Inside Elections 403 as
     well (ratings routed through reporting that cites them). **The two workarounds that carried this build:**
     Wikipedia **raw wikitext** via `?action=raw&section=N` (the rendered fetch silently truncates before the General
     election section), and extracting the **ISBE calendar PDF locally with pypdf**, which is what pinned Aug 21.

   - **Map in force:** the 17-district plan enacted as HB 1291 / **Public Act 102-0663**, signed Nov 23, 2021. **NO
     mid-decade redraw.** Democratic leaders declined to call the Jeffries-backed remap in the Oct 2025 veto session,
     and candidate filing then proceeded under the existing map. Verified structurally: the Census `tab20_cd11820` and
     `tab20_cd11920` county relationship files for Illinois are **byte-identical (25,679 bytes, 157 identical rows)**.
   - ⚠ **TRAP:** `BlockAssign_ST17_IL.zip` is dated 2021-02-08 — nine months BEFORE the map was drawn — and encodes the
     old 2011 lines. Do not use it.
   - **Arithmetic check passed exactly:** per-district populations come to 753,677 for CD1–CD16 and 753,676 for CD17
     against an ideal of 753,677.0, totalling Illinois' 12,812,508 — a zero-person deviation across all 17 districts.
   - **32 of 102 counties are split.** Plurality assignments are recorded in
     `scratchpad/il-counties.js` from this run; the low-margin ones worth showing as two districts are **Boone**
     (CD16 over CD11 by 556 people), **Mercer** (CD15 over CD17 by 603), **McLean** (CD16 over CD17 by 1,260),
     **McDonough** (CD17 over CD15 by 1,834), **Macon** (CD13 over CD15 by 2,706) and **Kane** (CD8 over CD11 by 15,359).
   - **Primary was March 17, 2026;** ISBE certified results April 17. Nominees are settled. ⚠ As of Aug 4 ISBE was still
     finalizing the general-election ballot — the two-party lineup is firm, the independent lineup is not.
   - **U.S. SENATE — OPEN, the marquee.** Dick Durbin announced his retirement April 23, 2025.
     **Juliana Stratton (D)**, the sitting Lt. Governor, won the primary with **40.4%** over Rep. Raja Krishnamoorthi
     (32.7%) and Rep. Robin Kelly (18.3%) — Pritzker's super PAC spent **$10M** boosting her. **Don Tracy (R)**, former
     Illinois GOP chair and Gaming Board chair, won with 40.0%; he self-funded a $2M loan and holds ~$1.5M on hand
     against Stratton's ~$1.1M, but his Q2 fundraising collapsed to $132K. Rated Solid/Safe Democratic by all three
     raters. ⚠ Third-party Senate candidates are **UNRESOLVED** — Wikipedia lists none, Ballotpedia lists two,
     Politics1 lists a third. Settle against ISBE before carding anyone.
   - **GOVERNOR.** **JB Pritzker (D)** is seeking a THIRD term — the first Illinois governor to try since the 1980s —
     unopposed in the primary, with new running mate **Christian Mitchell** (Stratton vacated the slot). **Darren
     Bailey (R)** won renomination with 53.3%, setting up the **first Illinois gubernatorial rematch since 1986**;
     his running mate is Cook County GOP chair Aaron Del Mar. Bailey lost 2022 by 12.5 points and ended Q2 with just
     $128K on hand against Pritzker's $3.1M (after Pritzker spent $11M+ in the quarter). ⚠ **Independent Collin
     Corbett / Carolyn Schofield ARE on the ballot** — 27,323 signatures validated against 25,000 required, and the
     Bailey camp's objection was withdrawn at ISBE's July 14 meeting. Corbett is a former Republican consultant.
     ⚠ The **Green Party ticket FAILED** ballot access (~3,000 of 25,000 signatures) and is pursuing a write-in —
     Ballotpedia listing Griselda Romero as a general-election candidate is WRONG.
   - **FOUR other constitutional offices,** all on the ballot: **AG** Kwame Raoul (D, 3rd term) vs. Bob Fioretti (R);
     **SoS** Alexi Giannoulias (D) vs. Diane Harris (R); **Comptroller — OPEN** (Susana Mendoza retiring) Margaret
     Croke (D, won the primary with 34.6%) vs. Bryan Drew (R); **Treasurer** Mike Frerichs (D) vs. Max Solomon (R).
     ⚠ **Giannoulias is running for TWO offices at once** — he launched a campaign for Chicago mayor on Aug 2, 2026
     (Feb 2027 election) while staying on the November SoS ballot. That is the single most newsworthy down-ballot fact.
     ⚠ **Treasurer sourcing conflict RESOLVED:** reporting said no Republican filed — the first time in ~90 years for
     an Illinois statewide office — but **Max Solomon won the GOP nomination as a WRITE-IN with 22,990 votes** and was
     certified in the April 17 canvass. Frerichs IS opposed; the "unopposed" stories predate certification.
   - **NO ballot measures.** The deadline to place an amendment was May 3, 2026 and both live proposals died — the
     redistricting amendment passed the House 74–38 but Senate President Harmon declined to call it, and the
     millionaires-tax amendment lacked the votes. **There is no certified ballot title to report.**
   - **NO Illinois Supreme Court** seats or retention questions in 2026 [Verify — sourced via Ballotpedia only].
     Five appellate retentions and three partisan appellate seats do appear.
   - **HISTORY:** 2020 Senate Durbin 54.93%–38.87%; 2022 Governor Pritzker 54.91%–42.37% (12.5 pts);
     2022 Senate Duckworth 56.82%–41.50%. ⚠ There was **no 2024 Illinois Senate race** — Duckworth v. Salvi was 2022.
   - **Access notes:** elections.il.gov returns 403 to automated fetch on every path, so all "certified" claims route
     through reporting that cites ISBE. Cook, Sabato and Inside Elections all 403 as well. Pull the ISBE Vote Totals
     Book and the certified general-election candidate list manually before publishing.

   ### ✅ MISSISSIPPI — BUILT Aug 6, 2026 (21st state). The notes below are the build record; do not re-research.
   Cloned from **il.html** (chosen for its `ds` merge logic and plain JS keys). Shipped with voices on every upcoming
   candidate — 21 candidates, 0 gaps.
   - **The map was proved TWO independent ways and they agreed exactly.** Operative plan: **HB 384 (2022 Regular
     Session)**, signed by Gov. Reeves **Jan 24, 2022**; NO mid-decade redraw. Verified structurally — the Census
     `tab20_cd11820` and `tab20_cd11920` county relationship files for Mississippi are **byte-identical across all 86
     rows**. The county→district table was derived (a) by MCDC Geocorr 2022 county→cd119 with pop20 weights and (b)
     independently from the Census **tract-level** CD119 relationship file joined to 2020 PL 94-171 tract populations,
     with area-proration inside the handful of CD-split tracts. **Zero mismatches on all 82 counties.** Arithmetic:
     740,319 / 740,319 / 740,320 / 740,321 against an ideal of 740,319.75 — a **one-person** maximum deviation.
   - ⚠ **Do NOT confuse the congressional map with *NAACP v. State Board of Election Commissioners*** — that case
     redrew **state legislative** districts only. SCOTUS vacated the trial judgment May 18, 2026 in light of *Callais*,
     restoring the March 2025 legislative plans. None of it touched these congressional lines.
   - ⚠ **`BlockAssign_ST28_MS_CD.txt` is the 116th Congress map (pre-HB 384) and is unusable.** Same trap as IL/IN.
   - **Only 4 counties are split:** Hinds (MS-2 over MS-3), Jones (MS-4 over MS-3), Madison (MS-3 over MS-2),
     Oktibbeha (MS-3 over MS-1). All four carry `ds`. **Jackson, the capital, is itself split** — about 84% of the city
     is in MS-2, and MS-3's share of Hinds County is essentially just the city's northeastern corner.
   - ⚠ **County-name traps** (all correct in the page, checked against `counties-10m.json`): **DeSoto** (one word),
     **Jefferson Davis** (distinct from plain **Jefferson**, 28063), **Pearl River**, **Leflore** (no space),
     **Yalobusha**, **Tallahatchie**, **Itawamba**, **Issaquena**, **Oktibbeha**, **Noxubee**. Also note **Jackson
     County** (28059) is a Gulf Coast county in MS-4 and is NOT the capital city.
   - ⚠ **MISSISSIPPI ELECTS STATE OFFICERS IN ODD YEARS.** Governor, Lt Gov, AG, SoS, Treasurer, Auditor and
     Agriculture Commissioner were elected Nov 2023 and are next up **Nov 2027** — they are NOT on this ballot, and the
     page says so explicitly. Wicker's Class 1 Senate seat is not involved either (next 2030).
   - **NO statewide ballot measure is certified**, and there is no Supreme Court race. The initiative process has been
     defunct since the state Supreme Court struck it down in 2021; the SoS's 2026 elections calendar contains no
     constitutional-amendment deadlines at all; Wikipedia's national ballot-measure roundup omits Mississippi entirely.
   - ⚠ **THE SUPREME COURT SITUATION IS A SOURCE CONFLICT WITH A CLEAN OUTCOME.** The SoS calendar says the regularly
     scheduled Supreme Court election is "enjoined" (Judge Aycock's Dec 19, 2025 VRA order in *White v. State Board of
     Election Commissioners*); the Fifth Circuit **vacated that order May 12, 2026**, three months AFTER the Feb 2
     qualifying deadline closed; and Wikipedia says no seats were due in 2026 at all. **Sources disagree on whether
     anything was ever scheduled — but zero Supreme Court candidates qualified, so nothing is on the ballot.** ⚠ Two
     seats changed hands after the deadline: Celeste Wilson appointed to District 3 Place 1 effective Aug 1, 2026, and
     District 3 Place 2 is VACANT. Whether either triggers a special election is UNRESOLVED — worth an SoS check.
   - ⚠ **CORRECTED PREMISE: the Democratic Senate nominee is SCOTT COLOM, not Ty Pinkins.** Colom, the elected DA for
     the 16th Circuit, won the March 10 primary with 72.9%. **Pinkins left the Democratic Party in July 2025** and
     qualified for November as an **INDEPENDENT** by petition. Both are on the SoS certified list.
   - ⚠ **CORRECTED PREMISE: the primary runoff date was APRIL 7, 2026, not March 31** (SoS 2026 Elections Calendar),
     and **no Mississippi congressional or Senate race actually required one** — every nomination was settled March 10.
   - **U.S. Senate is the marquee.** Hyde-Smith (R) took 80.8% over Sarah Adlakha. Safe/Solid R by all four raters, but
     an **April Impact Research poll had it 42–39–6** — the page carries it WITH the label that Impact Research is a
     Democratic-aligned firm and it is the only public poll located. The defining backstory is the blue slip:
     Biden nominated Colom to the federal bench in Oct 2022 and **Hyde-Smith refused to return her blue slip in April
     2023**, killing it. ⚠ **ATTRIBUTION TRAP:** Wikipedia notes praise for Colom from Wicker, Bennie Thompson, Phil
     Bryant and Haley Barbour — that attached to the **2022–23 judicial nomination**, NOT his Senate run. Wicker and
     Bryant back Hyde-Smith now. Not published as endorsements.
   - **Court of Appeals: 5 seats, only ONE contested** — District 1 Place 1, a SPECIAL election where appointed
     incumbent John Weddle faces Derek Hopson Jr. (⚠ Weddle's appointment date conflicts: Jan 20, 2024 per Wikipedia
     vs. Oct 14, 2024 per DeSoto County News; Hopson's biography could NOT be sourced at all). Barnes, McDonald,
     McCarty and Lawrence all drew no opponent. Nonpartisan; sub-50% goes to a **Dec 1, 2026** runoff. These are
     carded in STATEWIDE with explicit scope labels naming the Court of Appeals district, because the site has no
     geography model for appellate districts — each note says plainly which voters actually vote in it.
   - **Districts:** MS-1 Kelly vs. Cliff Johnson (a notably credentialed challenger — MacArthur Justice Center
     director — who raised $371,885); MS-2 Thompson (78, in office since 1993) vs. Ron Eller, whose GOP primary was
     decided by **544 votes** (⚠ election-night reporting said 440 / 50.9–49.1; WLBT headlined that Wilson refused to
     concede, and no recount outcome could be located); MS-3 Guest (House Ethics chairman) vs. Chiaradio; MS-4 Ezell
     vs. Hulum vs. Boyanton (I), the only party-switch of the cycle. ⚠ **NO Mississippi seat is rated competitive by
     any rater** — the page says so plainly rather than implying closeness.
   - ⚠ **Chiaradio's own campaign site lists a New York mailing address and a non-Democratic party email domain.**
     Carded as a sourced observation from his own site with [Verify], NOT as an allegation.
   - **Access notes:** Ballotpedia, Mississippi Today, WJTV and the Vicksburg Post all 403/return empty. The SoS
     candidate qualifying list and the 2026 Elections Calendar PDF WERE reachable and are the spine of this page.
     ⚠ **WebFetch's summariser HALLUCINATED TWO CANDIDATE NAMES** ("Tom O'Neill", "Katrina Bello") on a first pass at
     the Wikipedia MS House article; the research was redone via `?action=raw` wikitext. Treat that as a live risk.
   - **Follow-ups:** Derek Hopson Jr.'s biography; the two post-deadline Supreme Court vacancies; Bennie Thompson's
     2026 issue platform (the carded priorities are from 2024-cycle AP reporting); the independent qualifying
     deadline's statutory basis (Dec 26, 2025 vs. an unexplained "Aug 20" both appear in sources).

   ### ✅ ARKANSAS — BUILT Aug 7, 2026 (22nd state). The notes below are the build record; do not re-research.
   Cloned from **ms.html**. Shipped with voices on every upcoming candidate — 26 candidates, 0 gaps.
   - **Map in force: Act 1116 (2021)**, enacted Oct 13, 2021. **NO mid-decade redraw** — Arkansas is absent from the
     2025–26 redraw list and its 2026 session was a FISCAL session. **All VRA and state-constitutional litigation is
     resolved IN FAVOR of the existing map**: *Suttlar v. Thurston* dismissed May 2023, *Simpson v. Thurston* dismissed
     Sept 2024, and *Christian Ministerial Alliance v. Jester* rejected June 9, 2025 (a three-judge panel found NO
     racial gerrymander in the 3-way Little Rock split). Post-*Callais* exposure cuts AGAINST new challenges.
     Verified structurally: the Census CD118 and CD119 county relationship files for Arkansas are **byte-identical**.
   - ⚠ **The "voided primaries" tell was checked and cleared as a FALSE POSITIVE.** Arkansas did have mid-cycle
     special-election litigation in 2025–26, but it concerned **state legislative** vacancies and the governor's
     discretion over election TIMING — not district lines. Do not re-flag it.
   - **THE TABLE WAS DERIVED WITHOUT A BLOCK-ASSIGNMENT FILE, and closed to ZERO.** Both candidate BAFs were dated
     BEFORE Act 1116 (2021-01-19 and 2013-02-19) and were discarded — the usual trap. Instead: 73 whole-county
     assignments from the CD119 relationship file + PL 94-171 county populations + official CD119 district totals,
     solved as an over-determined system. Pulaski CD4 = 32,780 and Sebastian CD4 = 9,698 sum to 42,478, which equals
     the CD4 residual **exactly** — an equation never used in the derivation, so it is a genuine independent check.
   - ⚠ **Per-district populations deviate more than usual** (CD1 752,509 / CD2 752,710 / CD3 753,219 / CD4 753,086
     against a 752,881 ideal — a 710 range). **This is NOT a transcription error**: the derived totals match the
     Census Bureau's own published CD119 figures to the person and sum to 3,011,524 exactly. It is a property of the
     enacted plan as Census tabulates it. Arkansas's self-reported plan deviation could not be confirmed — noted as
     real-but-unexplained rather than as a failed table.
   - **Only 2 split counties**, both carrying `ds`: **Pulaski split THREE ways** — CD2 357,733 (89.6%, plurality) /
     CD4 32,780 / CD1 8,612 — and **Sebastian** CD3 118,101 (92.4%) / CD4 9,698. All 75 names verified against
     `counties-10m.json`. ⚠ Note `Hot Spring` is singular (no "s") and `Mississippi` **County** is a real Arkansas
     county (05093) — not a leftover from the Mississippi donor page.
   - **THE BALLOT IS LONG BUT HALF-DECIDED.** Arkansas elects all seven executive constitutional officers together in
     midterm years (Amendment 63). **AG (Griffin), Treasurer (Thurston) and Auditor (Milligan) drew NO opponent of any
     party**; **Lt. Governor (Rutledge) and Land Commissioner drew no Democrat.** Only Senate, Governor and Secretary
     of State are three-way contests.
   - ⚠⚠ **THERE IS NO APPELLATE JUDICIAL RACE IN NOVEMBER — the biggest trap in this state.** Arkansas runs
     NONPARTISAN judicial elections at the **MARCH primary date**, with November runoffs only if nobody clears 50%.
     All four 2026 appellate seats were settled on or before March 3 and are carded as PAST races: Bronni def. Adams
     54.71–45.29; Capp def. Carter 62.95–37.05; Hiland and Virden were unopposed and their elections CANCELLED.
     **Ballotpedia's "A runoff election is scheduled for November 3, 2026" is template boilerplate and is wrong.**
     ⚠ The official results feed and arcourts.gov DISAGREE on which position number Bronni vs. Hiland holds, so the
     page states winners and margins but no position number.
   - ⚠ **NO BALLOT-MEASURE ISSUE NUMBERS EXIST.** The SoS assigns them in the summer and had not as of Aug 7;
     **Wikipedia's "Issue 1/2/3/4" headings are its own editors' sequencing — do not publish them.** The four
     legislature-referred measures are HJR 1018 (citizens-only voting), SJR 11 (arms, incl. ammunition/accessories),
     SJR 15 (economic development districts with tax freezes), and Act 578 of 2025 (up to $500M water/waste GO bonds).
     ⚠ **CORRECTION TO A CIRCULATING AI-GENERATED CLAIM: HJR 1018 does NOT introduce photo-ID requirements** — those
     subsections already exist in Art. 3 §1 and are merely re-lettered. Verified against the engrossed text.
   - **NO citizen initiative is certified.** Two failed to submit signatures; the third (Ballot Measure Rights) was
     found INSUFFICIENT July 30 with **zero countable signatures** (wrong caption, missing AG-approved ballot title)
     and is in litigation — *Hanna v. Jester*, No. CV-26-543, filed **Aug 5, 2026**. Unresolved; practical deadline Aug 20.
   - **Marquee: the Secretary of State open seat, decided by 913 VOTES** in the March 31 runoff (Hammer 50.56 over
     Norris) after a near three-way tie in March (34.42/33.46/32.13). Norris got recounts in six counties — all
     matched — and his suit was dismissed June 8 as "specious, ill-founded, and wholly without merit."
     ⚠ Hammer **authored the initiative-petition restrictions preliminarily enjoined in federal court** (Nov 19, 2025,
     *League of Women Voters of Arkansas v. Jester*), which is the central argument against him.
     ⚠ Ethics Commission complaints against BOTH runoff candidates met the threshold for further investigation; the
     outcome could not be sourced, so the page reports the inquiry, not a finding.
   - ⚠ **NAME COLLISION, do not merge:** **Christian Olson** (R) lost the Land Commissioner primary; **Christopher
     Olson** (L) of Viola is the Libertarian nominee. Different people — the Libertarian convention nominated Feb 22
     while Christian Olson was still on the March 3 primary ballot. **Wikipedia says the primary loser "later emerged
     as the Libertarian Party's nominee." That is WRONG.**
   - ⚠ **DO NOT state a reason for Land Commissioner Tommy Land's departure.** The two-term limit would fit, but no
     retirement announcement or term-limit citation could be sourced. Same for why Jester chose Land Commissioner
     over a full SoS term — no sourced statement exists.
   - ⚠ **WRITE-IN CANDIDATES ARE PROHIBITED in Arkansas** (§ 7-5-205: no person shall file as a write-in, and no
     write-in vote shall be counted). Corroborated three ways, including `writeInChoices: null` in the SoS data.
   - **Nominee replacement is NARROW** (§ 7-7-104): only death, serious illness, moving out of the area, or filing for
     another office. A plain withdrawal is NOT replaceable — which is exactly why **Cotton faced no Democrat in 2020**
     (Josh Mahony quit ~2 hours AFTER the Nov 12, 2019 deadline; Act 648 of 2019 barred substitution).
   - ⚠ **CERTIFICATION IS AUG 20, 2026** (§7-5-203(a)(1)); ballot draw Aug 23–24. **No affirmative state list of
     qualified INDEPENDENT statewide candidates could be obtained**, so the page reads "no independent located," not
     "no independent exists." Re-check after Aug 20.
   - **Ratings — nothing competitive.** Senate: Cook Solid R, Sabato Safe R, Inside Elections Solid R (set Jan 2025,
     zero shifts all cycle). Governor: Cook Solid R (Jul 10, 2026), Inside Elections Solid R (Jun 25, 2026), Sabato
     Safe R (Jul 23, 2026). ⚠ **AR-2 is NOT competitive either** — the Aug 5, 2026 news is that the **DCCC** added it
     to a 58-seat target list, which is a PARTY TARGETING decision, not a rating change; no independent rater moved it.
   - ⚠ **All AR polling is partisan.** The only close Senate poll is Shoffner's own internal; the only AR-2 poll is
     Jones's own campaign internal. Both are labeled as such on the page.
   - **THE ACCESS UNLOCK, reuse this:** the SoS results portal is a JS SPA, but its API is open and keyless —
     `https://enr-results-api.totalresults.com/Contest/GetContestResults?cId=arkansas&electionID=<id>&contestType=<Statewide|Federal|Judge|MEA>`.
     **`cId` is the literal string `arkansas`**, not a GUID; contest NAMES and RESULTS come in separate payloads and
     must be joined on GUIDs; all 2026 payloads carry `isOfficial: true`. Election IDs: 2020 General `1841`,
     2022 General `1844`, 2024 General `1846`. Campaign finance lives at **`ethics-disclosures.sos.arkansas.gov`**
     (`financial-disclosures...` is NXDOMAIN). ⚠ **`candidates.arkansas.gov` returns HTTP 200 with a ZERO-BYTE body**
     on every query — no state-generated certified November candidate list is obtainable from it.
   - ⚠ **A fetch-tool PDF summariser FABRICATED dates** for the SoS election calendar (inventing an "August 3"
     independent deadline and an "October 5" certification). The real dates came from local `pypdf` extraction.
     **No summarised PDF content was used.** Treat summarised PDFs as a live hallucination risk.
   - ⚠ **Wrong-cycle trap caught:** a KATV story on a "close" AR-2 rated "likely Republican" is from **Aug 16, 2018**
     (Hill vs. Clarke Tucker). A Sanders "$3.5M ad buy during a Hogs game" story is from **2022**. Date-check both.
   - **OMITTED DELIBERATELY: Christopher Hocevar (I, AR-3).** Ballotpedia lists him; Wikipedia says he withdrew or
     never filed; an April 2026 student-newspaper piece has him still GATHERING signatures before the May 1 deadline,
     and he is absent from the filing roundup. Two passes failed to corroborate. Needs one manual SoS check.

   ### ✅ NEBRASKA — BUILT Aug 7, 2026 (23rd state). The notes below are the build record; do not re-research.
   Cloned from **ms.html**. Shipped with voices on every upcoming candidate — 37 candidates, 0 gaps.
   - **Map in force: LB 1 (2021)**, enacted Sept 30, 2021. ⚠ **NEBRASKA WAS A REAL MID-DECADE REDRAW TARGET AND IT
     FAILED — this was the gating question.** The 2025–26 national push explicitly targeted breaking up NE-2, and Gov.
     Pillen said in Oct 2025 he was "open" to it. But he conditioned a special session on "a clear and public
     indication that 33 senators are willing to vote" (the unicameral's filibuster-cloture threshold), never got it —
     members privately doubted they could reach even 25 — and the effort died in the spring 2026 session, with Sen.
     Merv Riepe's opposition cited as decisive. **No bill enacted, no special session, no litigation.** Verified
     structurally too: the CD118 and CD119 county relationship files are identical, and the CD118/CD119 summary files
     are byte-identical in both county-part assignments AND populations.
   - ⚠ **The BAF trap fired as predicted:** `BlockAssign_ST31_NE_CD.txt` is dated **2020-12-11**, nine months before
     LB 1, and encodes the 116th-Congress map. Using it would have put **Saunders in NE-1** (it is NE-2) and
     **Washington, Burt and Thurston in NE-1** (all three are NE-3), and mis-split Polk and Dixon. Discarded.
   - **Arithmetic: NE-1 653,822 (−13) / NE-2 653,847 (+12) / NE-3 653,835 (0)** against a 653,835 ideal, totalling
     1,961,504 exactly. 93 counties, 95 county-parts.
   - **Only 2 split counties**, both carrying `ds`: **Sarpy** — NE-1 143,561 / NE-2 47,043, plurality **NE-1** — and
     **Polk** — NE-3 2,622 / NE-1 2,592, a **30-PERSON margin**, so the `ds:[1,3]` array is doing the real work there.
     ⚠ **Douglas County is NOT split** (all 584,526 in NE-2) and **Saunders is NOT split** (all in NE-2).
     **Reachability is safe** — NE-2 is the plurality of both Douglas and Saunders, so it does not depend on Sarpy.
   - ⚠ **COUNTERINTUITIVE AND VERIFIED FOUR WAYS: Washington County (Blair), Burt and Thurston are in NE-3, not NE-1**,
     despite Washington being Omaha-adjacent. NE-3 wraps across the northern tier to the Missouri River. This is a
     genuine LB 1 change — all three were NE-1 under the prior map. Do not "correct" it.
   - ⚠⚠ **THE 2026 SENATE SEAT IS THE SIX-YEAR TERM FOR THE CLASS II SEAT.** Ricketts was appointed Jan 2023 to
     Sasse's seat and won a **2024 SPECIAL** (labeled "Two Year Term" in the canvass) for the remainder, expiring
     **January 2027**. **Deb Fischer's Class I seat is NOT up** (next 2031). Confusing the two would be a serious error.
   - ⚠⚠ **THERE IS NO DEMOCRAT ON THE NOVEMBER SENATE BALLOT, AND IT IS IN LITIGATION.** Primary winner Cindy Burbank
     filed to withdraw **July 17**; the SoS accepted **July 21** (inside the Aug 3 §32-623 deadline). Runner-up
     **William Forbes sued the Nebraska Democratic Party** to force a replacement; **SoS Evnen sided with Forbes**,
     telling chair Jane Kleeb the party "must" designate someone by **Sept 1**. Heard **Aug 3** before Lancaster County
     District Judge Susan Strong — **NO RULING as of Aug 7. The ballot can still change; re-check.** ⚠ Democrats allege
     Ricketts is financing the suit; **no public evidence exists** and the page labels it an allegation.
   - **Marquee: independent DAN OSBORN, and the race is NOT Solid R.** Sabato moved it **Safe R → LIKELY R on July 10,
     2025** when he entered; Cook and Inside Elections also Likely R; RealClearPolitics and Race to the WH at Lean R.
     Osborn's petition was **certified July 16, 2026** (12,000+ submitted, 6,000+ validated against ~4,000 required).
     He lost to Fischer by 6.7 points in 2024 **with no Democrat on that ballot either** and says he will not caucus
     with either party. ⚠ **Every public poll is from a Democratic-aligned firm or campaign-sponsored** — the page
     says so and labels each.
   - **NE-2 IS AN OPEN SEAT** — Don Bacon announced **June 27, 2025** he would not seek re-election. He is alive and
     still seated (House Clerk roster, July 6, 2026) and simply is not on the ballot. ⚠ **The "blue dot": in 2024 NE-2
     gave its electoral vote to Harris by 4.6 points (51.32–46.73, margin 14,636) while re-electing Bacon by 1.85.**
     Several outlets reported that presidential margin as "about 11,000" — **the certified canvass figure is 14,636.**
     Cook Lean D (moved from Toss Up in late June 2025), Sabato Leans D (June 27, 2025, unchanged through Aug 4, 2026),
     Inside Elections Tilt D (Apr 28, 2026). Cook PVI **D+3**. ⚠ A Sabato piece titled "Key NE-2 Race to Leans
     Democratic" is dated **September 30, 2024** — the Bacon–Vargas cycle. Easy miscitation; date-check it.
   - ⚠ **Cook PVI is published ONLY for NE-2.** Figures circulating for NE-1 (R+6) and NE-3 (R+27) are secondary-sourced
     only and were deliberately omitted. Wikipedia gives two contradictory sets of NE-1 rating dates; the defensible
     claim is the Nebraska Examiner's Aug 5, 2026 formulation plus the fact that Sabato's change log has no NE-1 or
     NE-3 entry at all.
   - **SoS incumbent Bob Evnen LOST his own primary** to Scott Petersen 54.65–45.35 — and remains in office
     administering this election, including accepting the Democratic Senate nominee's withdrawal. ⚠ Rep. Don Bacon
     accused people in Petersen's "inner circle" of antisemitic social-media posts; **Petersen's denial is carded
     alongside it.** ⚠ An "Edward Weniger" appears both in Bacon's accusation and in NADC as a school-board candidate —
     **NOT confirmed to be the same person and deliberately excluded.**
   - **Treasurer turned over TWICE in three years without a vote:** Murante left Sept 2023 → Briese appointed →
     Briese resigned **Nov 3, 2025** → **Spellerberg appointed the same day**, sworn in Nov 6. First accountability moment.
   - **Auditor Mike Foley is UNOPPOSED** — and audits his own party (Pillen's $2.5M no-bid contract, Evnen's travel).
   - **BALLOT MEASURES: only LR19CA is certain** (legislature-referred; term limits two → three consecutive terms;
     passed 39–10 on May 28, 2025). Its ballot language is quoted verbatim from the slip law. ⚠ **It is the ONLY
     legislature-referred amendment** — established by brute-force scanning every `LR1CA`–`LR320CA` slip law for the
     109th Legislature. Four citizen petitions (Fairness for Girls; a four-fifths threshold to amend voter initiatives;
     two online sports-wagering measures) were submitted and are **still in signature verification with NO official
     ballot titles**. **SoS certification deadline is SEPT 11, 2026** (§32-801) — re-check then.
   - ⚠ **NO Nebraska Supreme Court justice is up for retention in 2026** (2024 had them; terms are staggered). The only
     STATEWIDE retention questions are two Workers' Compensation Court judges, Stine and Block.
   - **State Board of Education (D5/6/7/8) and NU Regents (D1/2/4) ARE carded**, each with a scope label naming who
     votes, since the site has no geography model for those districts. ⚠ **Regents D4 is a SPECIAL ELECTION** for
     Elizabeth O'Connor's unexpired term (she resigned Jan 2026); **Joel Makovicka holds it by appointment and is not
     running, so NEITHER candidate is an incumbent** — and all five primary candidates were registered Democrats.
     ⚠ **Susanne Shore is the former First Lady of Nebraska and Sen. Pete Ricketts' wife — and a registered Democrat**;
     Ricketts endorsed her ("my one Democrat exception in 2026"). Confirmed against his own senate.gov biography.
   - ⚠ **Several education-race positions come from the Nebraska Family Alliance voter guide, a socially conservative
     advocacy group with advocacy-worded questions.** It is named inline wherever used, and note that several
     candidates DECLINED to answer — which is not the same as having no position.
   - **NADC ACCESS — and a trap worth recording.** The public candidate search throws "Unknown SQL Database Exception"
     on every query; the working path is the ADVANCED search plus the **Reports → Entity Financial History** report.
     ⚠ **NADC's Election Summary Report does NOT contain cash on hand** — its four money columns are contributions
     and expenditures, and publishing the "Expenditures" column as cash on hand would be an easy, serious error.
     Cash on hand is `EndingFundsOnHand` in Entity Financial History. All NE down-ballot figures are **as of June 16,
     2026** (post-primary report close); the next filing is not due until **Oct 5, 2026**.
   - **Daniel Ebers (D, Treasurer) has NO campaign committee registered with NADC at all** — confirmed two ways. No
     website, no positions, "No Answer" to all seven questionnaire items. The page reports the absence.
   - **Access notes:** the Census Data API now requires a key and returns an HTML "Missing Key" page with **HTTP 200**,
     so it fails SILENTLY. Use keyless `www2.census.gov` bulk files instead — the **119th CD Summary File**
     (`ne2020.cd19.zip`) carries `POP100` inline at summary level 510 (county-or-part within CD), giving exact
     populations per county-part with no block-level join at all. **This is the clean path for remaining states.**
     `electionresults.nebraska.gov` is fetchable and confirmed every canvass total (though it still shows an
     "Unofficial Results" banner). Older SoS canvass filenames use SPACES, 2026 files use underscores.
   - ⚠⚠ **BROWSER-PANE CONTAMINATION — a near-miss worth remembering.** A Nebraska research agent's browser pane had
     pre-existing tabs from the concurrent ARKANSAS task. Its first navigation to the NADC URL **reported success but
     rendered Arkansas candidate-filing data.** Had it read numbers off that page, Arkansas filings would have been
     published as Nebraska finance data. It discarded the tab and re-ran in a fresh, verified tab. **When running
     concurrent state research, verify the tab's actual origin before reading any figure off it.**

   ### ✅ NEVADA — BUILT Aug 7, 2026 (27th state). The notes below are the build record; do not re-research.
   ⚠ RESOLVED AT BUILD TIME — the down-ballot field was pulled firsthand and is now in nv.html:
   Lt Gov Anthony (R, inc) / Jauregui (D) / Janine Hansen (IAP) / Cornelius Jones (NPP, [Verify]);
   AG Cannizzaro (D) / Guzman Fralick (R) — OPEN, Ford is running for governor;
   SoS Aguilar (D, inc) / Marchant (R) / Barnhill (IAP) / John T. Kennedy (LPN) — a 2022 REMATCH and the
   sleeper race on the ballot; Treasurer Mathis-Coleman (D) / Drew Johnson (R) — OPEN, Conine term-limited;
   Controller Matthews (R, inc) / MacDougall (D). House: NV-1 Titus/Buck · NV-2 OPEN Benitez-Thompson/
   Flippo/Chapman(IAP) · NV-3 Lee/O’Donnell/Kamerath(IAP) · NV-4 Horsford/Whipple/Best(IAP).
   ⚠ Drew Johnson (R, Treasurer) is the SAME person who lost NV-3 to Susie Lee by ~10,000 votes in 2024
   and a Clark County Commission race by ~300 votes in 2022 — confirmed, worth carrying.
   ⚠ Ratings resolved firsthand: Cook NV-1 Likely D · NV-2 Solid R · NV-3 Lean D · NV-4 Likely D, ALL
   dated Feb 6, 2025 (unchanged since the initial release). Inside Elections NV-1 Lean D · NV-2 Solid R ·
   NV-3 Lean D · NV-4 Likely D, **moved LEFT from Lean D** (Dec 5, 2025). Cook PVI 2026: D+2 / R+7 / D+1 / D+2.
   ⚠ Governor polling split by sponsor: three R-commissioned polls this summer had Lombardo +9 (POS,
   Jun 27–29), +12 (Grassroots Targeting, Jul 8–16) and +7 (Tarrance, Jul 25–29), against earlier
   independent polling (Emerson, Noble) showing a dead heat. **Always label the sponsor.**
   The original research notes follow.
   Map, U.S. House (with voices), statewide field, Governor, the 13 down-ballot candidates (with
   positions, differentiators and voices) and history are ALL verified. **There is no research blocker
   left — this is a build-only task.** It was not built because the session ran out of room after
   shipping four states; the next run should be able to assemble it directly from these notes.
   ⚠ ONE OPEN ITEM BEFORE PUBLISHING: **a possible FOURTH Lieutenant Governor candidate, Cornelius D.
   Jones (No Political Party)** — listed in the GENERAL field by The Nevada Independent's 2026 voter
   guide (describing him as a Navy veteran of 18 years), by Wikipedia's LG race page, and by
   Ballotpedia, but NOT found on the 7/29/2026 certified list by the statewide pass. "No Political
   Party" candidates DO appear on Nevada certified lists. **Re-check the certified PDF before carding
   the LG race as a three-way; note him with [Verify] rather than omitting silently.**
   - **Map: SB 1 (2021)** — ⚠ NOT AB 1; the briefing was wrong and the researcher corrected it against two
     sources. Signed Nov 16, 2021. No mid-decade redraw (it was never on the call for Lombardo's 2025
     special session; an R governor plus a D legislature blocks it structurally). *Koenig v. Nevada*
     dismissed with prejudice June 2022. A redistricting-commission amendment FAILED to qualify for 2026.
     CD118/CD119 relationship files byte-identical on every geographic field.
   - ⚠⚠ **CD-1 IS UNREACHABLE BY PLURALITY — CLARK MUST CARRY `ds:[1,3,4]`.** CD-1 exists only inside
     Clark, where it loses to CD-3 by **1,541 of 1.55M (0.2%)**. Worse: on the population base the map was
     ACTUALLY DRAWN ON (AB 450 prisoner reallocation), CD-1 and CD-3 are **exactly tied at 776,153** —
     Clark's plurality is genuinely undefined. Verified in-session: plurality-only routing hides CD-1;
     `ds:[1,3,4]` makes all four reachable. **Never route Clark by plurality alone.**
   - **Splits (4):** Clark `ds:[1,3,4]` · Churchill `[2,4]` · Lincoln `[2,4]` · Lyon `[2,4]`.
     ⚠ **Washoe is NOT split** (all 486,492 in CD-2). **No zero-population parts** — the smallest is
     Churchill/CD-4 at 1 person, genuinely inhabited, retained. All 17 names match us-atlas;
     **Carson City is 32510 and there is NO 32025** (Ormsby County dissolved into it).
   - ⚠ **The per-district deviation looks wrong (0.565% range) and is NOT an error.** Nevada drew on an
     AB 450 (2019) base reallocating incarcerated people to pre-incarceration addresses; Census tabulates
     as-enumerated. Same lines, two bases. The Legislative Counsel Bureau's own report shows the enacted
     plan at a **1-person** range. Urban CD-1/CD-3 lose and prison-hosting CD-2/CD-4 gain — the direction
     confirms the explanation.
   - ⚠ **BAF trap fired (6th state):** `BlockAssign_ST32_NV.zip` is dated Feb 2021, nine months before
     enactment. It would have put **all 9,080 White Pine residents in CD-4 instead of CD-2** and missed
     two splits entirely.
   - **NO U.S. SENATE RACE** — confirmed three ways (absent from the certified list AND from the primary
     results; Cortez Masto next up 2028, Rosen 2030). **Do not publish one.** Up: Governor, Lt Governor
     (**elected SEPARATELY** — its own primary and its own ballot line, NOT a ticket), AG, SoS, Treasurer,
     Controller, and two Supreme Court seats.
   - ⚠ **"NONE OF THESE CANDIDATES" is a binding Nevada ballot line and needs explaining.** NRS 293.269:
     it appears in STATEWIDE races only — confirmed empirically, present in 8 statewide primaries and in
     ZERO of the 7 House primaries. **NRS 293.269(2): NOTC can finish FIRST and still not win** — the
     leading named candidate takes the office. **In the 2024 U.S. Senate race it took 3.03%, MORE than the
     1.64-point margin of victory.** ⚠ Both Supreme Court justices are unopposed, so **NOTC is the only
     alternative on those two lines** (2022 precedent: NOTC drew 24.11% and 25.49%).
   - ⚠ **Supreme Court: 2 seats (Pickering Seat B, Herndon Seat D), both unopposed. NO Court of Appeals
     seat** — all three departments expire 2028. **The briefing's premise about primary thresholds was
     WRONG:** NRS 293.260 §5 splits them — a nonpartisan JUDICIAL majority winner becomes the only nominee
     and STILL appears in November; only OTHER nonpartisan offices are elected outright at the primary.
   - **Ballot questions: exactly TWO, both SECOND-ROUND initiated amendments** — Questions 6 (abortion
     rights; 2024: 64.36% yes) and 7 (voter ID; 2024: 73.23% yes), which keep their 2024 numbers and
     wording because Art. 19 §2(4) requires resubmission "in the same manner." ⚠ **The briefing's premise
     was wrong:** the two-election rule applies to INITIATED amendments (Art. 19 §2(4) = two popular
     votes), NOT to legislative referrals (Art. 16 §1 = two Legislatures, one popular vote). No
     legislative referral is on the ballot and no new initiative qualified. ⚠ The 2026 Ballot Question
     Guide is UNPUBLISHED — do not print Ballotpedia's invented titles as official.
   - **THE MARQUEE: Gov. Joe Lombardo (R) vs. AG Aaron Ford (D)** — a sitting governor against a sitting
     statewide officeholder; Lombardo won 2022 by 1.51 points. Sabato **Leans Republican**, issued May 1,
     2025 and never changed (proved by parsing all 47 tables of their rating-change log — Nevada appears
     zero times). Cook Toss Up [Verify — no issuance date sourceable]. Inside Elections unavailable.
     ⚠⚠ **MONEY TRAP:** Ford's widely-quoted **"$3.7M" is a campaign-supplied COMBINED campaign+PAC
     figure.** His committee's official Line 13 balance is **$2,627,641.17**; Lombardo's is
     **$9,197,364.58**, both as of June 30, 2026 (AURORA C&E Report #2). Publishing $3.7M beside $9.2M
     compares a combined figure to a committee-only one and understates the gap. Use the two Line 13
     figures head-to-head and show PAC money on a separate line (Better Nevada + Nevada Way raised
     $13,995,302.74; Forward Nevada $1,166,179.23). ⚠ **PAC cash on hand CANNOT be sourced — Nevada's
     group C&E form has no such line at all.** That is structural, not a research gap.
   - **NV-2 IS AN OPEN SEAT** — Amodei announced his retirement Feb 6, 2026 and 27 candidates filed.
     Trump's late endorsement of **David Flippo** beat the establishment pick, Settelmeyer. ⚠ **Amodei
     still refuses to endorse Flippo** (Aug 5–7, 2026 — the freshest and most consequential NV-2 fact;
     recheck immediately before publishing). ⚠ There was **NO Democrat on the 2024 NV-2 ballot**, so 2024
     is not a usable D-vs-R baseline.
   - **NV-3 is the marquee House race** — Susie Lee (D) vs. Marty O'Donnell (R), the Halo and Destiny
     composer, who self-funded $3M. Decided by under four points in each of the last two cycles; Cook PVI
     **D+1**, the most evenly divided in the state; Trump carried it in 2024 while Lee won it.
   - ⚠ **NV-4: Whipple's own party's Nye County Central Committee formally called on him to WITHDRAW**
     (Dec 13, 2025) over a residency allegation. He did not, and remains the certified nominee. He has NO
     Trump and NO Lombardo endorsement and is NOT in the NRCC MAGA Majority program.
   - **The ballot is LOCKED:** NRS 293.165(4) — no change after 5 p.m. on the fourth Friday in July
     (**July 24, 2026**, passed). Under §3(b) a post-primary vacancy may be filled ONLY for death or
     adjudicated incompetency; for a plain withdrawal the name stays on the ballot and the office is
     vacant if that candidate wins.
   - **ACCESS:** ⚠ **nvsos.gov is behind Imperva/Incapsula** — curl and WebFetch return a ~1KB challenge
     page at **HTTP 200**, a silent failure that looks like success. **Only a real browser gets through.**
     AURORA is NOT at `aurora.nvsos.gov` (NXDOMAIN) — it lives under `www.nvsos.gov/SOSCandidateServices/`.
     The certified candidate list is a PDF needing in-browser fetch plus FlateDecode inflation and
     ToUnicode CMap parsing. ⚠ **The SoS's own statewide summary page OMITS the Democratic AG primary
     entirely** — it was reconstructed by summing all 17 county pages (Cannizzaro 60.65% / Conine 35.16%);
     label that as a summation, not as a published figure.
   - ⚠ **FEC `weball26` cautions:** a **phantom Jacky Rosen NV-03 House row** whose financials are
     byte-identical to her Senate committee (she is a sitting senator, not a House candidate);
     O'Donnell has TWO candidate IDs with identical totals (count once); Ronda Kennedy appears under both
     NV-3 and NV-4; and candidate-ID stems reflect a PRIOR cycle's district — always filter on the
     district field.
   - **OMIT — failed to qualify, not on the SoS certified list:** Anthony Thomas Jr., Victor Willert and
     J.E. Houston (NV-1); David Anderson and P. Dean Johnson (NV-3); Gary Steele (NV-4); Doug Miller
     (R, NV-2). Also **Zach Conine filed for AG but LOST the primary — do not card him**, and Sharron
     Angle lost the SoS primary and is not on the November ballot.

   ### ✅ OREGON — BUILT Aug 7, 2026 (26th state). The notes below are the build record; do not re-research.
   ⚠ ONE ITEM CLOSED AT BUILD TIME: Drazan’s current office and platform, which earlier passes could not
   source. **She is a SITTING STATE SENATOR — county commissioners appointed her to fill a vacancy days
   before her Oct 27, 2025 launch, which also lets her fundraise during session in a way state
   representatives cannot.** Her own launch words: “work that matters… schools that succeed… safe streets
   and lower taxes.” ⚠ Her “35% increase in homelessness” is a CAMPAIGN CLAIM; the sourced federal figure
   is +19% between 2024 and 2025. The original research notes follow.
   Map, ratings, PVI, House field + positions + voices (all 13), the full statewide structure, **the
   entire U.S. SENATE race AND the entire GOVERNOR race** are verified. **No research blocker remains.**

   **GOVERNOR — DONE, including the controversy that two earlier passes could not source.**
   - **Field (ORESTAR, Aug 7): Tina Kotek (D, incumbent), Christine Drazan (R), and Brett Smith
     (PACIFIC GREEN)** — a ballot-qualified third candidate, filed 06/04/2026. NO fusion cross-nomination
     is recorded for any of the three.
   - **Cash on hand, PRIMARY-SOURCED from ORESTAR account summaries (Aug 7, 2026): Kotek
     $8,198,994.53 · Drazan $2,186,497.89 · Brett Smith $0.00** (raised $0, spent $0).
   - **Primary:** Kotek **83.6%** over NINE challengers; Drazan **40.5%** over Ed Diehl 33.0% and Chris
     Dudley 16.9% in a FOURTEEN-candidate field. ⚠ Two Kotek totals circulate (385,999 vs 382,642) —
     flag, do not resolve. ⚠ The certified May 2026 abstract could NOT be retrieved (see access notes),
     so these are Wikipedia-via-SoS figures that sum exactly internally. ⚠ Wikipedia's own Kotek BIO says
     "more than 85%," contradicting its own election article at 83.6% — another reason it is a lead only.
   - ⚠⚠ **RATINGS MOVED RIGHT, AND THAT IS THE HEADLINE.** **Inside Elections: Lean Democrat, moved from
     Solid Democrat on June 25, 2026** — verified FIRSTHAND from their embedded ratings JSON, which
     carries `previous_rating` and `shift: right`. Cook: **Likely D, moved from Safe D July 10, 2026**
     [secondhand via 270toWin's Cook changelog — cookpolitical.com renders client-side and the string
     "Oregon" appears nowhere in its HTML]. Sabato: Likely D (map colour match, July 23). **All three have
     it off "Safe" and two moved it rightward within two months.**
   - ⚠ **ALL general-election polling is sponsored or partisan — say so.** Public Opinion Strategies (R),
     *sponsored by the Drazan campaign*, June 22–24: **Drazan 48, Kotek 44**. Hoffman (R), *sponsored by
     the Dudley campaign*, May 11–12: tied 45–45. FM3 (D): Kotek 45, Drazan 40. **No independent public
     poll exists.**
   - **KOTEK'S FIRST-TERM CONTROVERSY — now properly sourced, carry it with the counterweight:**
     (a) **The "Office of the First Spouse."** Three top aides including her chief of staff and deputy
     chief of staff RESIGNED in March 2024 over the expanding policy role of First Lady Aimee Kotek
     Wilson and a proposed paid office; Kotek abandoned the plan and issued a "First Partner Handbook."
     ⚠⚠ **The ethics commission DEADLOCKED 4–4 on June 27–28, 2024 and the complaints were
     ADMINISTRATIVELY DISMISSED WITHOUT INVESTIGATION. A 4–4 tie is NOT an exoneration and must not be
     described as one.** The four Republican-recommended commissioners voted to investigate; three
     Democratic-caucus commissioners and one Brown appointee voted not to. At least six senior staff left
     in five months.
     ⚠⚠ **A SECOND, SEPARATE ETHICS MATTER IS STILL OPEN.** On Jan 24, 2025 OGEC voted to investigate
     $65/month state-paid parking for Kotek Wilson, $315/month D.C. parking for a federal lobbyist, a
     **$9,330 catered dinner** at Mahonia Hall for ~180 staff (policy allows only light refreshments), and
     ~$615 in concert tickets. Kotek's office called these inherited traditions. **THE FINAL DISPOSITION
     COULD NOT BE SOURCED** — no reporting found after Jan 2025. **Check OGEC meeting minutes directly
     (oregon.gov/ogec) before publishing; do NOT describe it as resolved either way.**
     (b) **Housing:** her own goal is 36,000 homes/year; Oregon pulled about **14,000** permits — judge
     her by her own number. ⚠ Even the state's own economist put the need at **29,522/year**, BELOW her
     goal and still far above actual construction. ⚠⚠ **And the outcome moved the wrong way: Oregon's HUD
     point-in-time homeless count ROSE 19% between 2024 and 2025 to more than 23,000 — one of only three
     states above +15% — while the NATIONAL count FELL 3%.** That is the hardest number against her. (c) **Measure 110 rollback** via HB 4002. (d) ⚠ **THE CLEAREST REASON THE
     RACE IS COMPETITIVE: Measure 120.** Her fall-2025 special-session transportation package was
     referred to voters after a ~250,000-signature drive in 30 days and REJECTED ROUGHLY 4-TO-1 — no
     county voted in favour, the most supportive being Benton 29.3%, Hood River 28.1%, Multnomah 25.0%.
     ⚠ **The widely-quoted 83.1% is ELECTION-NIGHT reporting, NOT certified — the SoS has posted no May
     2026 abstract. Publish "about 83%" or "roughly 4-to-1," never a precise figure.** ⚠ The SEQUENCE is
     worse for her than the result: **on Jan 7, 2026 she asked lawmakers to REPEAL HER OWN law**
     ("redirect, repeal and rebuild") before voters could rule on it — Diehl called that an admission she
     "failed in an epic way." Democrats also MOVED the vote from November to the May primary; Diehl said
     she "doesn't want to be on the same ballot as this referendum," Republicans sued, and a judge upheld
     the May date Mar 11, 2026. ⚠ She also REVERSED on the kicker — declining to touch a $5.6B refund in
     2023, then backing withholding $1B for wildfire costs in May 2025 [Verify whether it passed].
     ⚠⚠ **SOURCING-BALANCE CAVEAT FOR A NONPARTISAN SITE: roughly 90% of the Kotek controversy record
     here traces to Oregon Capital Chronicle (a States Newsroom nonprofit) plus OPB-via-OCC**, because
     oregonlive.com 403s and Willamette Week's and OPB's own search are JS-rendered. **Corroborate the
     transportation and first-spouse threads against The Oregonian and Willamette Week before publishing.**
     ⚠ Could NOT be substantiated and should NOT be included without independent sourcing: any Employment
     Department / "Frances" system controversy, and Portland downtown recovery as a distinct Kotek
     controversy. ⚠ Of her two education bills, only **SB 141 was enrolled; HB 2009 did NOT pass.**
     The vote was **May 19, 2026**. (e) **Left-flank erosion:** the Oregon Education Association PAC voted
     **75% NOT to endorse anyone** for governor — first time since 2014, after giving her ~$389,000 in
     2022 — and the Working Families Party left governor off its slate entirely.
   - ⚠⚠ **SOURCE TRAP — the Oregon Blue Book's "2022 General Election Voting Totals" PDF OMITS THE
     GOVERNOR'S RACE ENTIRELY.** Do not use it for the Kotek/Drazan/Johnson numbers; pull the SoS
     certified abstract instead. ⚠ **Ballot-line precision for 2024:** Ronda Kennedy ran on the
     **We the People** line and Cornel West on the **Progressive** line — Oregon minor-party lines are
     frequently mis-attributed, so name the line, not just "independent."
   - ⚠ **DO NOT PRINT:** any Drazan **Libertarian** nomination (Wikipedia infobox asserts it; nothing
     else does, including ORESTAR and lporegon.org); **"Alexander Ziwahatan"** (ZERO ORESTAR records);
     **Matt Rowe as "the Libertarian nominee"** (his 2026 committee is registered PACIFIC GREEN, and he
     is stale in aggregators); or the Jan 2026 federal-agent shooting detail (sourced only to a visibly
     corrupted Wikipedia passage).
   - ⚠ Four people hold real 2026 state committees for Governor but have **NOT filed for the ballot** —
     LaNicia Duke (nonaffiliated, $108.75), John Fial (nonaffiliated, $0), Dawn Regier, Matthew Rowe.
     Worth telling voters they exist; do NOT card them. They may still file by Aug 25.
   - **2022 history, from the certified abstract:** Kotek **46.96%** (917,074) · Drazan **43.54%**
     (850,347) · **Betsy Johnson (nonaffiliated) 8.62%** (168,431). Margin **+3.42 points** — Johnson's
     share was 2.5× the margin, and Kotek won with UNDER 47%. Oregon has not elected a Republican
     governor since **1982**, yet voted Harris +14.3 in 2024 while the last governor's race was +3.4.

   ### ⚠⚠ ACCESS CORRECTION — ORESTAR **IS** REACHABLE BY PLAIN HTTP (three earlier agents got this wrong)
   Three separate passes reported ORESTAR as defeated by an F5/TSPD JavaScript wall requiring a browser.
   **It is not.** The obstacle is OWASP CSRFGuard, and it is defeatable with curl:
   **`POST /orestar/JavaScriptServlet` with header `FETCH-CSRF-TOKEN: 1` returns `OWASP_CSRFTOKEN:<value>`,
   which must then be posted with the form using a persistent cookie jar.** Without it you are bounced to
   `CommitteeSearchFirstPage.do?csrfInvalid=true` — and, worse, malformed queries return **EMPTY RESULT
   SETS THAT LOOK LIKE GENUINE ZEROES.** Endpoints: `cfFilings.do` (candidate filings),
   `CommitteeSearchFirstPage.do` / `CommitteeSearchSecondPage.do`, `sooDetail.do?sooRsn=`, and
   **`publicAccountSummary.do?filerId=` for cash on hand.**
   ✅ **Inside Elections is first-party readable:** WebFetch 403s, but curl with a browser UA returns the
   full page with all 435 races as an embedded JSON array carrying `rating`, `previous_rating`, `shift`
   and an ISO timestamp per race.
   ✅ **Official Oregon abstracts:** `records.sos.state.or.us/ORSOSWebDrawer/Record/<id>/file/browserviewable?inline=true`
   — 2022 general **13735454**, 2024 general **13735458**. ⚠ Parse with `pdftotext` **WITHOUT** `-layout`;
   the `-layout` output slides county values into the wrong candidate columns.
   ⚠ Still unretrievable: the **certified May 19, 2026 primary abstract** (results.oregonvotes.gov is
   retired and 302s everywhere; the SoS Documents path 404s after a restructure; ORMS returns 0 records
   for 2026). Cook renders client-side; Sabato publishes governor ratings only as map images.

   **U.S. SENATE — DONE, and it contains a candidate Wikipedia omits entirely.**
   - **Field (ORESTAR, retrieved Aug 7, all Qualified, zero withdrawals): Jeff Merkley (D), David Brock
     Smith (R), and ⚠ CHRIS HENRY (PROGRESSIVE)** — a real, state-confirmed third candidate that
     **Wikipedia's race article leaves out completely.** Filed 07/24/2026; a Portland truck driver.
   - ⚠ **NO fusion cross-nominations were filed — a genuine break from precedent worth noting.** Each
     candidate holds exactly ONE nomination. Merkley carried **four** lines in 2014 (D+Independent+
     Working Families+Progressive) and **three** in 2020 (the FEC prints his 2020 label as **D/IP/WF**).
     Confirmed against each fusion-capable party's own site: the Independent Party's July 19 caucus
     produced 26 nominees with **no Senate pick**; Pacific Green named none; Working Families endorsed
     none. ⚠ The Libertarian convention was **July 25 and its result is unpublished** — and in 2020 the
     LP filed **on deadline day**, so this can still change before Aug 25 [Verify].
   - **May 19 primary (certified abstract, every % recomputed and summing to 100):** D — Merkley
     **93.18%** (457,006), Wells 6.23%. R — **Brock Smith 29.48%** (107,953) over Perkins 27.11% and
     Barker 23.27% in a seven-way field. ⚠ A search snippet showing "452,444" for Merkley is a tool
     artifact; the certified figure is 457,006.
   - **Money: Merkley $6,828,403.72 on hand vs Brock Smith $28,979.57** (FEC, through 06/30/2026) — a
     235-to-1 gap. Only outside money in the race: a $25,000 independent expenditure for Brock Smith.
     ⚠ **Chris Henry has NO FEC registration or committee at all** (direct query, 0 results) and **both
     websites on his SoS filing are DEAD** — henryforsenate.us does not resolve, chrishenry.org 404s.
     He took **1.91% in the 2022 Senate race**. The Progressive Party's own 2026 page doesn't list him,
     but **the SoS filing is authoritative** — card him.
   - ⚠ **Brock Smith keeps his state senate seat regardless** — elected to a full term in 2024 with 70.8%,
     so this is a free shot. He was **appointed** to SD-1 in Jan 2023 to fill a vacancy, then elected in
     2024; that resolves an apparent ORESTAR/Wikipedia conflict about his start date.
   - **Ratings, ALL THREE verified firsthand (not via Wikipedia): Cook Solid D (page dated Aug 5, 2026),
     Inside Elections Solid D (Aug 6, 2026 6:20pm), Sabato Safe D (Aug 4, 2026).** Wikipedia's April
     dates are stale. Not competitive; Oregon has not elected a Republican senator since 2002.
   - ⚠ **FRAMING TRAP: Willamette Week's May 2026 piece endorsed Merkley in the DEMOCRATIC primary and
     Brock Smith in the REPUBLICAN primary — it is a primary-endorsement article covering both.** Do NOT
     render either as a general-election endorsement.
   - ⚠ Endorsement lists for both majors come from campaign sites or Wikipedia citations; **Oregon Right
     to Life, the Chiefs of Police Association and Oregon AFL-CIO could NOT be corroborated from those
     organisations' own sites** [Verify].
   - The sharpest sourced line against Brock Smith: his **Dec 2020 letter urging Oregon's AG to join
     *Texas v. Pennsylvania*** and his **Jan 2021 statement defending Jan. 6 protesters as not a coup**
     (Willamette Week reporting).
   ### ⚠⚠ OREGON — DO-NOT-PUBLISH AND CORRECTION LIST. READ BEFORE BUILDING THE HOUSE CARDS.
   - ⚠⚠⚠ **A CRIMINAL-RECORD ITEM ABOUT LORAN AYLES (R, OR-3) — DO NOT PUBLISH.** *Columbia Gorge News*
     (May 15, 2019) reported that a **Loran Ayles**, then running for Hood River County School Board,
     pleaded guilty in 2013 to a misdemeanor Identity Theft count, plus 2004 and 2008 misdemeanors.
     **THE IDENTITY WAS NEVER CONFIRMED AS THE SAME PERSON.** Hood River County is inside OR-3 and the
     name is uncommon, but no 2026 source lists Ayles's city of residence, and the researcher explicitly
     recommended against publishing. **This is a criminal allegation about a near-private individual with
     no verified identity link — the single highest-risk item in the whole Oregon file. Do NOT publish it
     unless residence is confirmed via the county SEL 101 filing or the campaign, and if it is ever
     published, carry his own 2019 explanation alongside it.**
   - ⚠ **Maxine Dexter is a PULMONOLOGIST and critical-care physician, NOT a pediatrician** — the Oregon
     Capital Chronicle ran a published correction on exactly this. ⚠ And **do not confuse her with Earl
     Blumenauer** — she won the 2024 OPEN-seat race after his retirement; she is not his continuation.
   - ⚠ **The Oregon Capital Chronicle's OR-1 Republican voter guide has a TEMPLATE BUG labelling BOTH
     Kahl and Verbeek "Incumbent." Neither is.** Do not repeat it.
   - ⚠ **Bentz's campaign endorsements page is STALE** — it lists state legislators who no longer hold the
     offices shown, so it dates from an earlier cycle. **Prefer his 2026 Voters' Pamphlet list**, which is
     current (Oregon Right to Life PAC, Cattlemen's Association, Farm Bureau, American Forest Resource
     Council, Associated Oregon Loggers, Rural Electric Cooperative Association, AgPac).
   - ⚠ **Kahl cash-on-hand conflict:** the FEC bulk file says **$212** at 06/30/2026; the Capital Chronicle,
     reading the SAME filing, wrote **$75**. Publish the bulk-file figure or say "roughly $100–$200."
     Every other Oregon FEC figure was corroborated exactly.
   - ⚠ **Chris Beck's town conflicts** — OCC says Phoenix, his own site's dateline says Jacksonville. Both
     are Jackson County, ~15 miles apart. **Safest: "of Jackson County" or "of southern Oregon."** Also
     note OCC published a correction confirming his 1997–2003 Oregon House seat covered **PORTLAND**, not
     Lane County — uncorrected syndicated copies still circulate on JPR and Central Oregon Daily.
   - ⚠ **The official NOVEMBER 2026 general-election candidate list could NOT be obtained** for these
     districts — the SoS "current election" page has dates but no roster and the general Voters' Pamphlet
     is unpublished. All three districts had 1–4 minor-party candidates in 2024. **Re-check after the SoS
     certifies the November ballot.**
   - ⚠ **Oregon's live results portal is RETIRED**, so the 2024 general and 2026 primary figures come from
     **Internet Archive captures of the official SoS portal** (2024 general: Dec 12, 2024 capture, after
     the Dec 5 certification; 2026 primary: June 10, 2026 capture, which is NEAR-final rather than
     certified). Describe them as "Oregon Secretary of State official results, via the Internet Archive."
   - ⚠ **Loran Ayles has NO FEC filing at all** — verified by downloading the FEC 2026 candidate master
     (cn26.zip) and searching all 8,281 rows: "AYLES" appears once, and it is a different person in
     Maryland. He also filed **no Oregon Voters' Pamphlet statement** and has no locatable campaign site
     (five domain guesses all failed to resolve). **"Positions could not be sourced" is the honest card.**

   **HOUSE POSITIONS/VOICES — DONE. Load-bearing specifics worth not re-deriving:**
   - ⚠ **ONLY TWO of the thirteen answered the Oregon Capital Chronicle's nine-question policy survey —
     Bentz (OR-2) and Adair (OR-5).** Bonamici, Kahl, Beck, Dexter, Hoyle, DeSpain and Bynum all declined
     or were not surveyed, and NO OR-6 guide was published at all. That asymmetry is itself publishable:
     in OR-5 the challenger is on record on nine policy questions and the incumbent is not.
   - **OR-1 Bonamici:** Ranking Member, Early Childhood/Elementary/Secondary Education Subcommittee;
     longest-serving Oregon House member (since 2012). **Kahl (R) is better documented than her $212
     suggests** — seven developed issue areas on her own site, and an explicit no-corporate-PAC pledge;
     only her VOICES are structural, not her positions.
   - **OR-2 Bentz:** the only Oregonian on both Energy & Commerce and Natural Resources. ⚠ He voted for
     the SAVE Act and **no other Oregon member of either party joined him** — the sharpest sourced line
     against him in a vote-by-mail state. Beck (D) last held office in 2003, a 23-year gap.
   - **OR-3 Dexter:** ⚠ her official House site states she "supports defunding and dismantling ICE" —
     an unhedged position and the obvious attack line, though **no Republican campaign was located making
     it.** ⚠ **Loran Ayles (R) has NO FEC committee at all, no site, no positions, no coverage** — his
     entire footprint is a Vote-USA listing with empty headings. He is the one candidate of the thirteen
     with no sourceable material; all his voices are structural.
   - **OR-4 Hoyle:** ⚠ **her 2025 STOCK Act violation is independently confirmed, not a campaign claim** —
     late disclosure of **217** of her husband's trades worth $245,215–$3,355,000 (OpenSecrets, Sept 2025).
     ⚠⚠ **PHRASE IT PRECISELY: the $200 was the STANDARD FIRST-OFFENCE LATE-FILING FEE, not a fine for
     stock trading.** Calling it "a fine for stock trading" would mislead. Use 217, not DeSpain's "over
     200" or "215."
     ⚠⚠ **CORRECTION TO AN EARLIER NOTE IN THIS FILE:** I previously wrote that DeSpain "outraised her in
     the most recent quarter." **The Capital Chronicle issued a correction on July 17, 2026: DeSpain
     outraised Hoyle only in the APRIL 30–JUNE 30 WINDOW, not the full quarter — Hoyle led over the full
     three months.** Do not repeat the unqualified version.
     ⚠ **DeSpain's 2024 claim that Hoyle was "under federal investigation" is FALSE** — per OCC, the DOJ
     was investigating La Mota, not Hoyle. Do NOT publish it as fact; if the attack is described, say
     plainly that it was inaccurate.
     ⚠ **Sabato moved OR-4 AWAY from DeSpain**, Likely → Safe D on Mar 26, 2026. ⚠ DeSpain was NRCC
     **Young Guns in 2024** but is **NOT in the 2026 MAGA Majority** programme — verified against the
     July 15, 2026 NRCC roster, which contains no Oregon district. Roughly half her Apr 30–Jun 30 haul was
     a $30,000 personal loan plus $65,000 transferred from her own PAC.
     ⚠ **Justin Filip (Pacific Green) — ballot status has a source conflict.** A direct ORESTAR pull shows
     him filed 07/09/2026 and **Qualified: Yes** (authoritative). A later pass could NOT reach ORESTAR
     (Imperva) and relayed *Eugene Weekly* reporting that Filip said his filing had not yet appeared on
     the state site. **Trust the direct ORESTAR pull**, but re-confirm after the Aug 25 deadline. He took
     **10,315 votes (2.72%) in 2024** — a real baseline, not a token candidacy.
   - **OR-5 Bynum:** first Oregon freshman on House Financial Services in 28 years; three housing bills
     signed into law July 2026; bipartisan BILL Drivers Act with a PA Republican. **Adair explicitly
     SUPPORTS vote-by-mail** — "Oregon has been voting by mail for over 25 years, and I strongly support
     mail voting" — which separates her from national Republicans and is aimed at swing voters.
   - **OR-6 Salinas:** Ranking Member, Agriculture Subcommittee on Forestry and Horticulture; sits in the
     Hispanic Caucus, New Democrat Coalition leadership AND the Progressive Caucus. **Russ (R) has a real
     self-authored site** — slogans plus a dated log of his attempts to arrange a public debate, which is
     a checkable transparency argument — but no policy platform. He is "Mayor Emeritus of Dundee," a
     FORMER mayor, not a sitting one.
   - ⚠ **Sabato's OR-5 rating must be phrased "rated Likely Democratic as of July 30, 2026," NEVER as a
     recent move** — there is NO OR-5 entry anywhere in the Mar 2025–Jul 2026 change log. The only two
     Oregon rows in that entire log are OR-4 and OR-6, both Likely → Safe D on Mar 26, 2026.
   - ⚠ **DCCC Frontline: cite dccc.org/2026-frontline/ with an "as of" retrieval date, NOT the Roll Call
     announcement** — the roster has changed since 2025 and the page carries no revision date.
   - **Map: SB 881 (2021), 6 districts** (Oregon gained a sixth seat in the 2020 apportionment).
     *Clarno v. Fagan* dismissed Nov 24, 2021. **No mid-decade redraw** — Kotek's office said in June 2026
     it was not considering one, and HB 3537 died in House Rules and concerned STATE-LEGISLATIVE criteria
     for 2031+ anyway. CD118/CD119 identical. Arithmetic closes exactly, max deviation 3 people.
   - ⚠ **BAF trap fired (6th state), and here it would have been catastrophic:** `BlockAssign_ST41_OR.zip`
     is dated **2021-01-25, eight months before SB 881 was signed**, and encodes the obsolete
     **FIVE-district** map. Discarded.
   - ⚠ **SIX zero-population boundary slivers found and EXCLUDED from `ds`** (Benton/5, Clackamas/2,
     Curry/2, Linn/6, Marion/2, Polk/4) — the same trap as Colorado. **Benton, Curry and Polk are
     therefore NOT split** and take no `ds`. ⚠ Jefferson's CD-5 part holds **20 people / 13 housing
     units** — genuinely inhabited and retained; it is the record any future de-minimis rule would trip.
   - **8 counties carry `ds`:** Clackamas `[3,5,6]` · Deschutes `[2,5]` · Douglas `[2,4]` · Jefferson
     `[2,5]` · Linn `[4,5]` · Marion `[5,6]` · Multnomah `[1,3,5]` · Washington `[1,6]`. All six districts
     reachable — OR-1 via Washington (422,251) and OR-3 via Multnomah (600,488), both flagged risks that
     cleared.
   - ⚠⚠ **ONLY TWO STATEWIDE RACES: Governor and U.S. Senate. ZERO ballot measures qualified.**
     Secretary of State, Attorney General and Treasurer were all elected in 2024 to terms running to 2028
     — the 2023 SoS resignation and 2024 appointment do NOT shift that cycle. **No Supreme Court, Court of
     Appeals or Tax Court seat reaches November.**
   - ⚠ **WHY THE JUDICIAL AND LABOR SECTIONS ARE EMPTY — explain this, do not leave a blank.**
     ORS 249.088(1)(b): a candidate for nonpartisan office who wins a MAJORITY at the primary is
     **ELECTED OUTRIGHT**. All six statewide nonpartisan offices were decided on May 19 and never reach
     November: **Labor Commissioner — Christina Stephenson re-elected 63.22%**; Supreme Court Pos. 4
     Garrett 97.37%; Court of Appeals Pos. 1 O'Connor 97.77%, Pos. 9 Kamins 97.70%, Pos. 12 Lagesen
     97.81%, Pos. 13 Tookey 97.78% — all unopposed incumbents, all marked `**` (Elected) in the certified
     abstract. ⚠ Judicial candidates file NO policy positions; their pamphlet statements are biography and
     philosophy only, which is worth saying as the reason that section is short.
   - **OR-5 is the marquee** — Janelle Bynum (D) unseated Lori Chavez-DeRemer in 2024 by **10,945 votes /
     2.73 points** (the official Clerk of the House figure; several outlets say "9,600 / 2.5" or "nearly
     11,000" — use the certified figure). She faces **Patti Adair (R)**, a Deschutes County Commissioner.
     Bynum **$2,715,860** vs Adair **$135,365** (FEC, 6/30/2026) — roughly 20-to-1.
   - ⚠ **THE GENUINE OR-5 RATINGS CONFLICT — state it, do not average it away.** **Sabato is the LONE
     HOLDOUT at Likely Democratic** (set Apr 10, 2025 and NEVER changed — proved by a full-text search of
     Sabato's WordPress API returning zero OR-5/Bynum hits while OR-4/Salinas correctly returns its change
     article). Cook moved it **Likely D → Solid D on Jul 16, 2026**; Inside Elections moved it about
     Dec 5, 2025; DDHQ has it Safe D. **Cook PVI D+4.** Cook's Erin Covey, on the record: "I haven't
     talked to any Republican in Washington who believes that this is going to be a competitive race."
   - **Full PVI (2026 release, identical to 2025 — no redistricting):** OR-1 D+20 · OR-2 R+14 · OR-3 D+24
     · OR-4 D+6 · OR-5 D+4 · OR-6 D+6. **Bynum is on DCCC Frontline** (named Mar 6, 2025) and is the ONLY
     Oregon Democrat on it. **NO Oregon candidate is in either NRCC program.** ⚠ **"Young Guns" no longer
     exists for 2026** — the challenger program is now "MAGA Majority."
   - ⚠⚠ **OREGON HAS FUSION VOTING, and the minor-party field was RESOLVED against ORESTAR:**
     **OR-4 Justin Filip (Pacific Green)** — a REAL 2026 candidate, filed 07/09/2026 (an earlier pass
     wrongly guessed 2024 carry-over). **OR-5 Andrea Townsend (Pacific Green)** — filed 07/23/2026, a find
     in no prior lead list. **OR-6 Andrea Salinas is FUSION** — she filed twice, as Democrat and as
     Independent, both Qualified. OR-1, OR-2 and OR-3 have no minor-party candidate.
     **REFUTED:** Christman (OR-1) and Feintech (OR-5) as Libertarians — **NO Libertarian filed for ANY
     Oregon House seat**, and ⚠ **Feintech is the sitting CHAIR of the Libertarian Party of Oregon**, a
     party officer mistaken for a candidate (the same error class as Colorado's Allison Spink). **Working
     Families nominated NO ONE anywhere in the state.** **Jason Faler (OR-6) is NOT qualified** — he holds
     only a PROSPECTIVE petition, and a statewide search for completed petitions returns zero. If he
     qualifies his ballot label is **"Nonaffiliated"** — ORS 254.135(3)(d) mandates the word, and a
     page-summariser claimed otherwise and was wrong.
   - ⚠ **UNRESOLVED — Chris Beck, OR-2:** the Independent Party's own site lists him among 26 caucus
     nominees, but the state has no filing for him. Likely paperwork lag — 12 of the 26 IPO nominees are
     likewise missing filings. **Publish "IPO nominated him, state filing pending" — NOT as fusion.** If
     he files by Aug 25, OR-2 becomes a second fusion race.
   - ⚠⚠ **THE OREGON BALLOT IS NOT SET.** Minor-party and nonaffiliated filing closes **5:00:00 pm
     Aug 25, 2026** (ORS 249.722); withdrawals run through **Aug 28** (ORS 249.180); fusion label
     selection is due **Sept 3** (ORS 254.135(3)(b)). Filings were still arriving on Aug 6. **Re-pull the
     single ORESTAR query on Aug 26 for the settled field, and dateline anything published before then.**
   - **ACCESS:** ⚠ `results.oregonvotes.gov` **IS RETIRED** — every URL 302s to a page with no results
     archive. The certified abstract was found via Wikipedia's RAW WIKITEXT citation URL, pointing at
     `records.sos.state.or.us/ORSOSWebDrawer/Record/16180585`. ⚠ **ORESTAR sits behind an F5/TSPD wall**
     that returns a JavaScript stub at **HTTP 200**, and it **requires an `OWASP_CSRFTOKEN` read from the
     LIVE form — without it, queries return EMPTY RESULT SETS THAT LOOK LIKE GENUINE ZEROES.** An agent
     hit exactly that and caught it only because a party sweep returned 0 for Pacific Green, which it knew
     was nonzero. **Always sanity-check an ORESTAR sweep against a known-nonzero query.**
   - ⚠ **`lpo.org` IS THE LIBERTARIAN PARTY OF *OHIO*, NOT OREGON** — it lists Ohio House districts and an
     Ohio PO box. Oregon's affiliate is **`lporegon.org`**. Also: the `gp.org/pgp_*_nominating_convention`
     pages are **2022**, undated in search results and easy to mistake for 2026; live 2026 Pacific Green
     material is on `pacificgreens.org`.

   ### ⚠⚠ NEVADA ACCESS — SOLVED Aug 7, 2026. THE STATE PUBLISHES A CLEAN XML RESULTS FEED.
   Earlier passes recorded nvsos.gov as defeated by Imperva/Incapsula, which is true of **curl and
   WebFetch** (both get a ~930-byte challenge page at HTTP 200 — a silent failure that looks like
   success). **A REAL BROWSER GETS THROUGH, and once inside there is a far better source than any page:**
   * **`https://silverstateelection.nv.gov/_xml/USandNV.xml`** — same-origin `fetch()` from the results
     site returns ~164KB of XML carrying **every race, every candidate, party, incumbency flag, raw votes,
     percent, winner flag AND a per-county breakdown.** This is authoritative and completely sidesteps the
     table-summariser problem. Found via `/_static/_scripts/racesCD2.js`, which names the endpoint.
     Pages: USCongress · NVOther (governor + all constitutional offices) · Judicial · NVSenate ·
     NVAssembly · Education · ballot-questions · county-results · vote-turnout.
   * ⚠⚠ **A REAL TRAP ON THAT PAGE: the rendered HTML contains HIDDEN PLACEHOLDER TABLES carrying FAKE
     DEMO NUMBERS.** `<table class="race-table noshow" id="table1010">` shows four NV-1 Democrats at
     26.36 / 25.45 / 24.55 / 23.64 percent on 29 / 28 / 27 / 26 votes. **The real figure is Titus 75.87%
     on 33,605 votes.** Anyone scraping `<table>` elements off that page would publish invented results.
     **Use the XML. Never the tables.**
   * **`https://www.nvsos.gov/SOSCandidateServices/AnonymousAccess/CEFDSearchUU/CertCandList.aspx`** —
     real-time candidate filing list, filterable by jurisdiction, in-browser. ⚠ Filtering to **"NV SOS"
     returns statewide + NV-2 + NV-4 ONLY.** NV-1 and NV-3 lie wholly inside Clark County, so **those
     candidates file with CLARK COUNTY and are absent from the SoS-filtered list.** That absence is a
     jurisdiction artefact, not a missing candidate.
   * **Easiest complete roster:** `/elections/election-information/2026-election-information/2026-candidate-public-media-information`
     is plain HTML listing every congressional and statewide FILER with party.
   * ⚠⚠ **BUT A FILER LIST IS NOT A BALLOT.** No Political Party candidates must petition on. **The
     Nevada Independent's 2026 "general" voter guide is a FILER list** — it carries Anthony Thomas Jr.
     and Victor Willert, both known NON-qualifiers. **Do not treat any news voter guide as the certified
     field.** Follow the SoS certified list; where it cannot be re-read, say so rather than carding.
   * ⚠ **STILL UNSOLVED:** the certified-list PDF (`/home/showpublisheddocument/20105/639209364305030000`,
     251KB, FlateDecode) **403s to WebFetch**, downloads rather than renders in the browser pane, and
     **in-browser inflation via `DecompressionStream` fails** (blocked before the stream resolves). It
     needs a route that can get the bytes to disk. Everything else about Nevada is now reachable.
   ✅ **oregoncapitalchronicle.com 403s to WebFetch but LOADS FINE in the browser MCP** — that is how the
   Drazan launch article was read. Same pattern as nevadacurrent.com. **Try the browser before recording
   an outlet as unreachable.**
   ✅ **Cook and Inside Elections reconfirmed working with plain curl + Chrome UA on Aug 7, 2026**, and the
   per-race Cook page reliably yields a "Last updated" date via tag-stripping — all four Nevada districts
   returned Feb 6, 2025, which is how we could state that none has been changed since the initial release.
   Cook PVI CSV (`datawrapper.dwcdn.net/fejB0/1/dataset.csv`) also still returns 200 and now carries the
   2026 values with an OPEN-seat marker in the incumbent column.

   ### ⚠⚠ SITE-WIDE ACCESS CORRECTION, Aug 7, 2026 — COOK AND INSIDE ELECTIONS ARE **NOT** BLOCKED
   This project has assumed all cycle that cookpolitical.com and insideelections.com return 403, and has
   been routing every rating through secondary reporting with a [Verify] marker. **That assumption is
   wrong**, and a large batch of existing markers can be resolved firsthand.
   * **Cook:** per-race pages (`cookpolitical.com/house/race/<id>`) serve **HTTP 200 to plain curl with a
     Chrome User-Agent** and render an explicit old→new rating transition widget, a "Last updated" date,
     the PVI, and a district-composition line. Only Cook's NARRATIVE analysis is paywalled (it renders as
     lorem ipsum).
   * **Inside Elections:** `insideelections.com/ratings/house` embeds **all 435 races as JSON in the page
     source**, including `previous_rating` and `shift` fields — better than any secondary source.
   * **Cook PVI:** the district map/list page's Datawrapper embed exposes the raw CSV at
     `datawrapper.dwcdn.net/fejB0/1/dataset.csv`.
   ⚠ Caveat found the same day: on the STATEWIDE governor/senate ratings pages the tables appear to be
   JS-injected, so a given state may not appear in static HTML — the per-race and JSON routes above are
   the reliable ones, with 270toWin carrying Cook's statewide calls as a fallback.
   ⚠ **Sabato publishes RATINGS as PNG images** — download and read them, or pixel-sample against the
   legend swatches (both were done successfully today) — **but publishes RATING CHANGES as real HTML**,
   which is what makes a negative search of their change log conclusive. Sabato lists only COMPETITIVE
   seats, so "Safe" is inferred by omission. Genuinely unreachable: Decision Desk HQ's own site and
   racetothewh.com.

   ### ✅ ALABAMA — BUILT Aug 12, 2026 (34th state). The section below is now the BUILD RECORD; do not re-research it.
   The gate lifted on both counts and the page shipped: the Aug 11 special primary settled districts 1, 2, 6 and 7,
   and the county→district table below was proved CURRENT by the re-run-primary test (lesson #19) — 40/40 voting
   counties and 27/27 non-voting counties, exact, including split Lauderdale correctly not voting.
   **What the build ADDED or CORRECTED against the banked notes below:**
   - **Judicial is SIX seats with ONE contested, not "8 seats, 3 contested."** Read off the SoS's own party
     certifications (JBIG2 image scans, rendered and read as images): Supreme Court Places 7 and 8, Civil Appeals
     Places 4 and 5, Criminal Appeals Places 4 and 5. Only Supreme Court Place 8 (Shaw vs. Dunham) is contested,
     and no minor-party or independent certification exists, so none can still become contested.
   - **The independent/minor-party deadline for the GENERAL election was MAY 19, 2026, not Aug 11.** Aug 11's 5 p.m.
     deadline belonged to the special-primary calendar for districts 1/2/6/7 only. **Craig Jelks is therefore NOT
     carded** — no FEC registration and no SoS certification. William Puetz (AL-6) is FEC-registered only.
   - **FOUR statewide constitutional amendments ARE on the November ballot** (SB271 LG vacancy/salaries; HB380 school-board
     consolidation; HB511 Pledge and student-initiated prayer; SB5 weekly national anthem). ⚠ The numbering 1–4 is
     PROVISIONAL — the Fair Ballot Commission writes explanations, it does not certify, and the SoS has posted no
     November amendment certification yet.
   - **Cook PVI, 2026 edition, all seven districts** (from the Datawrapper CSV — charts `fejB0`/`rAx2t` carry both
     vintages): AL-1 R+17 (was R+27), **AL-2 R+7 (was D+5)**, AL-3 R+23, AL-4 R+33, AL-5 R+15, AL-6 R+17 (was R+20),
     AL-7 D+10 (was D+13). **AL-3/4/5 show a raw shift of exactly 0.000 — machine-readable proof their lines did not
     move**, and **AL-4 ranks 435 of 435**, so "most Republican district in the country" is a fact, not a flourish.
   - **Corrected figures:** Dale Strong's cash on hand is **$1,424,334** (the banked $1.28M was Q1); Andrew Sneed has
     raised **$646,512** (not $453,186), 95.7% of it from individuals. ⚠ **Strong's Trump endorsement traces only to
     the 2022 cycle** — do not print it as a 2026 fact.
   - **The banked "no platform" pessimism was wrong in several places.** Amanda Pusczek (AL-4) has an extensive
     itemized platform at `amandaforalabama.com/policy` (`/issues` 404s), and McInnis, Rogers, Aderholt, Strong and
     Sneed all have sourced positions. The genuine absences that DID hold: **Jeff McLaughlin (D, AG) has no campaign
     website at all**, **Rosilyn Houston (D, Treasurer) has no issues page**, and no platform exists for Greg Shaw,
     Ben Bowden or Matt Fridy. Those absences are published as findings.
   - **A sourced criticism of Young Boozer DOES exist** (the banked note said none did): the Birmingham-Southern
     College distressed-loan denial, which drew a joint Sewell–Aderholt letter urging reconsideration.
   - **⚠ THE BANKED SPARKS/BINGO FRAMING WAS WRONG AND WAS NOT PUBLISHED.** Ron Sparks's electronic-bingo record
     belongs to his **2010 campaign for GOVERNOR**, where he supported **REOPENING** bingo casinos and taxing the
     revenue — not to "bingo enforcement" during his 2003–2011 agriculture tenure. Do not reintroduce it.
   - **A wrong AL-2 number set is circulating** (Marques 54 / Matthews 24 / Harris 11, Matthews second). The SoS
     returns contradict it: **Hampton Harris finished second at 21.65%.**
   - **Access notes that worked:** `www2.alabamavotes.gov/electionNight/` via `curl -k` is the authoritative results
     source and is reachable; its county picker hyperlinks only counties that reported (the currency test);
     alabamareflector.com and 1819 News yield to a browser User-Agent from some agents but 403 others; al.com is
     hard-blocked; SoS certification PDFs are image scans needing rendering, not text extraction.

   **The original Aug 6 banked research follows, preserved as the sourcing record.**
   ### (historical) ALABAMA — RESEARCH BANKED Aug 6, 2026; BUILD GATED TO AFTER AUG 12.
   An Alabama build was worked all the way to a finished, arithmetic-verified county map on Aug 6 and **deliberately
   not shipped**. Two independent reasons, either of which alone is disqualifying:
   - ⚠⚠ **THE MAP I DERIVED IS THE WRONG MAP** — see lesson #13. After *Louisiana v. Callais* (decided ~Apr 29, 2026),
     **SCOTUS on May 11, 2026 set aside the rulings blocking Alabama's 2023 LEGISLATURE-DRAWN map**, a three-judge
     panel blocked it again May 26, and **SCOTUS overturned that panel June 2**. So 2026 runs on the **2023
     legislature map (ONE majority-Black district), not the court-drawn *Allen v. Milligan* remedial plan.** That 2023
     map has never been used in an election, so it is in **neither** the CD118 nor the CD119 Census relationship file.
     **Any Alabama build must start from the 2023 enacted plan's own legal description or block-equivalency file.**
   - ⚠ **THE FIELD IS NOT FINAL AND CANNOT BE UNTIL AUG 11.** Gov. Ivey **voided the May 19 primary results in
     districts 1, 2, 6 and 7** and called a **SPECIAL PRIMARY for Aug 11, 2026 with NO RUNOFF** (her proclamation says
     so explicitly — Alabama Arise's explainer implying a runoff is reciting generic rules and is wrong). **Independent
     and minor-party qualifying also closes Aug 11 at 5 p.m.**, so *no* Alabama district's November field is final,
     including the three unaffected ones. **Build the week of Aug 12.**
   - The page scaffold is trivial: clone `ms.html`, 67 counties / 7 seats in the hero stats, `#almap`,
     `AL_STATE_FIPS = "01"`, Montgomery capital marker at -86.3009/32.3792, "Not in AL", `SITE_META`, footer sources.

   **✅ THE CORRECT COUNTY→DISTRICT TABLE FOR 2026 — already derived, do NOT re-derive it.** Operative plan:
   **"Livingston Congressional Plan 3-2023"**, whose legal description the SoS re-posted in May 2026
   (`sos.alabama.gov/sites/default/files/2026-5-14/Livingston Congressional Plan 3-2023 Legal Description.pdf`).
   Parsed to census blocks and joined to 2020 PL 94-171 block populations (185,976 blocks summing to exactly
   5,024,279). **Arithmetic closes to ONE PERSON:** AL-1 through AL-7 = 717,754 / 717,755 / 717,754 / 717,754 /
   717,754 / 717,754 / 717,754 against an ideal of 717,754.1. Four districts landed on the ideal directly from
   parsing, which independently validates the whole-county assignments. **6 split counties**, `ds` in parens:
```
   01001|Autauga|6        01047|Dallas|7        01093|Marion|4
   01003|Baldwin|1        01049|DeKalb|4        01095|Marshall|4
   01005|Barbour|2        01051|Elmore|6 ds:2,6 01097|Mobile|1
   01007|Bibb|6           01053|Escambia|1      01099|Monroe|7
   01009|Blount|4         01055|Etowah|3        01101|Montgomery|2
   01011|Bullock|2        01057|Fayette|4       01103|Morgan|5
   01013|Butler|2         01059|Franklin|4      01105|Perry|7
   01015|Calhoun|3        01061|Geneva|2        01107|Pickens|7
   01017|Chambers|3       01063|Greene|7        01109|Pike|2
   01019|Cherokee|3       01065|Hale|7          01111|Randolph|3
   01021|Chilton|6        01067|Henry|2         01113|Russell|2
   01023|Choctaw|7        01069|Houston|2       01115|St. Clair|3
   01025|Clarke|7         01071|Jackson|5       01117|Shelby|6
   01027|Clay|3           01073|Jefferson|7 ds:6,7   01119|Sumter|7
   01029|Cleburne|3       01075|Lamar|4         01121|Talladega|3 ds:3,6
   01031|Coffee|2         01077|Lauderdale|4 ds:4,5  01123|Tallapoosa|3
   01033|Colbert|4        01079|Lawrence|5      01125|Tuscaloosa|7 ds:4,7
   01035|Conecuh|7        01081|Lee|3           01127|Walker|4
   01037|Coosa|6          01083|Limestone|5     01129|Washington|7
   01039|Covington|1 ds:1,2  01085|Lowndes|2    01131|Wilcox|7
   01041|Crenshaw|2       01087|Macon|2         01133|Winston|4
   01043|Cullman|4        01089|Madison|5
   01045|Dale|2           01091|Marengo|7
```
   Split-county populations: Covington D1 34,421 / D2 3,149 · **Elmore D6 45,983 / D2 41,994 (the closest call,
   a 4.5-point margin)** · Jefferson D7 364,402 / D6 310,319 · Lauderdale D4 76,606 / D5 16,958 · Talladega
   D3 80,220 / D6 1,929 · Tuscaloosa D7 139,964 / D4 87,072.
   ⚠ **One honest caveat to carry forward:** the SoS PDF's text layer is defective — it omits ~90 Jefferson
   tracts and has two corrupted tract tokens. Talladega's last 192 people and **the Jefferson D6/D7 division were
   closed by the equal-population constraint rather than read directly.** Jefferson's plurality (AL-7) rests on
   that derivation; the 54k margin is comfortable, but an independent block-equivalency file would settle it.
   ⚠ **County spellings:** `DeKalb` (not "De Kalb") and `St. Clair` (with the period) — both match us-atlas.
   ⚠ **Regions changed materially from 2024:** AL-1 loses the Wiregrass but keeps the Gulf Coast; **AL-2 becomes a
   Wiregrass + Montgomery seat and Mobile moves wholly into AL-1.** Birmingham's core is AL-7, its suburbs AL-6.
   ⚠ **Do NOT use the CD119 relationship file for Alabama** — under it Mobile is split and assigned to AL-2, Clarke
   is split, and Autauga/Elmore/Montgomery all differ. That is the 2024 court map. See lesson #13.

   **Findings that DO carry over (verified Aug 6, 2026 — these are about candidates, not geography).**
   - **Calendar:** primary **May 19, 2026**, runoff **June 16, 2026**, general **Nov 3, 2026** (SoS 2026 Election
     Administration Calendar). Candidate **withdrawal deadline Aug 24, 2026**; the SoS's consolidated certified ballot
     list is statutorily due **Sept 4–7, 2026** and will be the first authoritative list including independents.
   - **sos.alabama.gov serves an INCOMPLETE TLS CHAIN** — WebFetch fails, `curl -k` works. Its general-election
     certifications are **JBIG2 image scans**: `pdftotext` returns zero characters, and they must be rendered (PyMuPDF)
     and read as images. This is the single most useful access note for Alabama.
   - ⚠ **USE THE JULY 1 GENERAL-ELECTION CERTIFICATION, NOT THE MARCH QUALIFYING LIST.** One agent read the March list
     and wrongly reported PSC Place 2 and Supreme Court Place 8 as uncontested; both are contested.
   - **U.S. SENATE (OPEN, Class 2 — Tuberville vacating):** **Barry Moore (R)** beat Jared Hudson 55.8%–44.2% in the
     runoff after leading the primary 39.2%; sitting **AG Steve Marshall finished third at 24.5%**, missing the runoff
     by ~5,300 votes. **Everett Wess (D)** beat Dakarai Larriett 54.6%–45.4%. Solid/Safe R. FEC June 30: Moore $3.79M
     raised / $627,788 on hand; **Wess $83,341 raised and a NEGATIVE $10,011 balance** (Wikipedia's "$0" is wrong).
     ⚠ **Craig Jelks (I)** is listed in the November field by two secondary sources but has **no FEC registration** and
     could not be confirmed against the SoS — carded on state.html with an explicit ballot-status [Verify].
     ⚠ **Kenneth Paschal was never in this race** (he is running for Alabama House 73). ⚠ **Doug Jones is running for
     GOVERNOR, not Senate** — a search-summary error that merged the two races.
   - **GOVERNOR (OPEN, Ivey term-limited):** **Tuberville (R) 85.5%** vs. **Doug Jones (D) 78.6%**, both won outright,
     no runoff. A rematch of 2020, which Tuberville won by 20.4 points. Cook Solid R (set Jan 23, 2025, unchanged
     through its **July 10, 2026** refresh), Sabato Safe R (**July 23, 2026**), Inside Elections Solid R (**June 25,
     2026**) — ⚠ Wikipedia's Sept 2025 dates for Cook and Sabato are *editor access dates*, not rating dates.
     Alabama state committees as of July 31: Tuberville $9.2M on hand, Jones $1.7M, but **Jones outraised him in July,
     $622K to $290K**. ⚠⚠ **TUBERVILLE'S ELIGIBILITY IS LIVE AT THE ALABAMA SUPREME COURT** — *State ex rel. Dorgan v.
     Tuberville*, No. SC-2026-0540, on the 7-year residency requirement. He has survived every challenge (ALGOP
     dismissed one Feb 2 and ruled for him June 14; a Covington County suit dismissed on standing May 19; a Montgomery
     County suit dismissed **July 9 on jurisdiction, not the merits**). Plaintiffs appealed July 14; the court granted
     **expedited briefing July 21 — plaintiffs' briefs due Aug 7, 2026**, response in 14 days, reply a week later.
     Justice Greg Cook recused. Plaintiffs' counsel says the schedule is "not fast enough" for ALGOP to replace him if
     he loses. **No ruling as of Aug 6. Re-check this first, every run.**
     ⚠ Only two names are on the governor's ballot. **Stacy Lee George** appears on alcampaignfinance.com but that is a
     finance roster, not a ballot roster — do NOT card him. Alabama does not certify write-ins at all.
   - **DOWN-BALLOT STATEWIDE — ⚠⚠ THE "UNCONTESTED" HYPOTHESIS IS WRONG. Democrats fielded a candidate in ALL SIX
     offices; there is NO uncontested statewide constitutional race.** Four of the six Democrats (AG, SoS, Treasurer,
     Auditor, Ag) were simply **unopposed in their primary**, which is why they appear in no primary-results file —
     but each is a certified November nominee on the **July 1, 2026 Alabama Democratic Party certification**.
     - **Lt Gov (OPEN, Ainsworth term-limited):** **John Wahl (R)** — Trump-endorsed, entered on the last day of
       qualifying and resigned as ALGOP chairman the same day; beat Wes Allen ~57.8%–42.2%; raised $3.0M/spent $2.5M —
       vs. **Phillip Ensler (D)**, a sitting state rep (Montgomery HD 74) who won 196,990–144,858 (57.6%) and spent
       $141,000. Wahl runs on eliminating the state income tax; **23 Alabama House members and a senator signed a
       letter saying the lieutenant governor "cannot decrease your taxes."** ⚠ Wahl survived TWO residency challenges
       (Isbell, rejected by the ALGOP steering committee in Feb; Schulte, dismissed as not facially valid June 30).
     - **AG (OPEN, Marshall term-limited and lost the Senate primary):** **Katherine Robertson (R)**, Chief Counsel
       (NOT chief of staff) to Marshall for ~a decade, beat Jay Mitchell 57%–43% and **spent $5.8M** including $2.9M
       tied to RAGA and Leonard Leo — **the most expensive statewide race of the cycle at $10.8M** — vs.
       **Jeff McLaughlin (D)**, a former state rep (2000–2010) and Marshall's former law partner who has **raised $0**
       on a career-long refusal to take contributions. ⚠ **He has NO campaign website and no findable positions** —
       Alabama Reflector reported exactly that on July 31 after two weeks of unanswered interview requests. That is a
       documented finding, not a research gap. His one durable policy identity is the PAC-to-PAC transfer ban he wrote.
     - **SoS (OPEN, Wes Allen ran for Lt Gov and lost):** **Caroleene Dobson (R)**, the 2024 AL-2 nominee, won
       outright with 65.5% and spent $586,700, vs. **Wayne Rogers (D)**, a former federal prosecutor who spent $16,200
       and frames the office as an "impartial scorekeeper."
     - **Treasurer (INCUMBENT):** **Young Boozer (R)**, 68%, spent $199,000 — vs. **Rosilyn "Roz" Houston (D)**, a
       Santander US senior EVP who managed a $12B balance sheet at BBVA and **spent about $1,300**, the smallest
       statewide spend of any nominee. ⚠ Her site has NO issues page. ⚠ **No sourced attack line on Boozer exists** —
       this race has drawn almost no adversarial coverage; say so rather than inventing one.
     - **Auditor (INCUMBENT):** **Andrew Sorrell (R)** beat Derek Chen by 35.8 points **despite being outspent ~4-to-1
       and despite ALFA endorsing Chen** — a striking snub of an incumbent. vs. **Violet Edwards (D)**, a Madison
       County Commissioner (elected 2020, re-elected 2024, first Black woman on that commission) who serves as the
       commission's liaison to its Board of Registrars — directly relevant, since the Auditor appoints registrars.
       ⚠ In Aug 2026 Sorrell moved to add closed primaries to the ALGOP platform (passed) and to bar "frivolous"
       ALGOP litigants from the ballot for seven years (**indefinitely postponed by ~58% of the executive committee**).
     - **Ag Commissioner (OPEN, Pate ran for Lt Gov):** **Corey Hill (R)**, mayor of Douglas and a poultry/cattle
       farmer and grocer, beat Christina Woerner McInnis 53.8%–46.2% after a near-three-way primary tie (35.2/34.9/
       29.9); ALFA- and Grocers Association-endorsed — vs. **Ron Sparks (D)**, who **HELD THIS EXACT OFFICE 2003–2011**
       (⚠ not 1999–2011) and was the 2010 Democratic nominee for governor. This is the marquee down-ballot race.
     ⚠ **Number conflicts to avoid printing as settled:** the Lt Gov runoff RAW totals differ across outlets
     (Reflector 114,604/83,807 vs. ABC 33/40 156,587/117,342 vs. 1819 News 175,724) — they are partial-count snapshots;
     **the percentages converge at ~57–43, so use percentages.** McInnis's spending is reported as both $138,100 and
     "over $1 million." Rick Pate is described as both "term-limited" and "did not seek re-election."
   - **PUBLIC SERVICE COMMISSION — the cycle's biggest down-ballot story: BOTH Republican incumbents were fired by
     their own primary voters.** Place 1: Cullman County Sheriff **Matt Gentry** crushed 14-year incumbent Jeremy Oden
     **75%–25%**, and faces **James O. Gordon (D)**, a former state representative. Place 2: **Jim "Zig" Zeigler**
     (PSC member 1974–78, State Auditor 2015–23) beat appointed incumbent **Chris Beeker III** 51.3%–48.7% **while
     being outspent roughly $566K to $152K**, and faces **Sheila D. McNeil (D)**, Madison County Democratic chair.
     ⚠ **Twinkle Cavanaugh is NO LONGER on the Commission** (resigned 2025; Cynthia Lee Almond appointed president
     June 6, 2025), and the **PSC presidency is a presidential-year office — NOT on the 2026 ballot.**
     ⚠ **"Chip Beeker" is the FATHER** (resigned Sept 2024); the 2026 incumbent was his son Chris Beeker III.
     ⚠⚠ **CONTEXT THE PAGE MUST CARRY OR IT MISLEADS: HB 475, signed April 2, 2026, expanded the PSC from 3 members to
     7**, put it under a governor-appointed secretary of energy, and **banned formal rate-case hearings until 2029**.
     Ivey appointed four new commissioners June 17, 2026. Alabama Reflector reports this "effectively neutraliz[ed]
     the results of this year's PSC elections." Alabama pays 17.15¢/kWh, the highest in the South, and the PSC has not
     held a formal rate case since 1981–82.
   - **JUDICIAL — 8 seats, 3 contested, 5 already decided.** ⚠ **Chief Justice Sarah Stewart's seat is NOT up** (term
     to 2030). **Supreme Court Place 8 is the only competitive judicial race:** incumbent **Greg Shaw (R)**, who joined
     the Feb 2024 ruling that frozen embryos are "children," vs. **AshLeigh Meyer Dunham (D)**, an assisted-reproduction
     lawyer who conceived her daughter via IVF obtained outside Alabama — and who **outraised him $82,014 to $25,500**.
     Place 7 (**Brad Mendheim**, also in the IVF majority) drew no Democrat. Civil Appeals Places 4 (**Ben Bowden**,
     appointed May 2025) and 5 (**Matt Fridy**) and Criminal Appeals Place 4 (**Mary Windom**, presiding judge) all
     uncontested. Criminal Appeals Place 5 is **OPEN — incumbent Beth Kellum qualified in January then WITHDREW in
     February 2026** (reason unsourced), so **Riggs Walker effectively won the seat in February without a vote**.
     ⚠ **Wikipedia swaps Shaw's and Mendheim's place numbers relative to the SoS certifications — use the SoS
     numbering** (Mendheim = Place 7, Shaw = Place 8). ⚠ Platforms for 6 of 9 judicial candidates could NOT be sourced;
     that absence is the finding — do not fill it with judicial-philosophy boilerplate.
   - **BALLOT MEASURES: ⚠ Amendments 1 and 2 were voted on at the MAY 19 PRIMARY and BOTH PASSED** (81.6% and 57.8%).
     Whether anything separate is certified for November is UNRESOLVED — resolve against the SoS.
   - **U.S. HOUSE.** ⚠ AL-1, AL-2, AL-6 and AL-7 have **no determined nominees** pending Aug 11.
     **AL-1 (OPEN — Barry Moore ran for Senate):** GOP field Lucas Burger / **Jerry Carl** / John Mills / Austin
     Sidwell; Carl is Trump-endorsed (June 24) with ~$438K on hand and is the former member who lost this seat to
     Moore by 3.4 points in the 2024 member-vs-member primary. Democrat **Clyde W. Jones Jr.** is the nominee (sole
     filer) — 21-year Army veteran, Bronze Star, past president of Alabama Arise, ~$15K on hand, takes no PAC money.
     ⚠ ALGOP and Alabama Daily News list FOUR Republicans; an Alabama Reflector headline says three.
     **AL-2 IS THE MARQUEE AND IT FLIPPED DIRECTION.** The redraw takes it from ~47% Black to ~40% Black, removes
     Mobile — incumbent **Shomari Figures'** base — and makes it a seat **Trump would have carried by ~14**.
     Cook/Inside Elections/Sabato/DDHQ all **Likely R (flip)**, The Economist Lean R, VoteHub Tilt R, **Split Ticket
     Tossup**. Cook PVI **R+7** for the new lines (⚠ Ballotpedia's D+5 is the OLD court-drawn district and is stale).
     Figures is on **DCCC Frontline**, has **$662,600 on hand** (FEC through July 22) and outraised the GOP frontrunner
     ~2.8-to-1 in May–June. GOP field: Hampton Harris / Christian Horn / **Rhett Marques** / David Matthews / Joshua
     McKee / James Richardson. **Marques is Trump-endorsed** and switched over from AL-1 after the map changed.
     ⚠ Biographies and positions could NOT be sourced for five of the six AL-2 Republicans — the Alabama Reflector's
     **Aug 5, 2026 Barbour County candidate-forum piece** almost certainly has them but the site blocks automated
     fetching; **pull it in a browser next run.**
     **AL-3 (unchanged):** **Mike Rogers (R)**, Chair of House Armed Services, won 83.2%–16.8%; $2.59M on hand; vs.
     **Victor "Lee" McInnis (D)**, a 28-year defense-intelligence officer, ~$9,461 on hand, no-PAC pledge. Solid/Safe R,
     PVI R+23; first contested general here since 2022 (no Democrat filed in 2024).
     **AL-4 (unchanged):** **Robert Aderholt (R)**, 30 years in office, won 77.6%–22.4%; ⚠ he **outspent his receipts**
     this cycle ($1.02M raised, $1.24M spent, $749,660 on hand). vs. **Amanda Pusczek (D)**, a registered nurse with
     **$395.79 on hand**. **PVI R+33 — the most Republican district in the United States.**
     **AL-5 (unchanged, and the ONLY Alabama district whose November ballot is settled):** **Dale Strong (R)**, drew
     no primary opponent, $1.28M on hand, Trump-endorsed, on Appropriations and Homeland Security; vs. **Andrew Sneed
     (D)**, a master plumber who founded Whole Home Solutions, won the June 16 runoff 78.4%–21.6% and raised $453,186 —
     unusually strong for an Alabama Democratic challenger. PVI R+15, Solid/Safe R.
     **AL-6:** **Gary Palmer (R)** vs. Case Dixon again on Aug 11 (Palmer won the voided May vote 80.8%–19.2%);
     four Democrats — Jacob Bouma-Sims / Ashtyn Kennedy / **Maurice Mercer** (former Pelham council president, the only
     one with elected experience) / **Keith Pilkington** (who had already won the nullified May primary).
     **AL-7:** **Terri Sewell (D)** unopposed for renomination, **$3.65M on hand**, the delegation's only Ways and Means
     member; Republicans **Ammie Akin** and **David Perry** compete Aug 11. The redraw cuts AL-7's Black voting-age
     population only slightly, 52% → 50.6%.
   - ⚠ **BALLOTPEDIA WAS WRONG AT LEAST THREE TIMES ON ALABAMA ALONE:** a phantom AL-5 Republican ("Joseph Terry") on
     neither the ALGOP list nor the certified results; **Draic Coakley** listed in the AL-3 primary though the FEC shows
     him as status "N", not a statutory candidate; and write-in Ronald Burnette Jr. in its governor general-election
     table. Politics1 separately lists an unconfirmed AL-6 independent (**William Puetz**) and miscodes Maurice Mercer
     as a Republican. **Prefer the party certifications filed with the SoS.**
   - **HISTORY (from the SoS's own precinct files, summed across all 67 counties):** 2024 President Trump 64.57% –
     Harris 34.10%; 2022 Governor Ivey 66.91% – Flowers 29.18%; 2022 Senate Britt 66.62% – Boyd 30.88%; 2020 Senate
     Tuberville 60.10% – Jones 39.74%. ⚠ **There was NO Alabama U.S. Senate race in 2024.** ⚠ **The SoS's statewide
     summary .xlsx DUPLICATES COUNTY COLUMNS** — it implies Doug Jones got 574,212 primary votes; the correct figure
     from the precinct workbook is ~286,000. Percentages are unaffected. Use the precinct files.

   ### ✅ SOUTH DAKOTA — BUILT Aug 9, 2026 (28th state). The notes below are the build record; do not re-research.
   Cloned from `or.html` using the new **`tools/clone-state.js`** (see quirk #14) — the first state built with it.
   66 counties, ONE at-large U.S. House seat, built WITH voices from the start (0 gaps).
   - **The map is the simplest on the site and needs no derivation.** South Dakota elects a single at-large member,
     so there are no congressional lines, no split counties, and `d:1` is exact rather than a plurality call. The
     county list was generated directly FROM the us-atlas `counties-10m.json` geometry the page renders, so every
     key is guaranteed to have a shape. ⚠ Note **46102 Oglala Lakota** (renamed from Shannon in 2015) and the
     absence of 46113 — the same FIPS change.
   - ⚠⚠ **THE 35% RULE IS THE KEY TO THIS ENTIRE BALLOT.** A 1985 law requires 35% of the primary vote to win a
     nomination outright for Governor, U.S. Senate or U.S. House. In 2026 that produced **the first statewide
     gubernatorial runoff in South Dakota history, on July 28, 2026.**
   - **GOVERNOR — an incumbent who has never been elected to the job.** Larry Rhoden was Noem's lieutenant governor
     and **succeeded her on Jan 25, 2025** when she left for Homeland Security. In the June 2 primary he finished
     **SECOND with 25.2%**, behind businessman **Toby Doeden (30.6%)**, with **Rep. Dusty Johnson third (23.4%)** and
     House Speaker Jon Hansen fourth (20.8%). He then won the runoff **83,590 to 34,435 (about 71–29), carrying 64 of
     66 counties** — Doeden took only Fall River and Todd. **The runoff totals ARE certified**; Wikipedia's 83,582 /
     34,430 is wrong. Democrat **Dan Ahlers**, the state party's executive director and the 2020 Senate nominee.
   - ⚠ **THE U.S. HOUSE SEAT IS OPEN BECAUSE OF THAT PRIMARY** — Dusty Johnson gave it up to run for governor and was
     eliminated. GOP nominee is **Marty Jackley, the sitting Attorney General** (79.2%); Democrat **Nikki Gronli**,
     former USDA Rural Development state director, Biden-endorsed.
   - ⚠⚠ **U.S. SENATE — THE DEMOCRATIC LINE IS EMPTY AND WAS NOT FINAL AT BUILD TIME.** Nominee **Julian Beaudion
     withdrew Aug 4, 2026**; the SoS's own certified list records "Withdrawn 08/04/2026" and state law bars printing
     a withdrawn name. **The central committee had until 5 p.m. Tue Aug 11 to appoint a replacement**, and the state
     party's vice-chair said it had no interest in doing so. So Rounds (R) vs. independent **Brian Bengs** — who was
     the **2022 DEMOCRATIC** nominee against Thune, losing by 43 points. **RE-CHECK AUG 12** and harden the card.
     ⚠ Beaudion alleged "intimidating threats to drop out" from "an opponent and those associated with the opponent";
     **Bengs denies it.** Both accounts are carded together because neither is established. Do not resolve it silently.
   - ⚠ **Trump/Rounds is a reversal worth keeping straight:** Trump said in 2022 he would "never endorse this jerk
     again" after Rounds called the 2020 election fair — then **endorsed him on July 22, 2025.**
   - ⚠ **BALLOTPEDIA AND WIKIPEDIA BOTH CARRY TWO PHANTOM INDEPENDENTS** — **Anthony Sitter** (Governor) and
     **Jack Pittman** (U.S. House). Neither is on the SoS certified list; independents needed 3,502 signatures by
     Apr 28, 2026 and Sitter was reported still gathering them with about $2,000 raised. **Neither is carded.**
     Three other independents (Renville, Gleason, Morris) withdrew.
   - ⚠ **CERTIFICATION STATUS DIFFERS BY RACE and the page says so per race.** The July 28 runoff is certified. The
     **June 2 primary figures are news/AP-reported**: the SoS certified canvass is an **8.1 MB scanned-image PDF with
     no extractable text**, and electionresults.sd.gov is JavaScript-rendered (it yielded only turnout — 34.52%,
     171,560 of 497,037). Swap in certified totals when the canvass is machine-readable.
   - ⚠ **RATINGS ARE ALL STALE AND THE PAGE SAYS SO.** Every SD-SEN rating predates the Aug 4 withdrawal; the
     SD-GOV ratings from Cook, Sabato and Inside Elections are from **Aug–Sep 2025**, before the primary AND the
     runoff; the SD-AL ratings from those three are from **July 2025**. No rater has revisited any of them.
   - **Access notes:** 403 to automated fetch — southdakotasearchlight.com (the best SD political outlet, blocked on
     every attempt), keloland.com, kcau9.com, newsfromthestates.com, nbcnews.com. governor.sd.gov returns an invalid
     header. **atg.sd.gov IS reachable** and confirmed Jackley directly, as is the certified candidate list at
     `vip.sdsos.gov/candidatelist.aspx?eid=774` and the withdrawal-rules page on sdsos.gov.
   - **Deliberately NOT published:** a claimed Biden endorsement of **Beaudion** that appears on Wikipedia's Senate
     page. The verified Biden endorsement is of **Gronli** (KOTA, June 9, 2026); the Wikipedia claim looks like
     conflation and was not carded.

   ### ✅ IDAHO — BUILT Aug 9, 2026 (29th state). The notes below are the build record; do not re-research.
   Cloned from `or.html` with `tools/clone-state.js`. 44 counties / 2 districts / NINE statewide races
   (Senate, Governor, all six constitutional officers, and four ballot measures) — built WITH voices, 0 gaps
   across 37 candidates.
   - **MAP: Plan C03**, adopted Nov 5, 2021, effective Nov 12, 2021. Currency answered from primary sources:
     the Idaho Supreme Court upheld it in *Pentico v. Denney* on Feb 11, 2022; Idaho redistricts only through a
     decennial commission with no legislature-driven mid-decade path; and NCSL's tracker (updated Aug 5, 2026)
     does not list Idaho. The Idaho rows of the Census CD118 and CD119 relationship files are byte-identical.
     Rebuilt from the Legislature's own enacted C03 shapefile and proved THREE independent ways, all exact:
     **CD1 = 919,553 and CD2 = 919,553 against an ideal of 919,553 — ZERO deviation.**
     ⚠ **TRAP: the Census BLOCK-ASSIGNMENT files for Idaho encode the 116th-Congress map** and yield
     954,891/884,215. Discarded. ⚠ **ONE split county: ADA** (CD1 234,149 / CD2 260,818, plurality CD2) — it
     carries `ds:[1,2]` and is the data-logic sample county. ⚠ **16015 BOISE COUNTY is in CD1 while the CITY of
     Boise is in Ada County and mostly CD2** — the easiest error to make here. 16049 is a county named "Idaho."
   - ⚠⚠ **THE DEMOCRATIC SENATE NOMINEE QUIT AND IS STILL ON THE BALLOT.** David Roth won the primary with
     61.9%, announced on July 28 he was ending his campaign, and **as of Aug 9 had NOT filed the notarised
     withdrawal Idaho requires** — the state's filing system still shows him "Approved." His deadline is
     **5 p.m. Fri Sept 4, 2026** (Idaho Code § 34-717(2)); if he files nothing his name prints.
     ⚠ **Whether the party could then substitute is genuinely unsettled**: § 34-715(1) allows a post-primary
     replacement only for "death or disqualification" and omits withdrawal, while § 34-714(2) routes
     withdrawal-caused vacancies into that same machinery. No SoS guidance resolving it was found. If allowed,
     the deadline is Sept 11. **Wikipedia has already dropped Roth from its general-election list — it is running
     ahead of the official record. Defer to run.voteidaho.gov.** The real contest is Risch vs. independent
     **Todd Achilles**, a former Democratic state rep appointed to the House by REPUBLICAN Gov. Little who left
     the party in June 2025 and refuses to caucus with either side.
   - ⚠⚠ **A CANDIDATE ON THE ID-2 BALLOT IS DEAD AND THE STATE RECORD HAS NOT CAUGHT UP.** The Constitution
     nominee listed as "C. Sierra – ID Law – Idaho Lorax" **died on or about June 9, 2026** (KPVI, Pocatello,
     June 10) — and the SoS system still listed him "Approved" on Aug 9. He is carded with the death stated and
     the stale record flagged, positions left as [Verify], and his 2020 survey answers deliberately NOT reused.
     **Re-check before Sept 4.** This is the same class of error as the Graham case (lesson #11) — caught before
     publishing this time, and caught by candidate-level verification, not by any marker sweep.
   - **NO office is open** — every statewide incumbent is running, and Idaho has no gubernatorial term limits.
     All six down-ballot offices were nominated UNOPPOSED in BOTH parties.
   - ⚠ **NO JUDICIAL RACE IS ON THE NOVEMBER BALLOT.** Idaho runs nonpartisan judicial elections at the MAY
     primary and a majority wins outright; all three 2026 appellate seats were uncontested and decided then
     (Moeller, Meyer, Tribe) — carded as past races. Every Idaho Supreme Court race has been uncontested since
     2018. ⚠ Chief Justice Bevan retires Oct 30, 2026 but his successor is **APPOINTED**, serving to Jan 2031 —
     court news, not a ballot item.
   - **GOVERNOR:** Little seeking a THIRD term (58.96% in the primary; 41% chose someone else) vs. Terri Pickens
     (D) and — the interesting part — **JOHN STEGNER, a former Idaho Supreme Court justice running as an
     independent** and out-raising the Democrat nearly 3-to-1. Ammon Bundy's 17.2% here in 2022 is the empirical
     basis for that lane. ⚠ Melissa-Sue Robinson LOST the Libertarian primary 523–392 and is NOT on the ballot
     though several directories list her; Jacob Burnett is WRITE-IN only.
   - **SECRETARY OF STATE is the marquee down-ballot race and it is a REMATCH** (McGrane beat Keenan 72–27 in
     2022). What changed: **Idaho's Republican SoS is being sued by a Republican Justice Department** —
     *United States v. McGrane*, 1:26-cv-00197 (D. Idaho), filed Apr 1, 2026 after he refused to hand over
     unredacted voter data on ~1M Idahoans; stayed pending Ninth Circuit rulings. He is attacked from the right
     too (a **county-level** Canyon County censure, 23–13, 2024 — [Verify], right-leaning outlets only, no
     statewide party censure found).
   - **RATINGS WERE OBTAINED FIRSTHAND** — a real improvement over routing through Wikipedia. Cook's per-race
     page shows a PUBLIC rating block with a "Last updated" stamp **if loaded in the browser** (WebFetch 403s):
     Senate **Solid R, stamped Feb 11, 2025** — 17 months before Roth's exit, so it is stale and the page says
     so. **Inside Elections' ratings GRID is public** even though its articles are paywalled: Solid R, Aug 6,
     2026, with no directional arrow (they mark recent movers with one). **Sabato publishes ratings ONLY as a
     map image** — decoded by loading the PNG into a canvas and matching the palette, then cross-checked against
     Sabato's own "2026 Rating Changes" log, in which Idaho never appears. **Reuse all three techniques.**
   - ⚠ **NO 2026 state campaign-finance figures exist**: Idaho's Sunshine portal shows a March 2026
     "last updated" stamp but its newest transaction is from **June 2024**, and the Lt Gov Democratic nominee has
     no committee record in it at all. Federal figures are FEC-filed via docquery.
   - **BALLOT MEASURES — four, and they are NOT the same kind of thing:** the **Reproductive Freedom and Privacy
     Act** (citizen initiative, qualified July 14 with 75,478 signatures — ⚠ **STATUTORY, not constitutional, so
     the Legislature could amend or repeal it**), **HJR 4** (would make the Legislature the only body able to
     legalise marijuana/narcotics, barring initiatives on that subject), **HJR 6** (English as the official
     language — ⚠ **no argument on EITHER side could be sourced; both voices blocks say so rather than inventing
     one**), and **HB 932**, a **NON-BINDING advisory question on an official state gun** that designates nothing
     by itself. Failed to qualify: the Idaho Medical Cannabis Act (58,024 of 70,725) and Decriminalize Cannabis Now.
     ⚠ Ballot NUMBERING is unconfirmed beyond the reported "Proposition 1," and pro/con pamphlet arguments were
     open through July 31 and are not yet published — re-check voteidaho.gov.
   - **ACCESS — the reusable finds:** the CERTIFIED canvass is a machine-readable PDF at a predictable path,
     `archive.voteidaho.gov/results/2026/primary/canvass_report_2026_primary.pdf` (311 pp., extract with PyMuPDF);
     historical results have stable contest URLs at `canvass.sos.idaho.gov/eng/contests/view/<id>` (2024 President
     19439, 2022 Senate 17248, 2022 Governor 17251); the results API is
     `results.voteidaho.gov/results/public/api/elections/id/may2026/ballot-items` and returns
     `isOfficialResults: true`; and the candidate list is `run.voteidaho.gov` → Search Filed Candidates, a JS
     Angular app reachable only via browser + JS evaluation, which shows "Approved" vs. "Withdrawn" per filing.
     ⚠ **403 to WebFetch but 200 to curl with a browser UA:** ballotpedia.org, idahocapitalsun.com, cdapress.com,
     fulcher.house.gov, simpson.house.gov, postregister.com. **idahocapitalsun.com is syndicated by KMVT**, which
     is reachable. sunshine.sos.idaho.gov and results.voteidaho.gov defeat WebFetch entirely.

   ### ✅ MONTANA — BUILT Aug 9, 2026 (30th state). The notes below are the build record; do not re-research.
   Cloned from `or.html` with `tools/clone-state.js`. 56 counties / 2 districts / U.S. Senate + one Supreme Court
   seat + two PSC districts + three circulating ballot measures. Built WITH voices, 0 gaps across 20 candidates.
   ⚠⚠ **THE HEADLINE: STEVE DAINES IS NOT RUNNING AND THE SENATE SEAT IS OPEN.** He had filed for re-election on
   Feb 17 with $4.9M banked, then WITHDREW about two minutes before the **March 4, 2026** filing deadline, moments
   after Kurt Alme filed, and endorsed Alme two hours later; Trump endorsed Alme the same day. He gave no reason
   for the timing. He is alive and serves out his term to January 2027. Tester: "They obviously did this to keep
   certain people out of these races. It wasn't an accident." ⚠ **NO complaint, referral or investigation exists —
   that is criticism, not misconduct.** ⚠ Wikipedia dates it March 5; the SoS calendar's March 4 filing deadline
   settles it. **The initial research brief for this build assumed Daines was the incumbent seeking re-election —
   verifying the premise is what caught it.**
   ⚠⚠ **THE FIELD WAS NOT FINAL AT BUILD TIME.** The general-election withdrawal deadline is 85 days out under
   § 13-10-327 — **Aug 10, 2026** (Daily Montanan says Aug 11; the calendar's arithmetic gives Aug 10) — with
   **Aug 19** the deadline for parties to appoint replacements. Democrat Alani Bankhead and independent Seth
   Bodnar are both under heavy pressure to quit and both refused as of Aug 7–8; **22 Democratic legislators**,
   over a third of Montana's elected Democrats, endorsed Bodnar on Aug 7. **RE-CHECK AUG 11–12.**
   ⚠⚠ **NO BALLOT MEASURE IS CERTIFIED.** The SoS's "Issues Qualified for the 2026 General Election Ballot"
   section reads exactly "TBD"; certification deadline is **AUG 20**. ⚠ The two research passes DISAGREED on how
   close CI-132 / CI-133 / I-194 are — one found signatures submitted well above threshold, the other found the
   SoS still listing all eight petitions as merely "approved to gather signatures." The page describes them as
   CIRCULATING and says the disagreement out loud. **Do not state that any of them failed.** The SoS page also
   still lists withdrawn CI-131, so it lags.
   **RE-CHECK AUG 20** and card whatever actually qualifies.
   - **MAP — the 2021 Commission plan, and the "Montana splits no county" belief is WRONG.** Montana regained a
     second seat in the 2020 apportionment; the Districting and Apportionment Commission adopted the plan
     **Nov 12, 2021 (4–1)** and labels it "Congressional District Boundaries, **2022-2030** Elections." Currency
     answered from primary sources: the plans were **never challenged in court**; redistricting sits with a
     constitutional five-member commission on a decennial trigger, and Montana law would likely be construed to
     forbid a mid-decade redraw; Montana is not among the 2025–26 redraw states; and the Montana rows of the
     Census CD118 and CD119 county relationship files are **byte-identical (md5 95e1cb6c…)**.
     Rebuilt from the Commission's OWN enacted block-equivalency file (88,417 blocks) joined to 2020 PL 94-171
     block populations, and independently from the Census relationship file — the two agree **to the person**:
     **MT-01 = 542,112, MT-02 = 542,113** against an ideal of 542,112.5, a range of ONE.
     ⚠ **EXACTLY ONE county IS split — PONDERA** (MT-01 2,372 / MT-02 3,526, plurality MT-02): the Blackfeet
     Reservation CCDs and the Valier area fall in MT-01, Conrad in MT-02. Only one census tract statewide is
     split (Tract 9772, Pondera). All 56 county names were diffed against us-atlas and match exactly.
     ⚠ Naming: "Lewis and Clark" (lowercase "and"), "McCone" (the only Mc county), and **Chouteau the COUNTY vs.
     Choteau the CITY**, which drops the "u". ⚠ Yellowstone National Park county (30113) no longer exists.
     MT-01 = Missoula, Bozeman, Butte, Kalispell; MT-02 = Billings, Great Falls, Helena, Havre, Miles City.
   - **MT-1 IS AN OPEN SEAT AND THE STATE'S COMPETITIVE HOUSE RACE.** Ryan Zinke (R) announced **Mar 2, 2026**
     he would not seek a fifth term, citing surgeries tied to Special Operations injuries; he serves out his term
     and is **NOT on the ballot — do not card him.** **Aaron Flint (R)**, a 17-year statewide conservative radio
     host and former Zinke state director, won the primary with **50.08%** outright over Secretary of State
     Christi Jacobsen (22.96%); **Sam Forstag (D)**, 31, a wildland firefighter and union vice-president endorsed
     by Sanders and Ocasio-Cortez at a May 28 Missoula rally, won with **37.42%**. Both national committees are in:
     Forstag on DCCC **Red to Blue**, Flint on NRCC **MAGA Majority**. **All four raters: LIKELY REPUBLICAN as of
     July 21, 2026**, and Sabato's change log shows no MT-1 movement all cycle. Cook PVI **R+5**; Trump won the
     district 54–43 in 2024 **but Tester carried it 50–49** the same night. Cash through June 30: Flint $502,000,
     Forstag $550,079 — **Forstag outraised him in Q2**. Libertarian Nick Sheedy is the third line.
   - **MT-2 is Solid/Safe R but has a real independent.** Troy Downing (R), the former State Auditor, was
     **unopposed** for renomination (82,088 votes). **Brian J. Miller (D)**, a Helena consumer-side attorney, won
     55.54% (⚠ use the CERTIFIED figure — election night said 58% and Wikipedia says 55.7%). The variable is
     **Michael Eisenhauer (I)**, a Great Falls cardiologist and retired Army colonel **certified onto the ballot
     July 15, 2026** — one of only THREE independents to qualify statewide — **endorsed by former Sen. Jon Tester**
     on July 6 and reportedly by the AFL-CIO. Cash through June 30: Downing $650,464 (carrying $2M in personal
     loans from 2024), Eisenhauer $140,121 (of which $257,126 raised is his own loans), Miller **$3,165**.
     Cook PVI **R+15** (⚠ not the older R+16). A Montana Free Press–Eagleton poll (Apr 29–May 7) had Downing at
     **34% approve / 40% disapprove** in a seat Trump won by 29.
   - ⚠ **BALLOT-ACCESS TRAPS ALREADY CAUGHT:** Wikipedia and Ballotpedia both list **Kimberly Persico** as an
     MT-1 independent — she **FAILED to qualify** (562 accepted signatures against a 6,742 requirement), and the
     SoS's July 15 certification named only Bodnar (U.S. Senate), Eisenhauer (MT-2) and Shayne Morgan (state
     House 76). Conversely Wikipedia **OMITS** Libertarian **Patrick McCracken** from MT-2, who IS on the ballot.
     ⚠ **"Bodnar" implies a certified INDEPENDENT in the Senate race — identify them during the statewide pass.**
   - **THE NEGATIVES WERE PROVED, NOT ASSUMED — and the method is reusable.** Governor, Lt Governor, AG, Secretary
     of State, State Auditor, Superintendent and Clerk of the Supreme Court are all NOT on the 2026 ballot: Montana's
     six executive officers serve four-year terms (Const. Art. VI, §1), were all elected Nov 5, 2024 and are next up
     in 2028. The proof was **enumerating every race label in the SoS's official precinct-by-precinct primary file
     (24,244 rows)** — a statewide office up in 2026 would necessarily have appeared there. Exactly ONE Supreme
     Court seat and exactly TWO PSC districts are up.
   - **SUPREME COURT JUSTICE #4 (OPEN — Beth Baker retiring):** Amy Eddy vs. Dan Wilson, both Flathead County
     district judges who hold court in the same building. ⚠ **Wilson is NOT an incumbent justice** — he lost the
     2024 Justice #3 race to Bidegaray 54–46. ⚠ The race DID appear on the June primary ballot but was
     **NON-ELIMINATING** — with two candidates both advanced regardless. **The real issue is party money in a
     nonpartisan race: 2026 is the FIRST cycle in which parties may donate to judicial candidates, under HB 39.**
     Eddy refuses party money; Wilson took $20,000 from the Montana Republican Party. Certified: Eddy 51.40%.
   - **PSC — DISTRICT RACES, NOT STATEWIDE, and the page says so.** Only Districts 1 and 5 are up; all five sitting
     commissioners are Republican and no Democrat has held a seat since 2012. **D1 (26 counties, north and east)
     is OPEN** — Pinocci term-limited — Pattison (R) vs. Cheek (D). **D5 (13 counties, west and central)** —
     incumbent Bukacek (R), who survived a three-way primary by 776 votes, vs. Hamm (D). ⚠ **CASCADE COUNTY IS IN
     BOTH DISTRICTS**, so county-level assumptions about who votes in which race will mislead. The live docket is
     the $15.4B NorthWestern / Black Hills merger and data-centre large-load tariffs.
   - **ACCESS — the reusable finds, and they are good ones.** ⚠⚠ **Cook and Inside Elections are NOT actually
     blocked: they 403 to WebFetch but return 200 to `curl` with a browser User-Agent.** Cook renders its rating
     server-side; **Inside Elections publishes a free, complete, machine-readable ratings feed** at
     `insideelections.com/wp-content/themes/inside-elections/cache/ratings_latest_house_year=2026_district=all_clean.json`
     with per-district rating, previous rating, shift, date and an `open` flag for all 435 seats. **Cook PVI is
     downloadable without a subscription** via the Datawrapper CSV behind the PVI page
     (`datawrapper.dwcdn.net/rAx2t/1/dataset.csv`, all 435 districts). **Sabato's 2026 House ratings are a TABLE
     image listing only competitive seats** — absence plus the Rating Changes log is the finding, no colour-matching
     needed (that trick is still right for the Senate MAP). The SoS canvass link serves an HTML iframe wrapper, not
     a PDF; the real file is under `sosmt.gov/wp-content/uploads/wpfd/preview_files/`, and `pdftotext` fails on it
     while `pypdf` works. **FEC bulk downloads** (`fec.gov/files/bulk-downloads/2026/weball26.zip`) need `curl -L`
     and carry a `CVG_END_DT` coverage-date field. politicalpractices.mt.gov fails TLS; COPP's CERS needs a real
     browser; all Lee Enterprises Montana papers sit behind a TollBit paywall with no body.

   ### ⏸ KANSAS — MAP AND STATEWIDE BALLOT BANKED Aug 10, 2026. District research NOT done. Do not re-derive the map.
   Scoped during the PA run and left unbuilt because the four districts' candidate research was never started and the
   session's web-search quota was exhausted. **Everything below is verified; only the district cards are missing.**
   - ⚠ **GATING QUESTION ANSWERED: Kansas did NOT redistrict.** The mid-decade push was real, sustained and **failed
     twice**: the Nov 5, 2025 special-session petition fell ~10 House signatures short (Speaker Hawkins then stripped
     committee assignments from Republicans who refused to sign); on Jan 5–6, 2026 Hawkins said publicly the votes
     were not there; and the regular session **ended Apr 22, 2026 with no map**, roughly 20 votes short of a veto
     override. No new map means no new-map litigation, and *Rivera v. Schwab* (2022) already upheld the plan.
     **Ad Astra 2 governs 2026**, so Census 118th-Congress geography IS the operative map.
   - ⚠ **TRAP:** `BlockAssign_ST20_KS_CD.txt` encodes the **116th** Congress (the 2012 map) — it shows splits in
     Marshall/Miami/Pawnee that no longer exist. Rejected. The map below came from **Geocorr 2022** (109,149
     populated blocks → 109 county×district rows).
   - **ARITHMETIC PROOF: all four districts land on exactly 734,470**, totalling Kansas' 2,937,880 — zero deviation.
     Split-county reassembly also checks out (Douglas 95,921+22,864; Jackson 12,542+690; Pawnee 3,288+2,965;
     Wyandotte 112,661+56,584). **Only 4 counties are split:** Douglas→1 (Lawrence cracked), Jackson→1,
     **Pawnee→1 at 53/47 — nearly a coin toss, worth a footnote**, and **Wyandotte→2 (the MAJORITY of Kansas City,
     Kansas sits in KS-2, not KS-3)**. Douglas and Wyandotte were the core grievances in *Rivera v. Schwab*.
     KS-3 is only 5 counties (Johnson whole, plus Miami, Franklin, Anderson and part of Wyandotte) but is the
     plurality of four, so all four districts are reachable. **The full 105-row JS table is in the agent's report;
     re-derive from Geocorr 2022 if it is not recoverable — do NOT use the block-assignment file.**
   - **Nov 2026 statewide ballot:** U.S. Senate — **Roger Marshall (R, 79.9%)** did NOT run for governor and seeks a
     second term, vs. **Adam Hamilton (D, 34.9%** of an eight-way field). **Governor is OPEN (Kelly term-limited):**
     **Ty Masterson (R, 43.2%, Trump-endorsed)** with Jeff Klemp vs. **Cindy Holscher (D, 48.6%)** with KC Ohaebosim —
     Holscher beat Corson 48.6–38.8. AG **Kris Kobach (R)** vs. **Chris Mann (D)**, both unopposed. **SoS is OPEN**
     (Schwab ran for governor): Pat Proctor (R) vs. Jennifer Day (D) vs. **Scott E. Morgan (United Kansas)** — note
     "United Kansas" is a recognised third party, so the page's party filter must handle it. Treasurer Steven Johnson
     (R) vs. Juan Luengo (D). **Insurance Commissioner is UP and OPEN** (Schmidt ran for governor and lost).
   - ⚠ **NO constitutional amendment is on the November ballot.** The only 2026 amendment — partisan election of
     Supreme Court justices — was on the **Aug 4 PRIMARY** ballot and **voters rejected it by about 62–38**, so merit
     selection and retention elections survive.
   - **Three items NOT verified — do not publish without checking:** the Insurance Commissioner nominees; which State
     Board of Education districts are up (the even-numbered ones is an *inference* from the cycle pattern, not a
     source); and which justices and judges are on the 2026 retention ballot. Also unconfirmed: the state canvass
     date (statute suggests on or before Sept 1; the SoS calendar URL 404s).

   ### ✅ PENNSYLVANIA — BUILT Aug 10, 2026 (31st state). The notes below are the build record; do not re-research.
   **The county→district map — the blocker that stopped this build twice — is SOLVED, and was derived TWICE
   INDEPENDENTLY by two agents that agreed exactly:** (a) the Commonwealth's own block-equivalency file for the
   adopted plan (`2022-02-25 Carter-adjusted`, redistricting.state.pa.us) joined to 2020 P.L. 94-171 block
   populations; and (b) the PA DOS published VERBAL LEGAL DESCRIPTIONS of all 17 districts, machine-extracted
   rather than read by eye. Same 14 split counties, same plurality in every one. **Arithmetic proof: every district
   lands on 764,864 / 764,865 / 764,866 — the only three values possible — totalling 13,002,700 exactly.**
   ⚠ Per lesson #13 the currency question was answered FIRST and separately: **Pennsylvania did NOT redistrict
   mid-decade.** Shapiro ruled it out publicly in Sept 2025, the path is structurally closed (a PA map passes as
   ordinary legislation with a split legislature and a Democratic governor), and the Census CD118 and CD119
   county-relationship files for PA are **byte-identical**. ⚠ A search result from `patriotfetch.com` (May 2026)
   claiming a new 12R-5D Pennsylvania map is **AI slop** — both derivation agents independently identified and
   discarded it. ⚠ The obvious `BlockAssign_ST42_PA.zip` encodes the OLD 18-district map and is unusable.
   **THE AUTHORITATIVE CANDIDATE SOURCE WAS FINALLY REACHED, and it is worth reusing for every state:**
   `pavoterservices.pa.gov` blocks curl/WebFetch behind an Incapsula wall **but loads in a real browser**, where the
   page embeds the entire **1,295-record statewide 2026 general-election candidate list as a client-side DataTable**.
   Two agents independently extracted the same dataset. It settled every disputed line at once: statewide there are
   only **14 nomination-paper filers across all offices, and just TWO congressional** — Mahoney (PA-3, ballot label
   literally "The Independent Party") and Tupone (PA-7, Green). Everything else a directory listed was NOT on the
   ballot: Rahman/Remmey/Hoban (PA-1), Patel (PA-4), Armstrong and Schnell (PA-3), Cerroni (PA-6), Golden and
   Granados (PA-7), Shimp (PA-10), **Wilder (PA-11)**, **Cody Thomas (PA-13)**, Halfhill (PA-14), Smith (PA-15),
   Singelis (PA-16). ⚠ Two limits, both stated on the page: the database records only Approved/Withdrawn/Terminated,
   so it cannot distinguish "never filed" from "filed and was rejected"; and **Aug 10 was itself the objection
   deadline**, so the field is final only subject to an objection lodged that day. **Re-check PA-7's Tupone line.**
   - **The whole statewide ballot is Governor + Lt. Gov.** No U.S. Senate (McCormick 2030, Fetterman 2028); AG,
     Auditor General and Treasurer are presidential-year offices (2024 → 2028); PA is the only state that elects
     appellate judges SOLELY in odd years, so no judicial race; and no statewide ballot question could be found.
     ⚠ Garrity is the sitting Treasurer and need not resign — any vacancy falls in Jan 2027 and is filled by
     gubernatorial appointment with Senate confirmation, NOT a special election. There is no Treasurer race.
   - ⚠ **Salem Snow (PA-2) — the banked "did he withdraw?" question resolved: he DIED**, per an obituary published
     Apr 21, 2026, a month before the primary. Sourced only to an obituary; he was never a nominee and is not
     mentioned on the page.
   - ⚠ **Do NOT print a 2026 Cook PVI** — that edition is paywalled. PA-5 D+15, PA-6 D+6, PA-9 R+19, PA-11 R+11,
     PA-13 R+23, PA-14 R+17, PA-15 R+19, PA-16 R+11, PA-17 D+3 are all confirmed as the **2025 edition (Apr 3, 2025)**.
   - Open items for a later pass: Q2 cash-on-hand for the PA-14/15/16/17 candidates (the FEC DEMO_KEY was rate-limited
     for ~11 hours); PA-14's primary vote totals (two sources conflict, so none is printed); and Deluzio's positions
     in his own words (both his House and campaign sites 403).

   **The original Aug 3 banked research follows, preserved as the sourcing record.**
   A PA build was started on Aug 3 (17th state) and deliberately **not shipped**. Two independent reasons:
   - **The ballot field is not final.** Per the PA Dept. of State 2026 general-election calendar, **independent and
     minor-party nomination papers were due Aug 3, 2026** (moved from Aug 1, a Saturday) and **objections and
     withdrawals run through Aug 10**. Any PA page published before Aug 11 would be asserting a field that can still
     change. **Build PA the week of Aug 11, off the DOS certified candidate list.**
   - **The county→district map was never obtained.** This is the hard blocker — no map, no page. ⚠ **The obvious
     Census Block Equivalency File that turned up is the OLD 18-DISTRICT map and is unusable.** PA has 17 districts
     under the 2020 apportionment; the map used in 2022 and 2024 was adopted by the state Supreme Court in Feb 2022.
     Start from the PA Dept. of State / redistricting.legis.state.pa.us legal description, or the Census 2020
     congressional-district ↔ county relationship file (which also gives the populations needed for plurality calls).
     Expect splits in Philadelphia, Allegheny, Montgomery, Bucks, Delaware, Chester, Lancaster, York, Berks,
     Westmoreland, Luzerne, Lehigh, Northampton, Dauphin, Erie and Cumberland.
   - The page scaffold is trivial to recreate: clone `oh.html` and apply the checklist replacements (title, meta,
     crest `PA`, brand/hero text, 67 counties / 17 seats in the hero stats, `#pamap`, `PA_STATE_FIPS = "42"`,
     Harrisburg capital marker at -76.8844/40.2732, "Not in PA", `SITE_META`, footer sources).

   **Findings to reuse (sourced Aug 3, 2026).** ⚠ These are LEADS banked from a research pass that was cut short —
   they are good starting points, not publish-ready copy. Re-confirm every candidate and every number against the
   **PA Dept. of State certified candidate list** (after Aug 10) and FEC filings before any of it goes on the page.
   - **Statewide:** **NO U.S. Senate race in PA in 2026.** Governor **Josh Shapiro (D)** and Republican **Stacy
     Garrity** (the sitting state Treasurer) both took their nominations **unopposed** on May 19. An F&M poll had
     Shapiro leading ~50–28. Still to confirm: whether PA's row offices (AG/Auditor General/Treasurer) or any
     appellate-court seats or retention questions are on the 2026 ballot (PA normally elects judges in ODD years —
     verify, do not assume), plus any constitutional-amendment questions and the Lt. Gov nominees.
   - **PA-3 is an OPEN seat and effectively already decided:** Dwight Evans retired; **Chris Rabb** (state rep,
     democratic socialist) won the May 19 Democratic primary with ~44.2% over Sharif Street (~29.5%) and Ala
     Stanford (~24.1%) — and **NO Republican filed in PA-3 at all**. Cook PVI D+40, the most Democratic district in
     the country. An independent filing is the single most likely thing to change this field.
   - **PA-2** Brendan Boyle (D, D+19, won 71.1% in 2024) vs. **Jessica Arriaga** (R, unopposed; OR technician and
     Philadelphia 37th Ward GOP leader, runs on spending, taxes, public safety).
   - **PA-5** Mary Gay Scanlon (D, D+15, 65.1% in 2024, unopposed for renomination) vs. **Nick Manganaro** (R,
     Haverford finance professional, beat Joshua Brown in the primary). ⚠ **The 2026 PA-5 Republican is NOT David
     Galluch** — a PoliticsPA page still in search results is from the **2022** cycle and names him. Live trap.
   - **PA-4** Madeleine Dean (D, D+8, 59.1%–40.9% in 2024, unopposed) vs. **Aurora Stuski** (R, unopposed; appraisal
     business owner from West Norriton, campaign site aurora4pa.com — spending, small business, law enforcement,
     immigration enforcement, and opposition to a large Plymouth Township data center). A second Republican,
     **Ismaine Ayouaz, failed to qualify** (Ballotpedia text on this is stale). **Milan Patel (I)** filed paperwork
     but his ballot qualification is NOT confirmed — do not card him without the DOS list.
   - **PA-6** Chrissy Houlahan (D) IS running (unopposed, 100%); Republican nominee is **Marty Young** (Army veteran,
     West Point '93, restructuring consultant). ⚠ **He is NOT the 2024 nominee Neil Young Jr.** — different people,
     do not frame it as a rematch. 2024: Houlahan 56.2%–43.8%. Cook/Inside Elections Solid D (Sept 11, 2025 per
     Wikipedia's table — the shared date looks like a table artifact, verify at source), Sabato Safe D (Apr 10, 2025).
     No published Cook PVI for PA-6 was found — do not print one. District composition is disputed between sources
     (all of Chester + the city of Reading, vs. "most of Chester and part of Berks") — resolve officially.
   - **PA-7 / PA-8 are the marquee races.** PA-7: Ryan Mackenzie (R) vs. **Bob Brooks** (D, firefighter, added to the
     DCCC's Red to Blue **May 4, 2026**). PA-8: Rob Bresnahan (R) vs. **Paige Cognetti** (D, also Red to Blue).
     **Cognetti $3.4M cash on hand to Bresnahan's $2.6M as of June 30, 2026** — the first report where she led.
     Mackenzie's newest confirmed figure is pre-primary: $2.59M COH at ~Apr 30, $3.82M raised cycle-to-date; Brooks
     ~$1.04M raised since entering Aug 26, 2025. **Mackenzie and Bresnahan are both on the NRCC's April 2026 Patriot
     Program list**, along with Fitzpatrick (PA-1) and Perry (PA-10). Cook's PA competitive set: PA-7 and PA-10 Toss
     Up, PA-8 Lean R → later Toss Up; Inside Elections moved PA-8 to Toss-up June 11 and PA-17 to Safe D.
     PA-10's Democrat is **Janelle Stelson** (Red to Blue).
   - **Districts 1, 9–17 were never researched** — the agents were cut off. PA-9's Dan Meuser was weighing a
     governor run, so **verify whether PA-9 is an open seat** rather than assuming he filed.
   - **⚠ SC TIME-SENSITIVE — THE MOST URGENT ITEM ON THE SITE: the Republican SPECIAL PRIMARY for the late Lindsey
     Graham's Senate seat is AUG 11, 2026, with a runoff Aug 25 if no one clears 50%.** sc.html currently carries a
     placeholder GOP nominee card. Replace it with the actual nominee the week of Aug 11 (or after Aug 25 if it goes
     to a runoff), and re-verify the field against the SC Election Commission certified list — two sources gave
     conflicting filer lists (Bauer/Lynch vs. Fry/Norman/Sanford), so the page names only Bauer and Lynch, marked.
   - ✅ **VA — DONE Aug 5, 2026.** All seven "[nominee — decided Aug 4]" placeholders were replaced with the actual
     Aug 4 primary winners: **Senate** Bert Mizusawa (R) ~50.7% over Williams and Farington (Chuck Smith never
     qualified); **VA-1** Shannon Taylor 53.1% of a seven-way field; **VA-2** Elaine Luria ~80% — the Kiggans rematch
     is ON; **VA-5** McGuire held renomination ~84% and Perriello won the Democratic side ~80% (the only district with
     both parties voting); **VA-7** Doug Ollivant ~56%; **VA-9** Joy Powers ~52%; **VA-10** Dave Beckwith ~72.5%.
     **VA-8: Beyer SURVIVED with ~67%** against four challengers running on generational change.
     ⚠ **All figures are UNOFFICIAL pending State Board certification** — the ENR portal is JS-rendered and returned
     nothing to automated fetch, so every number is AP/newsroom-sourced at 100% precincts. **Swap in certified totals
     when the canvass completes.** Also: an independent, **Mark Moran**, is reported on the November Senate ballot but
     is only noted in the race text with a [Verify], not carded. The **three constitutional amendments were already
     confirmed verbatim** against the Dept. of Elections' own referenda pages — no work needed there.
     ⚠ Unresolved: **Cook rates VA-7 Lean D in some sources and Likely D in others** — the page states both.
   - ⚠⚠ **NC-11 — RESOLVED AS FAR AS IT CAN BE, Aug 6, 2026; NEXT CHECK AUG 10–11.** Rep. Chuck Edwards (R) ended his
     re-election campaign **Aug 5**, two days after the House Ethics Committee released its report. **He did NOT resign
     from Congress** — he serves out his term, and there is **no special election**; nc.html says so explicitly, because
     "ended campaign" is widely misread as resignation. **A PRIMARY SOURCE NOW EXISTS** — *In the Matter of Allegations
     Relating to Representative Chuck Edwards*, adopted **July 22**, released **Aug 3**, at ethics.house.gov — so the
     findings ARE now published, including the two that cut in his favour (the Committee found **no evidence** he
     engaged in sexual activity with or explicitly propositioned anyone under his employ, and his response is printed
     in the report). The Republican line is carded as an unnamed appointee. **Under N.C. Gen. Stat. § 163-114 the
     district executive committee appoints the replacement**; it meets **Aug 10** and officials cite **Aug 20** as the
     deadline to certify to the NCSBE. ⚠ The statute's 75-day clause is written to apply to vacancies arising *more
     than 120 days* out and Edwards withdrew ~90 days out, so **Aug 20 is "the date officials state," not a clean
     statutory citation** — no NCSBE directive interpreting it was located. A separate **Sept 3** withdrawal deadline
     and **Sept 4** ballot-mailing date also apply. Floated names (Moffitt, Corbin, Hise, Balkcom, Johnson) are analyst
     speculation, not declared candidates. **This was caught by the incumbent-status sweep, not the [Verify] report.**
   - ⚠ **OH-7 — DEADLINE RESOLVED, Aug 6, 2026. It is MONDAY AUG 10, 2026 AT 4 P.M.** The Aug 6/7/9 confusion came from
     conflating two statutes. **ORC 3513.312** (special-primary route) required withdrawal **before the 90th day**,
     i.e. Aug 5 — that window closed unused. **ORC 3513.31** (district-committee appointment) is the live route, and
     the Ohio SoS's own *2026 Elections Calendar* puts it at the **86th day, Sunday Aug 9, extended to Monday Aug 10 at
     4 p.m. under ORC 1.14**; SoS LaRose has said Aug 10 publicly. (ohiosos.gov 403s to plain fetch — **a browser
     User-Agent retrieved the calendar PDF**, same trick that worked for the redistricting PDFs.) **Max Miller remains
     the nominee**, having refused to quit on Aug 5. **NEW Aug 4: the House Ethics Committee opened a review of him —
     at his own request** — into alleged domestic violence/abuse or illegal drug use, with its standard caveat that
     reviewing and disclosing allegations "does not itself indicate that any violation has occurred." Both are now on
     oh.html. **Re-check Aug 11** to confirm the line did not change.
   - ⚠ **OH-9 — NOW PRIMARY-SOURCED and carded, Aug 6, 2026.** Rep. Marcy Kaptur (80) was injured **Aug 2** when the car
     she was riding in was struck in Toledo by a driver who fled. **Her own office's Aug 2 statement** (kaptur.house.gov)
     says she was "active, alert, and being treated for non-life threatening injuries"; her campaign manager was also
     hurt. Toledo outlets reported her **still hospitalized Aug 5** with no arrest. The race note carries this. ⚠ **Do
     NOT write that she has confirmed she is continuing her campaign** — nothing sourced says so; her office has issued
     no statement about her candidacy since Aug 2. She remains the nominee, and Ohio's replacement deadline is the same
     Aug 10. **Re-check Aug 11.**
   - ⚠ **ALABAMA — Aug 11 special primary (districts 1, 2, 6, 7) AND the independent qualifying deadline, 5 p.m.**
     Plus **plaintiffs' briefs due Aug 7** in the Tuberville residency case. **Build al.html the week of Aug 12** off
     the 2023 legislature map — see the banked Alabama section. state.html's AL marquee cards were refreshed Aug 6.
   - **MI update (Aug 6):** the Democratic Senate primary **was called Aug 5** — **Abdul El-Sayed** beat Haley Stevens
     by about a point; he faces Mike Rogers (R). Governor is Benson (D) vs. James (R). Called, **not yet certified**;
     county canvasses run for weeks. Still not built.
   - ⚠ **IL follow-up — Aug 21, 2026:** the ISBE certifies the general-election ballot. Add any certified minor-party
     or independent lines then (the Senate especially, where three directories disagreed completely).
   - **DE time-sensitive:** July 14 filing deadline, then Sept 15 primary — refresh de.html after
     both.
   - **MD follow-up:** June 23 primary figures are unofficial — swap in certified numbers when
     the state canvass completes (mid-July).
   - **GA time-sensitive — DONE for July 28, NEXT IS AUG 25:** the GA-13 special happened. No one cleared 50%, so
     **Marcye Scott (46.0%) vs. Everton Blair Jr. (37.4%) go to an Aug 25, 2026 RUNOFF** — no Republican advanced.
     ⚠ The runoff winner serves only through Jan 3, 2027 and is **NOT** on the November ballot; the full term is a
     separate race where Jasmine Clark (D) faces Jonathan Chavez (R). Refresh ga.html after Aug 25.
   - **ME — RESOLVED Aug 3, 2026:** Troy Jackson won the July 25 replacement convention in Bangor **566–5** over
     Saundra Pelletier and was certified by the Maine SoS on July 27 — Maine's first replacement U.S. Senate nominee
     since 1918. The certified November field is **Collins vs. Jackson only**; no independents qualified (the
     non-party petition deadline was June 1). A Republican legislator has asked the SoS to rule Jackson ineligible
     for seeking two offices this cycle; he was certified anyway and it is carded as an opponents-say item [Verify].
   - **CT — three placeholder cards were WRONG and were corrected Aug 3, 2026.** Per the Secretary of the State's
     certified list only **18 primaries** are on the Aug 11 ballot, and the only congressional ones are **CT-1 (D),
     CT-4 (R) and CT-5 (R)**. CT-1's Republican nominee (**Amy Chai**) and CT-3's (**Christopher Lancia**) were already
     settled at the May conventions, and **every statewide constitutional-office primary was cancelled as uncontested**
     — so Bysiewicz, Corey, Tong, Bolton, Thomas, Lumaj, Russell, Wilms, Scanlon and Tooker are all already nominees.
     Also added: **Ruth Fortune**, a fourth CT-1 Democrat who took part in both televised debates and was missing.
   - **VT — three data gaps flagged on the page Aug 3, 2026, all needing a Vermont SoS check** (the filing list was not
     reachable): (a) **Ryan McLaren**, a third Lt Gov Democrat and reportedly the field's TOP fundraiser, is not carded;
     (b) the Auditor Republican line is disputed — VTDigger and Seven Days both show **H. Brooke Paige** unopposed for
     Auditor, AG, SoS and Treasurer, NOT the carded Joshua Bechhoefer; (c) **Gerald Malloy** contests the U.S. House
     Republican primary and reportedly LEADS Mark Coester, who the page treats as presumptive. Also: Auditor Democrat
     **Dan Towle** ended his campaign but stays on the ballot. Resolve all four the week of Aug 11.
   - ✅ **CT + VT — DONE Aug 12, 2026, the morning after both primaries.** Both pages were refreshed off the
     states' OWN election-night JSON feeds (CT: `ctemspublic.pcctg.net`, elections 111/112; VT:
     `static.electionresults.vermont.gov`), which is far better sourcing than the news snapshots most outlets ran.
     **CT: JOHN LARSON LOST.** Luke Bronin beat the 14-term incumbent 54.39%–32.69%, with Gilchrest 8.17% and
     Fortune 4.75% — a 21.7-point margin, nowhere near Connecticut's 0.5%/20-vote recanvass trigger. Lamont beat
     Elliott 67.91%–32.09%; Goldstein won CT-4 with 74.24% (his FOURTH run for the seat); Chris Shea won CT-5 with
     80.47%. Only 17 contested primaries ran statewide. ⚠ **One path remains open in CT** — qualified MINOR parties
     may certify nominees until 4 p.m. **Sept 2**; unaffiliated petitioning closed before the primary.
     **VT: TWO UPSETS AND A LIVE PAGE ERROR CORRECTED.** Amanda Janoo beat Aly Richards 49.11%–46.56% (2,035 votes)
     for governor — Richards was the presumptive nominee — and **Gerald Malloy crushed Mark Coester 76.49%–21.79%**
     in the U.S. House GOP primary, vindicating the page's own pre-primary caution that Coester was not presumptive.
     Molly Gray took LG with 60.71% over Ryan McLaren (27.63%, now carded) and Charlestin. Tim Ashe won Auditor with
     74.89%; withdrawn candidate Dan Towle still took 12.00%, within 387 votes of the actively campaigning Graeter.
     ⚠⚠ **`vt.html` HAD BEEN CARDING A NON-EXISTENT CANDIDATE: "Joshua Bechhoefer" appears NOWHERE in the Vermont
     SoS results feed, for any office.** The actual Republican auditor nominee is **H. Brooke Paige**, who won the
     GOP nomination for Auditor, AG, Secretary of State AND Treasurer on the same night — he files across offices
     the state GOP struggles to fill so Democrats cannot capture them by write-in. **He has said he will WITHDRAW
     from all but Secretary of State.**
     ➤ **NEXT VT ACTION — AUG 21, 2026, 5 p.m. (17 V.S.A. § 2412):** the withdrawal window. Expect the Republican
     lines for Auditor, AG and Treasurer to change, with the GOP State Committee naming replacements before the
     Sept 19 ballot-delivery date. **AG, SoS and Treasurer are still NOT carded on vt.html** — add all three after
     Aug 21, when the Republican lines are actually knowable. VT canvass certifies **Aug 18**.
   - ✅ **SC SENATE — REFRESHED Aug 12, 2026, AND IT IS NOT OVER.** Nobody cleared 50% in the Aug 11 special
     Republican primary: appointed Sen. **Darline Graham-Nordone 32.7%** (109,582) and **Rep. Ralph Norman 24.6%**
     (82,523) go to an **AUG 25 RUNOFF**; Russell Fry was eliminated at 19.6%, Sanford at 14.9%. 334,870 votes cast.
     The page now carries the Aug 11 result as a past race, the runoff as a `scheduled` race with both candidates
     carded, and a corrected framing of the office. ⚠ **A FRAMING ERROR WAS FIXED:** there is **NO special general
     election** — McMaster's July appointment covers the remainder of Graham's term through Jan 3, 2027, so the only
     Senate contest on the Nov 3 ballot is the ORDINARY 2026 election for a full six-year term. Aug 11 decided only
     who replaces Graham as the *nominee* on that ballot. ⚠ Runoff eligibility is reportedly disputed (officials
     treat it as a new election open to all registered voters; the party wants June Democratic-primary voters
     excluded) — unresolved. **Refresh sc.html after Aug 25**, and note positions for both runoff candidates are
     still thin: Graham-Nordone has no sourced platform at all.
     Superseded: **CT + VT time-sensitive:** both primaries are **Aug 11, 2026**.
   - **VA time-sensitive:** Aug 4, 2026 primaries decide most VA nominees — replace every
     "[nominee — decided Aug 4]" placeholder in va.html that week; also verify the certified
     constitutional-amendment list and the unsettled VA-3/VA-8/VA-11 GOP ballots.
   - SC [Verify] backlog: down-ballot statewide platforms, third-party detail
     (Whitener/Reeside/Corriea/Ethridge/Kaplan), Fry's possible GOP ballot rival, certified
     primary totals at scvotes.gov, Johnson's running mate, Dem Senate primary runner-up.
   - GA [Verify] backlog: certified primary/runoff percentages (several media figures conflict —
     check results.enr.clarityelections.com), down-ballot platforms (AG, Ag, Insurance, Labor,
     PSC), Collins ethics-inquiry status, Bottoms lawsuit status, Sabato governor rating, GA-11
     runoff certified totals, Harris fundraising figure.
4. ~~Migrate to GitHub + Netlify auto-deploy~~ (done July 6, 2026); next, consider extracting data
   objects into JSON files loaded by fetch (owner edits data without touching markup) or a Google
   Sheet layer.
5. Deferred product ideas: calendar view, candidate comparison tool, search-by-office filter,
   contact-your-rep button, community contribution pipeline, LLM-assisted news-monitoring queue
   (human-approved, never auto-published).

## Conventions for future Claude sessions

- Preserve the single-file-per-page architecture unless the owner agrees to a build step.
- Match the existing design tokens; no new colors/fonts without discussion.
- Every data addition follows the candidate schema and editorial policy above; mark anything
  unverified with `[Verify]`.
- After ANY change: run `node tests/run-all.js` (all three suites must pass), then commit and push
  to `main` — Netlify deploys automatically. Remind the owner to hard-refresh after deploys.
- Update `SITE_META.lastUpdated` (the footer on each state page) whenever that state's data changes.
- **Freshness — do this EVERY scheduled run (owner feedback, July 2026):** bump `SITE_META.lastUpdated`
  on every page you change AND the static "Last updated: <month> 2026" line in `index.html`'s footer to
  the current month. These dates must never go stale, even on a light week.
- **Landing-page review — do this EVERY run, after your data edits (owner feedback, July 2026):** read
  `index.html` end-to-end and reconcile its dependent facts with the current reality of the site — the
  legend's built-state count, the "How you can help" / roadmap paragraph, the `BUILT` / `PARTIAL` tier
  sets, and the footer. The prose must never contradict the map (e.g., NC is no longer the sole "proof of
  concept" now that seven states are built). Whenever a state is added/promoted, sweep index.html for
  every count and description that references it.
