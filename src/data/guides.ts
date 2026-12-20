import { SRC } from "./sources";
import type { Guide, Issue } from "./types";

/*
 * Every guide is one model generation. Year pages are built from these by
 * picking the issues whose year range covers that year.
 *
 * Rules for editing:
 * - Every issue needs at least one real, public source.
 * - Costs are rough independent-shop ranges and must say so on the page.
 * - Never add anything from a dealership's internal systems or customers.
 */

const nissanCvt2013: Omit<Issue, "id" | "years"> = {
  title: "CVT judder, slipping or early failure",
  appliesTo: "CVT automatic",
  severity: "red",
  summary:
    "Nissan's continuously variable transmissions from this era have a long record of shudder, whine and early failure. Nissan extended CVT coverage on many of these cars after class-action settlements, but most of that coverage has now run out by age or miles.",
  symptoms:
    "Shudder or judder at light throttle between about 20 and 45 mph, a rising whine, slipping or the engine revving without the car speeding up, limp mode, or a check-engine light with transmission codes.",
  howToCheck:
    "Drive it warm for at least 20 minutes. Hold light, steady throttle from 20 to 45 mph and feel for shudder. Do a full-throttle merge and watch for flare. Ask for CVT fluid change and any valve body or transmission replacement receipts. Scan for stored transmission codes.",
  cost: "Reprogram or valve body: about $500 to $1,500. Replacement transmission: about $3,500 to $7,500.",
  coverage:
    "Settlements extended CVT warranties to 84 months or 84,000 miles on many 2013 to 2019 models. Check the exact model and year before counting on it.",
  sources: [SRC.nissanCvtOverview],
};

const milkshake: Omit<Issue, "id" | "years"> = {
  title: "Radiator leaks coolant into the transmission ('strawberry milkshake')",
  appliesTo: "5-speed automatic",
  severity: "red",
  summary:
    "The transmission cooler inside the radiator can crack and mix engine coolant with transmission fluid. That mix destroys the automatic transmission. Nissan's extended coverage on this has expired on every truck.",
  symptoms:
    "Shudder, slipping or flaring between shifts, no upshift, pink or milky coolant, overheating.",
  howToCheck:
    "With the engine COLD, look in the coolant reservoir for pink or tan sludge. Pull the transmission dipstick: pink, foamy or milky fluid is bad. Ask for a radiator replacement receipt or look for a non-original radiator. If the radiator was never replaced, plan to replace it now even if the fluids look clean.",
  cost: "Radiator: about $400 to $900. Transmission rebuild or replace: about $3,000 to $5,500.",
  coverage: "Extended to 8 years/80,000 miles with a copay to 10 years/100,000 miles. Expired.",
  sources: [SRC.nissanRadiatorExtension, SRC.milkshakeExplainer],
};

const vq40Chains: Omit<Issue, "id" | "years"> = {
  title: "Timing chain whine on the 4.0L V6",
  appliesTo: "4.0L V6 (VQ40DE)",
  severity: "amber",
  summary:
    "Plastic secondary chain tensioner shoes wear and the timing chains start to whine. Early builds are the worst.",
  symptoms: "A whine or buzz that rises with engine speed, loudest around 1,500 to 2,500 rpm.",
  howToCheck:
    "Listen at idle and during light revs with the hood open. Ask for timing chain service records.",
  cost: "About $1,500 to $2,500 for secondary chains and tensioner shoes.",
  sources: [SRC.vq40ChainTsb],
};

