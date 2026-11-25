export interface Route {
  location: string;
  fromAirport: number;
  toAirport: number;
}

export interface ZoneData {
  name: string;
  routes: Route[];
}


export const flatRatesData: ZoneData[] = [
  {
    name: "Halifax",
    routes: [
      { location: "City (Peninsula)", fromAirport: 63, toAirport: 68 },
      { location: "Spryfield (incl. All South of Bay Rd. to Williams Lake Rd.)", fromAirport: 68, toAirport: 73 },
      { location: "Spryfield - South of William Lake", fromAirport: 68, toAirport: 73 },
      { location: "Ragged Lake", fromAirport: 63, toAirport: 68 },
    ]
  },
  {
    name: "Dartmouth",
    routes: [
      { location: "All of City of Dartmouth", fromAirport: 58, toAirport: 63 },
      { location: "Forest Hills & East to Montague Rd", fromAirport: 58, toAirport: 58 },
      { location: "Cole Harbour", fromAirport: 63, toAirport: 68 },
      { location: "Woodside", fromAirport: 58, toAirport: 58 },
      { location: "Beyond Refinery to Shearwater", fromAirport: 63, toAirport: 68 },
      { location: "Montague Rd to Ross Road", fromAirport: 63, toAirport: 68 },
    ]
  },
  {
    name: "Bedford",
    routes: [
      { location: "Town of Bedford to Hammonds Plains Rd.", fromAirport: 56, toAirport: 58 },
      { location: "South of Hammonds Plains Rd. to Clearwater", fromAirport: 48, toAirport: 52 },
      { location: "Bedford South", fromAirport: 58, toAirport: 58 },
    ]
  },
  {
    name: "Sackville",
    routes: [
      { location: "Lower (Cobequid to Lucasville Rd.)", fromAirport: 53, toAirport: 58 },
      { location: "Cobequid Rd. to Windsor Jct. Crossroads", fromAirport: 53, toAirport: 58 },
      { location: "Middle (Lucasville Rd. to Springfield Estates)", fromAirport: 58, toAirport: 63 },
      { location: "Upper (Springfield Estates to County Line)", fromAirport: 63, toAirport: 68 },
    ]
  },
  {
    name: "Beaverbank",
    routes: [
      { location: "South of Pinehaven Rd. Including Kinsac Rd", fromAirport: 58, toAirport: 63 },
      { location: "Kinsac Rd", fromAirport: 63, toAirport: 68 },
      { location: "Kinsac Rd to Beaverbank Villa", fromAirport: 68, toAirport: 73 },
    ]
  },
  {
    name: "Hammonds Plains",
    routes: [
      { location: "Kingswood", fromAirport: 63, toAirport: 66 },
      { location: "Pockwock Rd to End", fromAirport: 68, toAirport: 73 },
      { location: "Pockwock Rd to Hwy. #103", fromAirport: 73, toAirport: 73 },
    ]
  },
  {
    name: "Other Areas A-G",
    routes: [
      { location: "Bayside", fromAirport: 83, toAirport: 88 },
      { location: "Bayswater", fromAirport: 113, toAirport: 118 },
      { location: "Beechville", fromAirport: 63, toAirport: 68 },
      { location: "Black Point", fromAirport: 93, toAirport: 98 },
      { location: "Boutiliers Point", fromAirport: 93, toAirport: 98 },
      { location: "Brookfield", fromAirport: 92, toAirport: 97 },
      { location: "Brookside", fromAirport: 78, toAirport: 83 },
      { location: "Chezzetcook (East)", fromAirport: 98, toAirport: 103 },
      { location: "Chezzetcook (Head)", fromAirport: 98, toAirport: 103 },
      { location: "Chezzetcook (West)", fromAirport: 98, toAirport: 103 },
      { location: "Cow Bay", fromAirport: 68, toAirport: 73 },
      { location: "Dover (East)", fromAirport: 93, toAirport: 98 },
      { location: "Dover (West)", fromAirport: 98, toAirport: 103 },
      { location: "Dutch Settlement", fromAirport: 38, toAirport: 43 },
      { location: "Eastern Passage", fromAirport: 63, toAirport: 68 },
      { location: "Elderbank", fromAirport: 58, toAirport: 63 },
      { location: "Elmsdale", fromAirport: 53, toAirport: 58 },
      { location: "Enfield", fromAirport: 53, toAirport: 58 },
      { location: "Exhibition Park", fromAirport: 63, toAirport: 68 },
      { location: "Fall River", fromAirport: 53, toAirport: 53 },
      { location: "Five Island Lake", fromAirport: 83, toAirport: 88 },
      { location: "French Village", fromAirport: 83, toAirport: 88 },
      { location: "Glen Haven", fromAirport: 83, toAirport: 88 },
      { location: "Glen Margaret", fromAirport: 93, toAirport: 98 },
      { location: "Grand Lake", fromAirport: 53, toAirport: 58 },
    ]
  },
  {
    name: "Other Areas H-L",
    routes: [
      { location: "Hackett's Cove", fromAirport: 98, toAirport: 103 },
      { location: "Harrietsfield", fromAirport: 78, toAirport: 83 },
      { location: "Hatchet Lake", fromAirport: 78, toAirport: 83 },
      { location: "Head of St. Margaret's Bay", fromAirport: 78, toAirport: 83 },
      { location: "Herring Cove", fromAirport: 83, toAirport: 88 },
      { location: "Hubbards", fromAirport: 103, toAirport: 108 },
      { location: "Hubley", fromAirport: 83, toAirport: 88 },
      { location: "Indian Harbour", fromAirport: 103, toAirport: 108 },
      { location: "Ingramport", fromAirport: 88, toAirport: 93 },
      { location: "Jeddore (East)", fromAirport: 133, toAirport: 138 },
      { location: "Jeddore (Head)", fromAirport: 123, toAirport: 128 },
      { location: "Jeddore (West)", fromAirport: 128, toAirport: 133 },
      { location: "Kennetcook", fromAirport: 68, toAirport: 73 },
      { location: "Ketch Harbour", fromAirport: 88, toAirport: 93 },
      { location: "Kingswood", fromAirport: 53, toAirport: 58 },
      { location: "Lakeside", fromAirport: 68, toAirport: 73 },
      { location: "Lakeview", fromAirport: 43, toAirport: 48 },
      { location: "Lake Charlotte", fromAirport: 117, toAirport: 122 },
      { location: "Lake Echo", fromAirport: 73, toAirport: 78 },
      { location: "Lake Fletcher", fromAirport: 53, toAirport: 58 },
      { location: "Lantz", fromAirport: 53, toAirport: 58 },
      { location: "Lawrence Town HFX. Co. Upper (Ross Rd/Cole Hbr)", fromAirport: 63, toAirport: 68 },
      { location: "Lawrence Town HFX. Co. West", fromAirport: 73, toAirport: 78 },
      { location: "Lawrence Town (Beach)", fromAirport: 78, toAirport: 83 },
      { location: "Lucasville", fromAirport: 53, toAirport: 58 },
    ]
  },
  {
    name: "Other Areas M-S",
    routes: [
      { location: "Maitland", fromAirport: 98, toAirport: 103 },
      { location: "Meaghers Grant", fromAirport: 73, toAirport: 78 },
      { location: "Milford", fromAirport: 53, toAirport: 58 },
      { location: "Minesville", fromAirport: 73, toAirport: 78 },
      { location: "Mount Uniacke", fromAirport: 73, toAirport: 78 },
      { location: "Musquodoboit (Harbour & Upper)", fromAirport: 108, toAirport: 113 },
      { location: "Musquodoboit (Middle)", fromAirport: 88, toAirport: 93 },
      { location: "Newport", fromAirport: 103, toAirport: 108 },
      { location: "Oakfield", fromAirport: 53, toAirport: 58 },
      { location: "Oldham", fromAirport: 53, toAirport: 58 },
      { location: "Peggy's Cove", fromAirport: 108, toAirport: 113 },
      { location: "Porters Lake", fromAirport: 83, toAirport: 88 },
      { location: "Portuguese Cove", fromAirport: 88, toAirport: 93 },
      { location: "Preston (East & North)", fromAirport: 63, toAirport: 68 },
      { location: "Prospect", fromAirport: 93, toAirport: 98 },
      { location: "Purcells Cove", fromAirport: 73, toAirport: 78 },
      { location: "Queensland", fromAirport: 103, toAirport: 108 },
      { location: "Rawden", fromAirport: 78, toAirport: 83 },
      { location: "Rawden (Goldmines)", fromAirport: 75, toAirport: 80 },
      { location: "Rawden (Upper)", fromAirport: 66, toAirport: 71 },
      { location: "Sambro", fromAirport: 88, toAirport: 93 },
      { location: "Seabright", fromAirport: 88, toAirport: 93 },
      { location: "Shad Bay", fromAirport: 83, toAirport: 88 },
      { location: "Sheet Harbour", fromAirport: 200, toAirport: 205 },
      { location: "Shubenacadie", fromAirport: 48, toAirport: 53 },
      { location: "Stewiacke", fromAirport: 58, toAirport: 63 },
    ]
  },
  {
    name: "Other Areas T-Z",
    routes: [
      { location: "Tantallon", fromAirport: 78, toAirport: 83 },
      { location: "Tantallon (Upper)", fromAirport: 73, toAirport: 78 },
      { location: "Terrence Bay", fromAirport: 93, toAirport: 98 },
      { location: "Timberlea", fromAirport: 68, toAirport: 73 },
      { location: "Truro", fromAirport: 103, toAirport: 108 },
      { location: "Waverley", fromAirport: 53, toAirport: 58 },
      { location: "Waverley (Silversides to City)", fromAirport: 45, toAirport: 50 },
      { location: "Wellington", fromAirport: 53, toAirport: 58 },
      { location: "Whites Lake", fromAirport: 83, toAirport: 88 },
      { location: "Windsor", fromAirport: 113, toAirport: 118 },
      { location: "Windsor Junction", fromAirport: 53, toAirport: 53 },
    ]
  },
  {
    name: "Long Destinations A-C",
    routes: [
      { location: "Acadiaville", fromAirport: 378, toAirport: 378 },
      { location: "Amherst", fromAirport: 265, toAirport: 265 },
      { location: "Aldershot", fromAirport: 158, toAirport: 158 },
      { location: "Annapolis Royal", fromAirport: 302, toAirport: 302 },
      { location: "Antigonish", fromAirport: 274, toAirport: 274 },
      { location: "Arichat", fromAirport: 461, toAirport: 461 },
      { location: "Aylesford", fromAirport: 202, toAirport: 202 },
      { location: "Baddeck", fromAirport: 463, toAirport: 463 },
      { location: "Barrington", fromAirport: 386, toAirport: 386 },
      { location: "Bass River", fromAirport: 160, toAirport: 160 },
      { location: "Berwick", fromAirport: 190, toAirport: 190 },
      { location: "Bible Hill", fromAirport: 113, toAirport: 113 },
      { location: "Blandford", fromAirport: 133, toAirport: 133 },
      { location: "Bridgetown", fromAirport: 300, toAirport: 300 },
      { location: "Bridgewater", fromAirport: 185, toAirport: 185 },
      { location: "Canso", fromAirport: 426, toAirport: 426 },
      { location: "Canso Causeway", fromAirport: 344, toAirport: 344 },
      { location: "Cape North", fromAirport: 628, toAirport: 628 },
      { location: "Caribou (PEI Ferry)", fromAirport: 210, toAirport: 210 },
      { location: "Chester (East)", fromAirport: 120, toAirport: 120 },
      { location: "Chester", fromAirport: 125, toAirport: 125 },
      { location: "Chester (Basin)", fromAirport: 140, toAirport: 140 },
      { location: "Chetticamp", fromAirport: 524, toAirport: 524 },
      { location: "Church Point", fromAirport: 398, toAirport: 398 },
      { location: "Clarks Harbour", fromAirport: 382, toAirport: 382 },
      { location: "Coldbrook", fromAirport: 165, toAirport: 165 },
      { location: "Cornwallis", fromAirport: 328, toAirport: 328 },
      { location: "Country Harbour", fromAirport: 359, toAirport: 359 },
    ]
  },
  {
    name: "Long Destinations D-L",
    routes: [
      { location: "Debert", fromAirport: 118, toAirport: 118 },
      { location: "Deep Brook", fromAirport: 329, toAirport: 329 },
      { location: "Digby", fromAirport: 345, toAirport: 345 },
      { location: "Ecum Secum", fromAirport: 261, toAirport: 261 },
      { location: "Falmouth", fromAirport: 108, toAirport: 108 },
      { location: "Fox Harbour", fromAirport: 213, toAirport: 213 },
      { location: "Glace Bay", fromAirport: 562, toAirport: 562 },
      { location: "Glenholme", fromAirport: 126, toAirport: 126 },
      { location: "Goldboro", fromAirport: 361, toAirport: 361 },
      { location: "Grand Pre", fromAirport: 135, toAirport: 135 },
      { location: "Greenwood", fromAirport: 235, toAirport: 235 },
      { location: "Guysborough", fromAirport: 382, toAirport: 382 },
      { location: "Hantsport", fromAirport: 120, toAirport: 120 },
      { location: "Ingonish", fromAirport: 584, toAirport: 584 },
      { location: "Inverness", fromAirport: 450, toAirport: 450 },
      { location: "Kentville", fromAirport: 167, toAirport: 167 },
      { location: "Kejimkujik", fromAirport: 281, toAirport: 281 },
      { location: "Kingston", fromAirport: 250, toAirport: 250 },
      { location: "La Have", fromAirport: 202, toAirport: 202 },
      { location: "Liverpool", fromAirport: 234, toAirport: 234 },
      { location: "Lockport", fromAirport: 308, toAirport: 308 },
      { location: "Louisbourg", fromAirport: 584, toAirport: 584 },
      { location: "Lunenburg", fromAirport: 172, toAirport: 172 },
    ]
  },
  {
    name: "Long Destinations M-R",
    routes: [
      { location: "Mahone Bay", fromAirport: 163, toAirport: 163 },
      { location: "Margaree (Forks)", fromAirport: 476, toAirport: 476 },
      { location: "Meteghan", fromAirport: 422, toAirport: 422 },
      { location: "Middleton", fromAirport: 218, toAirport: 218 },
      { location: "Monastery", fromAirport: 314, toAirport: 314 },
      { location: "Mulgrave", fromAirport: 351, toAirport: 351 },
      { location: "New Germany", fromAirport: 204, toAirport: 204 },
      { location: "New Glasgow", fromAirport: 200, toAirport: 200 },
      { location: "New Minas", fromAirport: 156, toAirport: 156 },
      { location: "New Ross", fromAirport: 160, toAirport: 160 },
      { location: "New Waterford", fromAirport: 556, toAirport: 556 },
      { location: "North Sydney", fromAirport: 538, toAirport: 538 },
      { location: "Oak Island", fromAirport: 133, toAirport: 133 },
      { location: "Oxford", fromAirport: 202, toAirport: 202 },
      { location: "Parrsboro", fromAirport: 228, toAirport: 228 },
      { location: "Port Dufferin", fromAirport: 228, toAirport: 228 },
      { location: "Pictou", fromAirport: 215, toAirport: 215 },
      { location: "Port Hastings", fromAirport: 344, toAirport: 344 },
      { location: "Port Hawkesbury", fromAirport: 351, toAirport: 351 },
      { location: "Port Hood", fromAirport: 406, toAirport: 406 },
      { location: "Port Maitland", fromAirport: 453, toAirport: 453 },
      { location: "Pubnico", fromAirport: 414, toAirport: 414 },
      { location: "Pugwash", fromAirport: 238, toAirport: 238 },
      { location: "Riverport", fromAirport: 182, toAirport: 182 },
    ]
  },
  {
    name: "Long Destinations S-Z",
    routes: [
      { location: "Sherbrook", fromAirport: 279, toAirport: 279 },
      { location: "Shelburne", fromAirport: 330, toAirport: 330 },
      { location: "Ship Harbour", fromAirport: 156, toAirport: 156 },
      { location: "South Ohio (Yarmouth)", fromAirport: 468, toAirport: 468 },
      { location: "Springhill", fromAirport: 223, toAirport: 223 },
      { location: "Spry Bay", fromAirport: 180, toAirport: 180 },
      { location: "St. Peters", fromAirport: 416, toAirport: 416 },
      { location: "Stellarton", fromAirport: 189, toAirport: 189 },
      { location: "Sydney", fromAirport: 541, toAirport: 541 },
      { location: "Sydney Mines", fromAirport: 536, toAirport: 536 },
      { location: "Tangier", fromAirport: 163, toAirport: 163 },
      { location: "Tatamagouche", fromAirport: 170, toAirport: 170 },
      { location: "Tidnish", fromAirport: 289, toAirport: 289 },
      { location: "Tupperville", fromAirport: 281, toAirport: 281 },
      { location: "Waterville", fromAirport: 180, toAirport: 180 },
      { location: "Wallace", fromAirport: 200, toAirport: 200 },
      { location: "Wentworth", fromAirport: 167, toAirport: 167 },
      { location: "Westville", fromAirport: 183, toAirport: 183 },
      { location: "Weymouth", fromAirport: 383, toAirport: 383 },
      { location: "White Point", fromAirport: 255, toAirport: 255 },
      { location: "Whycocomagh", fromAirport: 411, toAirport: 411 },
      { location: "Wolfville", fromAirport: 140, toAirport: 140 },
      { location: "Yarmouth", fromAirport: 488, toAirport: 488 },
    ]
  },
  {
    name: "New Brunswick & PEI",
    routes: [
      { location: "Aulac, NB", fromAirport: 263, toAirport: 263 },
      { location: "Bathurst, NB", fromAirport: 637, toAirport: 637 },
      { location: "Bordon, PEI", fromAirport: 372, toAirport: 372 },
      { location: "Campbellto, NB", fromAirport: 785, toAirport: 785 },
      { location: "Cape Tormentine, NB", fromAirport: 340, toAirport: 340 },
      { location: "Charlottetown, PEI", fromAirport: 465, toAirport: 465 },
      { location: "Chatham, NB", fromAirport: 520, toAirport: 520 },
      { location: "Edmunston, NB", fromAirport: 986, toAirport: 986 },
      { location: "Fredericton, NB", fromAirport: 626, toAirport: 626 },
      { location: "Grand Falls, NB", fromAirport: 944, toAirport: 944 },
      { location: "Moncton, NB", fromAirport: 340, toAirport: 340 },
      { location: "Sackville, NB", fromAirport: 545, toAirport: 545 },
      { location: "Saint John, NB", fromAirport: 545, toAirport: 545 },
      { location: "Shediac, NB", fromAirport: 349, toAirport: 349 },
      { location: "Shippegan, NB", fromAirport: 646, toAirport: 646 },
      { location: "St. Stephen, NB", fromAirport: 785, toAirport: 785 },
      { location: "Summerside, PEI", fromAirport: 391, toAirport: 391 },
      { location: "Sussex, NB", fromAirport: 499, toAirport: 499 },
      { location: "Woodstock, NB", fromAirport: 774, toAirport: 774 },
    ]
  }
];

// Helper function to get all routes as a flat array
export const getAllRoutes = (): Route[] => {
  return flatRatesData.flatMap(zone => zone.routes);
};

// Helper function to get unique zones
export const getZones = (): string[] => {
  return flatRatesData.map(zone => zone.name);
};

// Helper function to get routes by zone
export const getRoutesByZone = (zoneName: string): Route[] => {
  const zone = flatRatesData.find(z => z.name === zoneName);
  return zone ? zone.routes : [];
};

// Helper function to search routes
export const searchRoutes = (query: string): Route[] => {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return getAllRoutes();
  
  return getAllRoutes().filter(
    route => 
      route.location.toLowerCase().includes(lowerQuery)
  );
};