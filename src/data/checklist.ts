export const CHECKLIST: { section: string; items: string[] }[] = [
  {
    section: "Paperwork and identity",
    items: [
      "VIN on the dash, the driver door jamb and the title all match",
      "Title is in the seller's name and has no brand (salvage, rebuilt, flood, lemon)",
      "Ask whether there's a loan on the car and how it will be paid off",
      "Run a vehicle history report: accidents, number of owners, odometer readings",
      "Check the VIN for open safety recalls (free on this site and at nhtsa.gov)",
    ],
  },
  {
    section: "Walk-around",
    items: [
      "Panel gaps even, no overspray, paint color matches on every panel",
      "Bolts on the fenders and hood haven't been turned (signs of crash repair)",
      "Frame rails, rocker panels and wheel wells: no heavy rust or kinks",
      "Flood signs: silt under the carpet, rusty seat rails, musty smell",
      "Tires: even wear and matching brands; check the 4-digit date code",
      "Glass, lights and wheels: chips, cracks, curb rash",
    ],
  },
  {
    section: "Cold start (ask the seller not to warm it up)",
    items: [
      "Look in the coolant reservoir before starting: right color, no sludge",
      "Listen at start-up: rattle, whine, knock or ticking",
      "Smoke from the tailpipe: blue = oil, white and sweet = coolant, black = fuel",
      "All dash lights come on with the key and then go out",
    ],
  },
  {
    section: "Fluids and leaks",
    items: [
      "Oil level and color; no sludge under the oil cap; no gas smell",
      "Transmission fluid color and smell, if it has a dipstick",
      "Look under the car for fresh drips after it has been parked",
    ],
  },
  {
    section: "Scan tool (a $25–$60 OBD2 reader works)",
    items: [
      "Read stored and pending trouble codes",
      "Readiness monitors: several 'not ready' can mean codes were just cleared",
      "Odometer matches the history report",
    ],
  },
  {
    section: "Test drive (20 minutes or more)",
    items: [
      "Light throttle from 20 to 45 mph: no shudder or judder",
      "Hard acceleration onto the highway: no slipping, flaring or hesitation",
      "Brakes: no pulsing, pulling or grinding",
      "Steering and suspension: no clunks, wandering or vibration",
      "Heat and AC on every fan speed; 4WD engages if equipped",
    ],
  },
  {
    section: "Before you pay",
    items: [
      "Get a pre-purchase inspection from an independent mechanic you choose",
      "Get the title, a signed bill of sale and every spare key",
    ],
  },
];

export const WALK_AWAY = [
  "Branded title (salvage, rebuilt, flood, lemon)",
  "VIN doesn't match on every location",
  "Odometer doesn't line up with the history report",
  "Frame damage or rust through structural parts",
  "Signs of flood damage",
  "Transmission slips, shudders or flares on the drive",
  "Coolant and transmission fluid mixed together",
  "A 'do not drive' safety recall that hasn't been fixed",
  "Seller won't let a mechanic look at it",
];
