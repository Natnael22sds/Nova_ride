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
      { location: "City", fromAirport: 72, toAirport: 72 },
      { location: "Spryfield", fromAirport: 77, toAirport: 77 },
      { location: "Pass William Lake Rd", fromAirport: 83, toAirport: 83 },
      { location: "Herring Cove", fromAirport: 97, toAirport: 97 },
      { location: "Harrietsfield", fromAirport: 90, toAirport: 90 },
      { location: "Hatchet Lake", fromAirport: 90, toAirport: 90 },
      { location: "Head of St. Margarets", fromAirport: 91, toAirport: 91 },
      { location: "Hubley", fromAirport: 97, toAirport: 97 },
      { location: "Kennetcook", fromAirport: 95, toAirport: 95 },
      { location: "Ketch Harbour", fromAirport: 102, toAirport: 102 },
      { location: "Kingswood", fromAirport: 68, toAirport: 68 },
      { location: "Kingswood to Lucasville", fromAirport: 68, toAirport: 68 },
      { location: "Lucasville to Pockwock Rd", fromAirport: 68, toAirport: 68 },
      { location: "Pockwock Rd to End", fromAirport: 77, toAirport: 77 },
      { location: "Pockwock Rd to HWY 103", fromAirport: 77, toAirport: 77 },
      { location: "Lucasville", fromAirport: 68, toAirport: 68 },
      { location: "Ragged Lake", fromAirport: 68, toAirport: 68 },
      { location: "Tantallon", fromAirport: 90, toAirport: 90 },
      { location: "Tantallon (Upper)", fromAirport: 84, toAirport: 84 },
      { location: "Timberlea", fromAirport: 83, toAirport: 83 },
      { location: "Hammonds Plains", fromAirport: 68, toAirport: 68 },
      { location: "Exhibition Park", fromAirport: 77, toAirport: 77 },
      { location: "Five Island Lake", fromAirport: 97, toAirport: 97 },
    ]
  },
  {
    name: "Dartmouth",
    routes: [
      { location: "Downtown, Burnside, West of Albert St", fromAirport: 65, toAirport: 65 },
      { location: "Cole Harbour, Main St, Portland St", fromAirport: 70, toAirport: 70 },
      { location: "Woodside, Pleasant St to Esso Refinery", fromAirport: 70, toAirport: 70 },
      { location: "Shearwater", fromAirport: 77, toAirport: 77 },
      { location: "Eastern Passage", fromAirport: 77, toAirport: 77 },
      { location: "Lawrencetown", fromAirport: 77, toAirport: 77 },
      { location: "Lawrencetown (Upper)", fromAirport: 77, toAirport: 77 },
      { location: "Lawrencetown (West)", fromAirport: 91, toAirport: 91 },
      { location: "Lawrencetown (Beach)", fromAirport: 94, toAirport: 94 },
      { location: "Preston", fromAirport: 77, toAirport: 77 },
      { location: "Porters Lake", fromAirport: 100, toAirport: 100 },
      { location: "Shad Bay", fromAirport: 100, toAirport: 100 },
      { location: "Whites Lake", fromAirport: 100, toAirport: 100 },
      { location: "Cole Harbour", fromAirport: 70, toAirport: 70 },
    ]
  },
  {
    name: "Bedford",
    routes: [
      { location: "Bedford", fromAirport: 45, toAirport: 45 },
      { location: "Lakeview to Meadowbrook Dr", fromAirport: 54, toAirport: 54 },
      { location: "Meadowbrook Dr to Larry Uteck", fromAirport: 62, toAirport: 62 },
      { location: "Larry Uteck", fromAirport: 48, toAirport: 48 },
    ]
  },
  {
    name: "Sackville",
    routes: [
      { location: "Lower Sackville", fromAirport: 54, toAirport: 54 },
      { location: "Millwood", fromAirport: 63, toAirport: 63 },
      { location: "Middle Sackville (Lucasville Rd to Springfield Estates)", fromAirport: 63, toAirport: 63 },
      { location: "Upper Sackville (Springfield Estates to County Line)", fromAirport: 68, toAirport: 68 },
    ]
  },
  {
    name: "Airport Property",
    routes: [
      { location: "Airport Property", fromAirport: 22, toAirport: 22 },
      { location: "Aerotech", fromAirport: 22, toAirport: 22 },
      { location: "ADESA Auto Auction", fromAirport: 22, toAirport: 22 },
    ]
  },
  {
    name: "Beaverbank",
    routes: [
      { location: "Beaverbank to Kinsac", fromAirport: 63, toAirport: 63 },
      { location: "South Pine Heaven Rd (Including Kinsac)", fromAirport: 68, toAirport: 68 },
      { location: "Kinsac Rd to Beaverbank Villa", fromAirport: 74, toAirport: 74 },
    ]
  },
  {
    name: "Fall River & Area",
    routes: [
      { location: "Fall River (Inn on the Lake)", fromAirport: 44, toAirport: 44 },
      { location: "Waverley", fromAirport: 54, toAirport: 54 },
      { location: "Waverley (Silversides to City Limits)", fromAirport: 54, toAirport: 54 },
      { location: "Grand Lake", fromAirport: 44, toAirport: 44 },
      { location: "Oakfield", fromAirport: 44, toAirport: 44 },
      { location: "Oldham", fromAirport: 44, toAirport: 44 },
      { location: "Wellington", fromAirport: 49, toAirport: 49 },
      { location: "Dutch Settlement", fromAirport: 50, toAirport: 50 },
      { location: "Lake Fletcher", fromAirport: 49, toAirport: 49 },
      { location: "Lantz", fromAirport: 49, toAirport: 49 },
      { location: "Elmsdale", fromAirport: 49, toAirport: 49 },
      { location: "Enfield", fromAirport: 44, toAirport: 44 },
      { location: "Enfield (Past Legion, HWY 102 Overpass)", fromAirport: 49, toAirport: 49 },
      { location: "Goffs", fromAirport: 39, toAirport: 39 },
      { location: "Horne Settlement", fromAirport: 49, toAirport: 49 },
      { location: "Milford", fromAirport: 52, toAirport: 52 },
      { location: "Shubenacadie", fromAirport: 60, toAirport: 60 },
    ]
  },
  {
    name: "St. Margarets Bay",
    routes: [
      { location: "Bayside", fromAirport: 111, toAirport: 111 },
      { location: "Bayswater", fromAirport: 143, toAirport: 143 },
      { location: "Beachville", fromAirport: 77, toAirport: 77 },
      { location: "Black Point", fromAirport: 116, toAirport: 116 },
      { location: "Boutiliers Point", fromAirport: 106, toAirport: 106 },
      { location: "Brookside", fromAirport: 93, toAirport: 93 },
      { location: "Chezzetcook (East)", fromAirport: 116, toAirport: 116 },
      { location: "Chezzetcook (Head)", fromAirport: 116, toAirport: 116 },
      { location: "Chezzetcook (West)", fromAirport: 112, toAirport: 112 },
      { location: "Cow Bay", fromAirport: 83, toAirport: 83 },
      { location: "Dover (East)", fromAirport: 122, toAirport: 122 },
      { location: "Dover (West)", fromAirport: 128, toAirport: 128 },
      { location: "French Village", fromAirport: 101, toAirport: 101 },
      { location: "Glen Margaret", fromAirport: 108, toAirport: 108 },
      { location: "Glen Heven", fromAirport: 97, toAirport: 97 },
      { location: "Hubbards", fromAirport: 121, toAirport: 121 },
      { location: "Indian Harbour", fromAirport: 123, toAirport: 123 },
      { location: "Ingramport", fromAirport: 102, toAirport: 102 },
      { location: "Lake Echo", fromAirport: 86, toAirport: 86 },
      { location: "Lakeside", fromAirport: 83, toAirport: 83 },
      { location: "Minesville", fromAirport: 85, toAirport: 85 },
      { location: "Musquodoboit Harbour", fromAirport: 129, toAirport: 129 },
      { location: "Musquodoboit (Middle)", fromAirport: 103, toAirport: 103 },
      { location: "Musquodoboit (Upper)", fromAirport: 130, toAirport: 130 },
      { location: "Peggys Cove", fromAirport: 131, toAirport: 131 },
      { location: "Portuguese Cove", fromAirport: 102, toAirport: 102 },
      { location: "Prospect", fromAirport: 108, toAirport: 108 },
      { location: "Purcells Cove", fromAirport: 87, toAirport: 87 },
      { location: "Queensland", fromAirport: 121, toAirport: 121 },
      { location: "Sambro", fromAirport: 104, toAirport: 104 },
      { location: "Seabright", fromAirport: 101, toAirport: 101 },
      { location: "Terrance Bay", fromAirport: 113, toAirport: 113 },
    ]
  },
  {
    name: "Eastern Shore",
    routes: [
      { location: "Jeddore", fromAirport: 157, toAirport: 157 },
      { location: "Lake Charlotte", fromAirport: 152, toAirport: 152 },
      { location: "Meaghers Grant", fromAirport: 86, toAirport: 86 },
      { location: "Sheet Harbour", fromAirport: 251, toAirport: 251 },
      { location: "Ship Harbour", fromAirport: 197, toAirport: 197 },
      { location: "Tangier", fromAirport: 205, toAirport: 205 },
      { location: "Ecum Secum", fromAirport: 316, toAirport: 316 },
      { location: "Goldboro", fromAirport: 428, toAirport: 428 },
      { location: "Guysborough", fromAirport: 452, toAirport: 452 },
      { location: "Sherbrooke", fromAirport: 336, toAirport: 336 },
    ]
  },
  {
    name: "Truro & Surrounding",
    routes: [
      { location: "Truro", fromAirport: 123, toAirport: 123 },
      { location: "Truro (Bible Hill)", fromAirport: 133, toAirport: 133 },
      { location: "Stewiacke", fromAirport: 74, toAirport: 74 },
      { location: "Bass River", fromAirport: 202, toAirport: 202 },
      { location: "Debert", fromAirport: 154, toAirport: 154 },
      { location: "Glenhome", fromAirport: 163, toAirport: 163 },
      { location: "Brookfield", fromAirport: 99, toAirport: 99 },
      { location: "Maitland", fromAirport: 112, toAirport: 112 },
      { location: "Newport", fromAirport: 125, toAirport: 125 },
      { location: "Noel", fromAirport: 120, toAirport: 120 },
    ]
  },
  {
    name: "Windsor & Hantsport",
    routes: [
      { location: "Windsor", fromAirport: 135, toAirport: 135 },
      { location: "Windsor Junction", fromAirport: 54, toAirport: 54 },
      { location: "Falmouth", fromAirport: 143, toAirport: 143 },
      { location: "Hantsport", fromAirport: 157, toAirport: 157 },
      { location: "Mount Uniacke", fromAirport: 85, toAirport: 85 },
      { location: "Rawdon", fromAirport: 92, toAirport: 92 },
      { location: "Rawdon (Golden Mines)", fromAirport: 82, toAirport: 82 },
      { location: "Rawdon (Upper)", fromAirport: 73, toAirport: 73 },
      { location: "East Uniacke", fromAirport: 75, toAirport: 75 },
      { location: "Elderbank", fromAirport: 75, toAirport: 75 },
    ]
  },
  {
    name: "Long Destinations",
    routes: [
      { location: "Acadiaville", fromAirport: 448, toAirport: 448 },
      { location: "Aldershot", fromAirport: 215, toAirport: 215 },
      { location: "Amherst", fromAirport: 303, toAirport: 303 },
      { location: "Annapolis Royal", fromAirport: 362, toAirport: 362 },
      { location: "Antigonish", fromAirport: 330, toAirport: 330 },
      { location: "Arichat", fromAirport: 490, toAirport: 490 },
      { location: "Aulac, NB", fromAirport: 318, toAirport: 318 },
      { location: "Aylesford", fromAirport: 249, toAirport: 249 },
      { location: "Baddeck", fromAirport: 543, toAirport: 543 },
      { location: "Barrington", fromAirport: 457, toAirport: 457 },
      { location: "Bathurst, NB", fromAirport: 740, toAirport: 740 },
      { location: "Berwick", fromAirport: 236, toAirport: 236 },
      { location: "Blandford", fromAirport: 171, toAirport: 171 },
      { location: "Borden, PEI", fromAirport: 441, toAirport: 441 },
      { location: "Bridgetown", fromAirport: 323, toAirport: 323 },
      { location: "Bridgewater", fromAirport: 221, toAirport: 221 },
      { location: "Campbellton, NB", fromAirport: 906, toAirport: 906 },
      { location: "Canso", fromAirport: 502, toAirport: 502 },
      { location: "Canso Causeway", fromAirport: 450, toAirport: 450 },
      { location: "Cape North", fromAirport: 729, toAirport: 729 },
      { location: "Cape Tourmentine, NB", fromAirport: 405, toAirport: 405 },
      { location: "Caribou", fromAirport: 259, toAirport: 259 },
      { location: "Charlottetown, PEI", fromAirport: 507, toAirport: 507 },
      { location: "Chatham, NB", fromAirport: 608, toAirport: 608 },
      { location: "Cheticamp", fromAirport: 612, toAirport: 612 },
      { location: "Chester", fromAirport: 148, toAirport: 148 },
      { location: "Chester East", fromAirport: 144, toAirport: 144 },
      { location: "Chester Basin", fromAirport: 160, toAirport: 160 },
      { location: "Church Point", fromAirport: 470, toAirport: 470 },
      { location: "Clarks Harbour", fromAirport: 472, toAirport: 472 },
      { location: "Coldbrook", fromAirport: 214, toAirport: 214 },
      { location: "Cornwallis", fromAirport: 391, toAirport: 391 },
      { location: "Country Harbour", fromAirport: 426, toAirport: 426 },
      { location: "Deep Brook", fromAirport: 392, toAirport: 392 },
      { location: "Digby", fromAirport: 410, toAirport: 410 },
      { location: "Edmunston, NB", fromAirport: 1133, toAirport: 1133 },
      { location: "Fox Harbour", fromAirport: 261, toAirport: 261 },
      { location: "Fredericton, NB", fromAirport: 727, toAirport: 727 },
      { location: "Glace Bay", fromAirport: 655, toAirport: 655 },
      { location: "Grand Falls, NB", fromAirport: 1086, toAirport: 1086 },
      { location: "Greenwood", fromAirport: 269, toAirport: 269 },
      { location: "Ingonish", fromAirport: 680, toAirport: 680 },
      { location: "Inverness", fromAirport: 529, toAirport: 529 },
      { location: "Kentville", fromAirport: 205, toAirport: 205 },
      { location: "Kejimkujic", fromAirport: 338, toAirport: 338 },
      { location: "Kingston", fromAirport: 272, toAirport: 272 },
      { location: "La Have", fromAirport: 249, toAirport: 249 },
      { location: "Liverpool", fromAirport: 285, toAirport: 285 },
      { location: "Lockport", fromAirport: 384, toAirport: 384 },
      { location: "Louisbourg", fromAirport: 680, toAirport: 680 },
      { location: "Lunenburg", fromAirport: 210, toAirport: 210 },
      { location: "Mahone Bay", fromAirport: 190, toAirport: 190 },
      { location: "Margaree (Forks)", fromAirport: 558, toAirport: 558 },
      { location: "Meteghan", fromAirport: 497, toAirport: 497 },
      { location: "Middleton", fromAirport: 267, toAirport: 267 },
      { location: "Monastery", fromAirport: 375, toAirport: 375 },
      { location: "Moncton, NB", fromAirport: 417, toAirport: 417 },
      { location: "Mulgrave", fromAirport: 417, toAirport: 417 },
      { location: "New Germany", fromAirport: 251, toAirport: 251 },
      { location: "New Glasgow", fromAirport: 238, toAirport: 238 },
      { location: "New Minas", fromAirport: 197, toAirport: 197 },
      { location: "New Ross", fromAirport: 202, toAirport: 202 },
      { location: "New Waterford", fromAirport: 648, toAirport: 648 },
      { location: "North Sydney", fromAirport: 628, toAirport: 628 },
      { location: "Oak Island", fromAirport: 171, toAirport: 171 },
      { location: "Oxford", fromAirport: 249, toAirport: 249 },
      { location: "Parrsboro", fromAirport: 278, toAirport: 278 },
      { location: "Port Dufferin", fromAirport: 273, toAirport: 273 },
      { location: "Pictou", fromAirport: 248, toAirport: 248 },
      { location: "Port Hastings", fromAirport: 410, toAirport: 410 },
      { location: "Port Hawkesbury", fromAirport: 417, toAirport: 417 },
      { location: "Port Hood", fromAirport: 480, toAirport: 480 },
      { location: "Port Maitland", fromAirport: 532, toAirport: 532 },
      { location: "Pubnico", fromAirport: 488, toAirport: 488 },
      { location: "Pugwash", fromAirport: 290, toAirport: 290 },
      { location: "Riverport", fromAirport: 227, toAirport: 227 },
      { location: "Sackville, NB", fromAirport: 331, toAirport: 331 },
      { location: "Saint John, NB", fromAirport: 636, toAirport: 636 },
      { location: "Shediac, NB", fromAirport: 415, toAirport: 415 },
      { location: "Shelburne", fromAirport: 392, toAirport: 392 },
      { location: "Shippegan, NB", fromAirport: 750, toAirport: 750 },
      { location: "South Ohio (Yarmouth)", fromAirport: 549, toAirport: 549 },
      { location: "Springhill", fromAirport: 273, toAirport: 273 },
      { location: "Spry Bay", fromAirport: 224, toAirport: 224 },
      { location: "St. Peters", fromAirport: 490, toAirport: 490 },
      { location: "St. Stephen, NB", fromAirport: 906, toAirport: 906 },
      { location: "Stellarton", fromAirport: 234, toAirport: 234 },
      { location: "Summerside, PEI", fromAirport: 462, toAirport: 462 },
      { location: "Sussex, NB", fromAirport: 584, toAirport: 584 },
      { location: "Sydney", fromAirport: 631, toAirport: 631 },
      { location: "Sydney Mines", fromAirport: 626, toAirport: 626 },
      { location: "Tatamagouche", fromAirport: 213, toAirport: 213 },
      { location: "Tidnish", fromAirport: 347, toAirport: 347 },
      { location: "Trenton", fromAirport: 240, toAirport: 240 },
      { location: "Tupperville", fromAirport: 338, toAirport: 338 },
      { location: "Upper Clements (Park)", fromAirport: 310, toAirport: 310 },
      { location: "Wallace", fromAirport: 247, toAirport: 247 },
      { location: "Waterville", fromAirport: 224, toAirport: 224 },
      { location: "Wentworth", fromAirport: 210, toAirport: 210 },
      { location: "Westville", fromAirport: 228, toAirport: 228 },
      { location: "Weymouth", fromAirport: 453, toAirport: 453 },
      { location: "White Point (Beach Lodge)", fromAirport: 309, toAirport: 309 },
      { location: "Whycocomagh", fromAirport: 485, toAirport: 485 },
      { location: "Wolfville", fromAirport: 179, toAirport: 179 },
      { location: "Wood Island, PEI", fromAirport: 376, toAirport: 376 },
      { location: "Woodstock", fromAirport: 894, toAirport: 894 },
      { location: "Yarmouth", fromAirport: 572, toAirport: 572 },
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