export const GUIDES: Guide[] = [
  {
    make: "Nissan",
    model: "Rogue",
    generation: "2nd gen (T32)",
    years: [2014, 2020],
    bodyStyle: "Compact SUV",
    verdict:
      "A roomy, comfortable compact SUV that sells cheap for a reason: the CVT. A well-documented one with fluid changes can be fine, but walk away from any shudder on the test drive.",
    issues: [
      { id: "rogue-cvt", years: [2014, 2018], ...nissanCvt2013 },
      {
        id: "rogue-aeb",
        years: [2017, 2018],
        title: "Automatic emergency braking activating with nothing ahead",
        appliesTo: "Cars with automatic emergency braking",
        severity: "info",
        summary:
          "Federal safety regulators investigated reports of the automatic emergency braking system slamming on the brakes for no reason on about 553,000 Rogues.",
        symptoms: "Sudden hard braking or forward-collision warnings with no obstacle, often near bridges or railroad tracks.",
        howToCheck:
          "Ask if the radar software update was done. On the test drive, note any false warnings.",
        cost: "Usually a software update at a Nissan dealer.",
        sources: [SRC.rogueAebProbe],
      },
    ],
    extraChecks: [
      "Ask for CVT fluid change records (every 25,000 to 30,000 miles is the safe bet).",
      "Check the rear liftgate struts and the AWD coupling for noise on tight turns.",
    ],
  },
  {
    make: "Nissan",
    model: "Rogue",
    generation: "3rd gen (T33)",
    years: [2021, 2024],
    bodyStyle: "Compact SUV",
    verdict:
      "A big step up in quality, but the 1.5L VC-Turbo engine used from 2022 has a serious recall for engine bearing damage. Only buy one with the recall done or with proof it doesn't apply.",
    issues: [
      {
        id: "rogue-vc-turbo",
        years: [2021, 2024],
        title: "VC-Turbo engine bearing defect (recall)",
        appliesTo: "1.5L 3-cylinder VC-Turbo (KR15DDT)",
        severity: "red",
        summary:
          "Possible manufacturing flaws in the engine bearings can damage the engine and cause it to fail while driving. Nissan recalled about 480,000 vehicles in 2025.",
        symptoms: "Knocking from the engine, loss of power, check-engine light, or the engine quitting.",
        howToCheck:
          "Run the VIN through our free recall lookup and on nhtsa.gov. Ask for proof the recall inspection or engine replacement was done.",
        cost: "Free at a Nissan dealer when the recall applies.",
        coverage: "Safety recall 25V437.",
        sources: [SRC.vcTurboRecallNews, SRC.vcTurboRecallDoc],
      },
    ],
    extraChecks: ["Confirm which engine it has: the recall hits the 1.5L turbo, not the older 2.5L."],
  },
  {
    make: "Nissan",
    model: "Altima",
    generation: "5th gen (L33)",
    years: [2013, 2018],
    bodyStyle: "Midsize sedan",
    verdict:
      "Cheap to buy and good on gas, but nearly every one of these has a CVT and a hood latch recall. Budget for a transmission risk or keep looking.",
    issues: [
      { id: "altima-cvt-13", years: [2013, 2018], ...nissanCvt2013 },
      {
        id: "altima-hood",
        years: [2013, 2018],
        title: "Hood can pop open while driving (recall)",
        severity: "amber",
        summary:
          "The secondary hood latch can corrode and stick, letting the hood fly open at speed if the main latch isn't fully closed.",
        symptoms: "Hood that doesn't latch cleanly, a stiff or stuck safety catch.",
        howToCheck:
          "Open and close the hood. The safety catch should move freely. Run the VIN for open recalls.",
        cost: "Free at a Nissan dealer when the recall is open.",
        sources: [SRC.altimaHoodLatch],
      },
    ],
    extraChecks: ["Check the AC: weak AC from a failing condenser or compressor is common at this age."],
  },
  {
    make: "Nissan",
    model: "Altima",
    generation: "6th gen (L34)",
    years: [2019, 2024],
    bodyStyle: "Midsize sedan",
    verdict:
      "The 2.5L models are the safer pick. The 2.0L VC-Turbo in 2019 and 2020 is part of the engine bearing recall.",
    issues: [
      {
        id: "altima-vc-turbo",
        years: [2019, 2020],
        title: "VC-Turbo engine bearing defect (recall)",
        appliesTo: "2.0L VC-Turbo (KR20DDET)",
        severity: "red",
        summary:
          "Possible engine bearing manufacturing flaws can lead to engine failure while driving.",
        symptoms: "Engine knock, loss of power, check-engine light.",
        howToCheck: "Run the VIN for open recalls and ask for proof the fix was done.",
        cost: "Free at a Nissan dealer when the recall applies.",
        coverage: "Safety recall 25V437.",
        sources: [SRC.vcTurboRecallNews, SRC.vcTurboRecallDoc],
      },
    ],
    extraChecks: ["Do the CVT test drive anyway: smooth light-throttle acceleration with no shudder."],
  },
  {
    make: "Nissan",
    model: "Sentra",
    generation: "7th gen (B17)",
    years: [2013, 2019],
    bodyStyle: "Compact sedan",
    verdict: "Cheap commuter, but the CVT is the whole story. Only buy with records and a clean test drive.",
    issues: [{ id: "sentra-cvt", years: [2013, 2019], ...nissanCvt2013 }],
    extraChecks: ["Listen for CVT whine at highway speed."],
  },
  {
    make: "Nissan",
    model: "Versa",
    generation: "2nd gen (N17)",
    years: [2012, 2019],
    bodyStyle: "Subcompact sedan",
    verdict:
      "Basic, cheap transportation. Manual-transmission cars dodge the CVT problem entirely; CVT cars need a careful drive.",
    issues: [{ id: "versa-cvt", years: [2012, 2019], ...nissanCvt2013 }],
    extraChecks: ["If it has the 5-speed manual, check the clutch engagement point instead."],
  },
  {
    make: "Nissan",
    model: "Pathfinder",
    generation: "4th gen (R52)",
    years: [2013, 2020],
    bodyStyle: "3-row SUV",
    verdict:
      "Comfortable 3-row family hauler with a CVT. 2015 to 2018 got the extended CVT warranty, and every year deserves a careful test drive.",
    issues: [{ id: "pathfinder-cvt", years: [2015, 2018], ...nissanCvt2013 }],
    extraChecks: ["Check the CVT and the AWD transfer unit for whine. Ask about towing history."],
  },
  {
    make: "Nissan",
    model: "Murano",
    generation: "3rd gen (Z52)",
    years: [2015, 2018],
    bodyStyle: "Midsize SUV",
    verdict: "Stylish and smooth with a strong V6, but it's still a Nissan CVT. Records matter.",
    issues: [{ id: "murano-cvt", years: [2015, 2018], ...nissanCvt2013 }],
    extraChecks: ["Test the panoramic roof and power liftgate."],
  },
  {
    make: "Nissan",
    model: "Frontier",
    generation: "2nd gen (D40)",
    years: [2005, 2010],
    bodyStyle: "Midsize pickup",
    verdict:
      "Tough little trucks that hold value, but early automatics carry the radiator 'milkshake' risk. A manual or a truck with a replaced radiator is the safer buy.",
    issues: [
      { id: "frontier-milkshake", years: [2005, 2010], ...milkshake },
      { id: "frontier-chains", years: [2005, 2010], ...vq40Chains },
    ],
    extraChecks: [
      "Look under the bed and at the frame rails for rust.",
      "Check that 4WD engages in both 4-High and 4-Low.",
    ],
  },
  {
    make: "Nissan",
    model: "Xterra",
    generation: "2nd gen (N50)",
    years: [2005, 2010],
    bodyStyle: "Midsize SUV",
    verdict: "Same truck bones and same radiator risk as the Frontier. Clean ones are getting rare.",
    issues: [
      { id: "xterra-milkshake", years: [2005, 2010], ...milkshake },
      { id: "xterra-chains", years: [2005, 2010], ...vq40Chains },
    ],
    extraChecks: ["Check the roof rack and rear hatch for leaks, and the frame for rust."],
  },
  {
    make: "Nissan",
    model: "Titan",
    generation: "1st gen (A60)",
    years: [2004, 2015],
    bodyStyle: "Full-size pickup",
    verdict:
      "Strong V8 and cheap to buy, but rear axle seals and the radiator are the known weak spots.",
    issues: [
      {
        id: "titan-axle-seals",
        years: [2004, 2015],
        title: "Rear axle seals leak gear oil onto the brakes",
        severity: "amber",
        summary: "Rear axle seals are a known leak point, and small axle vents let pressure build up.",
        symptoms: "Wet, oily inner rear wheels, grabbing or weak rear brakes, gear oil smell.",
        howToCheck: "Look behind each rear wheel for oil streaks and wet brake parts.",
        cost: "About $300 to $800 per side, plus brake parts.",
        sources: [SRC.titanProblems],
      },
      {
        id: "titan-milkshake",
        years: [2004, 2015],
        ...milkshake,
        summary:
          "The same radiator transmission-cooler cross-contamination risk seen on the Frontier is reported on first-gen Titans.",
        sources: [SRC.titanProblems, SRC.milkshakeExplainer],
      },
    ],
    extraChecks: ["Check the exhaust manifolds for ticking (cracked manifolds are common)."],
  },
  {
    make: "Honda",
    model: "CR-V",
    generation: "5th gen",
    years: [2017, 2022],
    bodyStyle: "Compact SUV",
    verdict:
      "One of the best used compact SUVs, but early 1.5L turbo models can get fuel in the oil in cold climates. Look for the software update.",
    issues: [
      {
        id: "crv-oil-dilution",
        years: [2017, 2018],
        title: "Fuel mixing into the engine oil (oil dilution)",
        appliesTo: "1.5L turbo",
        severity: "amber",
        summary:
          "In cold weather and short trips, unburned fuel can collect in the oil, raising the oil level and thinning it. Honda extended the powertrain warranty and released a software fix.",
        symptoms: "Oil level above the full mark, gas smell on the dipstick or in the cabin, check-engine light.",
        howToCheck:
          "Pull the dipstick: overfull oil that smells like gasoline is the red flag. Ask the seller if the dealer software update was done.",
        cost: "Software update free at a Honda dealer. Engine damage if ignored.",
        coverage: "Honda extended engine warranty to 6 years in affected cold-weather states.",
        sources: [SRC.hondaOilDilution, SRC.hondaOilDilutionCars],
      },
    ],
    extraChecks: ["Test the AC; condenser leaks were also reported."],
  },
  {
    make: "Honda",
    model: "Civic",
    generation: "10th gen",
    years: [2016, 2021],
    bodyStyle: "Compact car",
    verdict:
      "Great all-rounder. The 1.5L turbo shares the CR-V's cold-weather oil dilution history on early years; the 2.0L non-turbo avoids it.",
    issues: [
      {
        id: "civic-oil-dilution",
        years: [2016, 2018],
        title: "Fuel mixing into the engine oil (oil dilution)",
        appliesTo: "1.5L turbo",
        severity: "amber",
        summary:
          "Some 1.5L turbo Civics in cold climates collected fuel in the oil. Honda extended the warranty in affected states and issued software updates.",
        symptoms: "Overfull oil that smells like gas, check-engine light.",
        howToCheck: "Check the dipstick level and smell. Ask about the dealer update.",
        cost: "Update free at a Honda dealer.",
        sources: [SRC.hondaOilDilution, SRC.hondaOilDilutionCars],
      },
    ],
    extraChecks: ["Check the AC condenser and the infotainment screen for lag or freezing."],
  },
  {
    make: "Ford",
    model: "Focus",
    generation: "3rd gen",
    years: [2012, 2018],
    bodyStyle: "Compact car",
    verdict:
      "Avoid the automatic unless you have proof the clutch packs were replaced. The manual is the one to buy.",
    issues: [
      {
        id: "focus-dps6",
        years: [2012, 2016],
        title: "PowerShift automatic shudder and failure",
        appliesTo: "6-speed PowerShift dual-clutch automatic (DPS6)",
        severity: "red",
        summary:
          "The dual-clutch automatic is known for shudder, hesitation and failed clutches and seals. Ford settled a class action and extended clutch coverage on many cars.",
        symptoms: "Shudder from a stop, hesitation, grinding, rough or delayed shifts, loss of drive.",
        howToCheck:
          "Drive in stop-and-go traffic. Any shudder pulling away from a stop is a red flag. Ask for clutch replacement records.",
        cost: "Clutch replacement about $1,200 to $2,000; repeat repairs are common.",
        coverage: "Ford extended clutch coverage to 7 years/100,000 miles on many cars.",
        sources: [SRC.fordDps6Settlement, SRC.fordDps6Extension],
      },
    ],
    extraChecks: ["Check the AC and the door latches."],
  },
  {
    make: "Ford",
    model: "Fiesta",
    generation: "6th gen",
    years: [2011, 2019],
    bodyStyle: "Subcompact car",
    verdict: "Fun to drive with a manual. The automatic has the same PowerShift problems as the Focus.",
    issues: [
      {
        id: "fiesta-dps6",
        years: [2011, 2016],
        title: "PowerShift automatic shudder and failure",
        appliesTo: "6-speed PowerShift dual-clutch automatic (DPS6)",
        severity: "red",
        summary:
          "Same dual-clutch automatic as the Focus, with the same shudder and clutch failures.",
        symptoms: "Shudder from a stop, hesitation, delayed shifts.",
        howToCheck: "Stop-and-go test drive; ask for clutch service records.",
        cost: "Clutch replacement about $1,200 to $2,000.",
        sources: [SRC.fordDps6Settlement, SRC.fordDps6Extension],
      },
    ],
    extraChecks: ["Check for water leaks at the windshield and doors."],
  },
  {
    make: "Hyundai",
    model: "Sonata",
    generation: "6th and 7th gen",
    years: [2011, 2019],
    bodyStyle: "Midsize sedan",
    verdict:
      "Lots of car for the money, but the Theta II engine is a known failure point. Hyundai offers a lifetime engine warranty on many affected cars, so confirm it with the VIN.",
    issues: [
      {
        id: "sonata-theta",
        years: [2011, 2019],
        title: "Theta II engine bearing failure",
        appliesTo: "2.0L turbo and 2.4L GDI (Theta II)",
        severity: "red",
        summary:
          "Machining debris can damage connecting rod bearings, leading to knocking, oil loss and sudden engine failure, sometimes fire. A 2019 settlement added a lifetime warranty for covered engines.",
        symptoms: "Engine knock that rises with speed, stalling, oil burning, oil pressure light.",
        howToCheck:
          "Listen for knock on a cold start and under load. Run the VIN for the recall and ask a Hyundai dealer whether the knock sensor software and lifetime warranty apply.",
        cost: "Engine replacement $4,000 to $7,000 if not covered.",
        coverage: "Lifetime engine warranty for covered owners under the 2019 settlement.",
        sources: [SRC.thetaSettlement, SRC.thetaHowToTell],
      },
    ],
    extraChecks: ["Check oil level: low oil between changes is an early warning sign."],
  },
  {
    make: "Kia",
    model: "Optima",
    generation: "3rd and 4th gen",
    years: [2011, 2019],
    bodyStyle: "Midsize sedan",
    verdict:
      "Same Theta II engine story as the Sonata. A great buy only with proof the engine is covered or already replaced.",
    issues: [
      {
        id: "optima-theta",
        years: [2011, 2019],
        title: "Theta II engine bearing failure",
        appliesTo: "2.0L turbo and 2.4L GDI (Theta II)",
        severity: "red",
        summary:
          "Rod bearing damage can lead to knocking and engine failure. Kia and Hyundai settled in 2019 with a lifetime warranty for covered engines.",
        symptoms: "Knocking, stalling, oil burning.",
        howToCheck: "Cold-start listen, VIN recall check, and ask a Kia dealer about lifetime coverage.",
        cost: "Engine replacement $4,000 to $7,000 if not covered.",
        coverage: "Lifetime engine warranty for covered owners under the 2019 settlement.",
        sources: [SRC.thetaSettlement, SRC.thetaHowToTell],
      },
    ],
    extraChecks: ["Check the steering coupler for clunks on low-speed turns."],
  },
  {
    make: "Chevrolet",
    model: "Equinox",
    generation: "2nd gen",
    years: [2010, 2017],
    bodyStyle: "Compact SUV",
    verdict:
      "The V6 is the safer pick. The 2.4L four-cylinder is known for burning oil from worn piston rings.",
    issues: [
      {
        id: "equinox-oil",
        years: [2010, 2017],
        title: "Excessive oil burning",
        appliesTo: "2.4L four-cylinder (Ecotec LEA)",
        severity: "red",
        summary:
          "Piston rings can stick and let the engine burn oil fast. Run low on oil long enough and the timing chain and engine fail. GM issued special coverage on some years and faced a class action.",
        symptoms: "Low oil between changes, blue smoke, fouled plugs, timing chain rattle.",
        howToCheck:
          "Check the oil level right away. Ask how often they add oil. Listen for chain rattle at cold start.",
        cost: "Piston and ring repair $2,000 to $3,500; engine replacement more.",
        sources: [SRC.gm24OilLawsuit],
      },
    ],
    extraChecks: ["The GMC Terrain of the same years shares this engine."],
  },
  {
    make: "Toyota",
    model: "Camry",
    generation: "6th gen (XV40)",
    years: [2007, 2011],
    bodyStyle: "Midsize sedan",
    verdict:
      "Still one of the safest used buys, but some 2.4L engines burn oil. Toyota's old warranty enhancement has expired, so check oil level carefully.",
    issues: [
      {
        id: "camry-2az",
        years: [2007, 2009],
        title: "Oil burning on the 2.4L engine",
        appliesTo: "2.4L four-cylinder (2AZ-FE)",
        severity: "amber",
        summary:
          "Some 2AZ-FE engines burn oil due to piston ring design. Toyota ran a warranty enhancement (ZE7) to replace pistons and rings.",
        symptoms: "Low oil between changes, oil-light flicker, blue smoke.",
        howToCheck: "Check the oil level and ask how often they top it up.",
        cost: "Pistons and rings about $2,500 to $3,500.",
        coverage: "Toyota warranty enhancement ZE7. Expired.",
        sources: [SRC.toyotaZe7],
      },
    ],
    extraChecks: ["Check the dashboard for melting or a sticky shine (a known Toyota issue of this era)."],
  },
  {
    make: "Toyota",
    model: "RAV4",
    generation: "3rd gen (XA30)",
    years: [2006, 2012],
    bodyStyle: "Compact SUV",
    verdict: "Reliable overall. The V6 is a gem; the 2.4L four-cylinder can burn oil on early years.",
    issues: [
      {
        id: "rav4-2az",
        years: [2006, 2008],
        title: "Oil burning on the 2.4L engine",
        appliesTo: "2.4L four-cylinder (2AZ-FE)",
        severity: "amber",
        summary: "Same 2AZ-FE oil consumption issue as the Camry, covered for a time by Toyota's ZE7 program.",
        symptoms: "Low oil between changes, blue smoke.",
        howToCheck: "Check the oil level and ask about top-ups.",
        cost: "Pistons and rings about $2,500 to $3,500.",
        coverage: "Toyota warranty enhancement ZE7. Expired.",
        sources: [SRC.toyotaZe7],
      },
    ],
    extraChecks: ["Check the rear swing gate and the 4WD coupling for noise."],
  },
];
