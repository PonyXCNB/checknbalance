// ----- Missouri counties and St. Louis City -> U.S. House district (the 2022 plan, used Nov 3, 2026) -----
// Currency test, Wave 138: all 115 county-equivalents match the Missouri Secretary of State's official
// Nov 3, 2026 results, county by county (Kansas City election board counts are part of Jackson County).
// ds lists every district in a split county; d is the district with the most U.S. House votes in that county.
const COUNTIES = {
  "29001": {
    "n": "Adair",
    "d": 6
  },
  "29003": {
    "n": "Andrew",
    "d": 6
  },
  "29005": {
    "n": "Atchison",
    "d": 6
  },
  "29007": {
    "n": "Audrain",
    "d": 6
  },
  "29009": {
    "n": "Barry",
    "d": 7
  },
  "29011": {
    "n": "Barton",
    "d": 4
  },
  "29013": {
    "n": "Bates",
    "d": 4
  },
  "29015": {
    "n": "Benton",
    "d": 4
  },
  "29017": {
    "n": "Bollinger",
    "d": 8
  },
  "29019": {
    "n": "Boone",
    "d": 3,
    "ds": [
      3,
      4
    ]
  },
  "29021": {
    "n": "Buchanan",
    "d": 6
  },
  "29023": {
    "n": "Butler",
    "d": 8
  },
  "29025": {
    "n": "Caldwell",
    "d": 6
  },
  "29027": {
    "n": "Callaway",
    "d": 3
  },
  "29029": {
    "n": "Camden",
    "d": 4,
    "ds": [
      3,
      4
    ]
  },
  "29031": {
    "n": "Cape Girardeau",
    "d": 8
  },
  "29033": {
    "n": "Carroll",
    "d": 6
  },
  "29035": {
    "n": "Carter",
    "d": 8
  },
  "29037": {
    "n": "Cass",
    "d": 4
  },
  "29039": {
    "n": "Cedar",
    "d": 4
  },
  "29041": {
    "n": "Chariton",
    "d": 6
  },
  "29043": {
    "n": "Christian",
    "d": 7
  },
  "29045": {
    "n": "Clark",
    "d": 6
  },
  "29047": {
    "n": "Clay",
    "d": 5,
    "ds": [
      5,
      6
    ]
  },
  "29049": {
    "n": "Clinton",
    "d": 6
  },
  "29051": {
    "n": "Cole",
    "d": 3
  },
  "29053": {
    "n": "Cooper",
    "d": 3
  },
  "29055": {
    "n": "Crawford",
    "d": 3
  },
  "29057": {
    "n": "Dade",
    "d": 4
  },
  "29059": {
    "n": "Dallas",
    "d": 4
  },
  "29061": {
    "n": "Daviess",
    "d": 6
  },
  "29063": {
    "n": "DeKalb",
    "d": 6
  },
  "29065": {
    "n": "Dent",
    "d": 8
  },
  "29067": {
    "n": "Douglas",
    "d": 8
  },
  "29069": {
    "n": "Dunklin",
    "d": 8
  },
  "29071": {
    "n": "Franklin",
    "d": 2
  },
  "29073": {
    "n": "Gasconade",
    "d": 3
  },
  "29075": {
    "n": "Gentry",
    "d": 6
  },
  "29077": {
    "n": "Greene",
    "d": 7
  },
  "29079": {
    "n": "Grundy",
    "d": 6
  },
  "29081": {
    "n": "Harrison",
    "d": 6
  },
  "29083": {
    "n": "Henry",
    "d": 4
  },
  "29085": {
    "n": "Hickory",
    "d": 4
  },
  "29087": {
    "n": "Holt",
    "d": 6
  },
  "29089": {
    "n": "Howard",
    "d": 4
  },
  "29091": {
    "n": "Howell",
    "d": 8
  },
  "29093": {
    "n": "Iron",
    "d": 8
  },
  "29095": {
    "n": "Jackson",
    "d": 5,
    "ds": [
      4,
      5,
      6
    ]
  },
  "29097": {
    "n": "Jasper",
    "d": 7
  },
  "29099": {
    "n": "Jefferson",
    "d": 8,
    "ds": [
      3,
      8
    ]
  },
  "29101": {
    "n": "Johnson",
    "d": 4
  },
  "29103": {
    "n": "Knox",
    "d": 6
  },
  "29105": {
    "n": "Laclede",
    "d": 4
  },
  "29107": {
    "n": "Lafayette",
    "d": 4
  },
  "29109": {
    "n": "Lawrence",
    "d": 7
  },
  "29111": {
    "n": "Lewis",
    "d": 6
  },
  "29113": {
    "n": "Lincoln",
    "d": 6
  },
  "29115": {
    "n": "Linn",
    "d": 6
  },
  "29117": {
    "n": "Livingston",
    "d": 6
  },
  "29119": {
    "n": "McDonald",
    "d": 7
  },
  "29121": {
    "n": "Macon",
    "d": 6
  },
  "29123": {
    "n": "Madison",
    "d": 8
  },
  "29125": {
    "n": "Maries",
    "d": 3
  },
  "29127": {
    "n": "Marion",
    "d": 6
  },
  "29129": {
    "n": "Mercer",
    "d": 6
  },
  "29131": {
    "n": "Miller",
    "d": 3
  },
  "29133": {
    "n": "Mississippi",
    "d": 8
  },
  "29135": {
    "n": "Moniteau",
    "d": 3
  },
  "29137": {
    "n": "Monroe",
    "d": 6
  },
  "29139": {
    "n": "Montgomery",
    "d": 3
  },
  "29141": {
    "n": "Morgan",
    "d": 4
  },
  "29143": {
    "n": "New Madrid",
    "d": 8
  },
  "29145": {
    "n": "Newton",
    "d": 7
  },
  "29147": {
    "n": "Nodaway",
    "d": 6
  },
  "29149": {
    "n": "Oregon",
    "d": 8
  },
  "29151": {
    "n": "Osage",
    "d": 3
  },
  "29153": {
    "n": "Ozark",
    "d": 8
  },
  "29155": {
    "n": "Pemiscot",
    "d": 8
  },
  "29157": {
    "n": "Perry",
    "d": 8
  },
  "29159": {
    "n": "Pettis",
    "d": 4
  },
  "29161": {
    "n": "Phelps",
    "d": 8
  },
  "29163": {
    "n": "Pike",
    "d": 6
  },
  "29165": {
    "n": "Platte",
    "d": 6
  },
  "29167": {
    "n": "Polk",
    "d": 4
  },
  "29169": {
    "n": "Pulaski",
    "d": 4
  },
  "29171": {
    "n": "Putnam",
    "d": 6
  },
  "29173": {
    "n": "Ralls",
    "d": 6
  },
  "29175": {
    "n": "Randolph",
    "d": 6
  },
  "29177": {
    "n": "Ray",
    "d": 6
  },
  "29179": {
    "n": "Reynolds",
    "d": 8
  },
  "29181": {
    "n": "Ripley",
    "d": 8
  },
  "29183": {
    "n": "St. Charles",
    "d": 3,
    "ds": [
      2,
      3
    ]
  },
  "29185": {
    "n": "St. Clair",
    "d": 4
  },
  "29186": {
    "n": "Ste. Genevieve",
    "d": 8
  },
  "29187": {
    "n": "St. Francois",
    "d": 8
  },
  "29189": {
    "n": "St. Louis",
    "d": 2,
    "ds": [
      1,
      2
    ]
  },
  "29195": {
    "n": "Saline",
    "d": 4
  },
  "29197": {
    "n": "Schuyler",
    "d": 6
  },
  "29199": {
    "n": "Scotland",
    "d": 6
  },
  "29201": {
    "n": "Scott",
    "d": 8
  },
  "29203": {
    "n": "Shannon",
    "d": 8
  },
  "29205": {
    "n": "Shelby",
    "d": 6
  },
  "29207": {
    "n": "Stoddard",
    "d": 8
  },
  "29209": {
    "n": "Stone",
    "d": 7
  },
  "29211": {
    "n": "Sullivan",
    "d": 6
  },
  "29213": {
    "n": "Taney",
    "d": 7
  },
  "29215": {
    "n": "Texas",
    "d": 8
  },
  "29217": {
    "n": "Vernon",
    "d": 4
  },
  "29219": {
    "n": "Warren",
    "d": 2,
    "ds": [
      2,
      3
    ]
  },
  "29221": {
    "n": "Washington",
    "d": 3
  },
  "29223": {
    "n": "Wayne",
    "d": 8
  },
  "29225": {
    "n": "Webster",
    "d": 4,
    "ds": [
      4,
      7
    ]
  },
  "29227": {
    "n": "Worth",
    "d": 6
  },
  "29229": {
    "n": "Wright",
    "d": 8
  },
  "29510": {
    "n": "St. Louis City",
    "d": 1
  }
};
