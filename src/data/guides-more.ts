import { SRC } from "./sources";
import type { Guide, Issue } from "./types";

/*
 * Round 3 guides: the most-searched used trucks, SUVs and family cars.
 * Same rules as guides.ts: every issue needs a public source, costs are
 * rough independent-shop ranges, and nothing from any dealership's systems.
 */

const gmLifters = (id: string, years: [number, number]): Issue => ({
  id,
  years,
  title: "Collapsed or sticking valve lifters (AFM/DFM V8)",
  appliesTo: "5.3L and 6.2L V8 with cylinder deactivation",
  severity: "red",
  summary:
    "GM's V8s that shut off cylinders to save fuel use special lifters that can stick or collapse. Owners report ticking, misfires and, in bad cases, a ruined camshaft. A class action says GM should have recalled them.",
  symptoms: "Ticking or tapping from the engine, misfire codes (P0300 range), rough idle, check-engine light.",
  howToCheck:
    "Listen at a cold start and at idle with the hood open. Scan for stored misfire codes. Ask whether lifters or the cam were ever replaced and get the receipt.",
  cost: "Lifters and related parts about $2,500 to $4,500; with a camshaft $4,000 to $6,500.",
  sources: [SRC.gmLifterSuit, SRC.gmLifterAuthority],
});

const gm8Speed = (id: string, years: [number, number]): Issue => ({
  id,
  years,
  title: "8-speed automatic shudder or harsh shifts",
  appliesTo: "8-speed automatic (8L90 / 8L45), where fitted",
  severity: "amber",
  summary:
    "Many trucks and SUVs with GM's 8-speed automatic shudder like driving over rumble strips, or clunk between gears. A class action was certified in 2023. A fluid flush with GM's updated fluid fixes many of them.",
  symptoms: "Shudder at 25 to 80 mph under light throttle, hard downshifts when slowing, clunks.",
  howToCheck:
    "Drive at steady 40 to 50 mph with light throttle and feel for vibration. Ask for proof of the transmission fluid exchange.",
  cost: "Fluid exchange about $250 to $400; torque converter $1,500 to $2,500; transmission $4,000+.",
  sources: [SRC.gm8SpeedClass, SRC.gm8SpeedCc],
});

export const MORE_GUIDES: Guide[] = [
  {
    make: "Ford",
    model: "F-150",
    generation: "13th gen (P552)",
    years: [2015, 2020],
    bodyStyle: "Full-size pickup",
    verdict:
      "America's best seller and easy to find, with lots of engine choices. Watch the 10-speed automatic and the 3.5 EcoBoost's cold-start rattle, and get the truck checked for hard work it may have done.",
    issues: [
      {
        id: "f150-10r80",
        years: [2017, 2020],
        title: "Harsh, clunky or erratic 10-speed shifts",
        appliesTo: "10-speed automatic (10R80)",
        severity: "amber",
        summary:
          "Owners and a class action say the 10-speed can slam into gear, hesitate or shift unpredictably. Ford released software updates and some valve body fixes.",
        symptoms: "Hard 1-2 or 2-3 shifts, clunks when slowing to a stop, sudden lurches, hunting between gears.",
        howToCheck:
          "Drive in stop-and-go traffic and coast down to a stop. Ask for transmission software update records.",
        cost: "Software update often free at a Ford dealer; valve body about $1,000 to $2,000; rebuild $4,000+.",
        sources: [SRC.f150TenSpeedSuit, SRC.f150TenSpeedCc],
      },
      {
        id: "f150-cam-phaser",
        years: [2017, 2020],
        title: "Rattle at cold start (cam phasers)",
        appliesTo: "3.5L EcoBoost V6",
        severity: "amber",
        summary:
          "The 3.5 EcoBoost can rattle for a few seconds on a cold start. Ford issued bulletins to replace the cam phasers and timing parts. Left alone it can lead to timing problems.",
        symptoms: "A loud 1 to 3 second rattle when started cold, check-engine light for cam timing.",
        howToCheck:
          "Ask the seller not to start the truck before you arrive, then start it cold yourself and listen. Ask for cam phaser repair records.",
        cost: "Cam phasers and timing chain about $2,000 to $3,500.",
        sources: [SRC.f150CamPhaserTsb, SRC.f150CamPhaserCc],
      },
    ],
    extraChecks: [
      "Look under the truck for hitch wear, bent tow hooks and heavy rust on the frame.",
      "Check the aluminum body for corrosion around rivets and the tailgate.",
      "Check that 4WD engages in both 4H and 4L.",
    ],
  },
  {
    make: "Chevrolet",
    model: "Silverado 1500",
    generation: "3rd gen (K2XX)",
    years: [2014, 2018],
    bodyStyle: "Full-size pickup",
    verdict:
      "A solid, comfortable truck, but the V8s with cylinder deactivation have a lifter problem and some 8-speed trucks shudder. Listen carefully at a cold start.",
    issues: [gmLifters("silverado-k2-lifters", [2014, 2018]), gm8Speed("silverado-k2-8spd", [2015, 2018])],
    extraChecks: [
      "Check for A/C condenser leaks and a weak A/C, common on these trucks.",
      "Look under the truck for hitch wear and frame rust.",
    ],
  },
  {
    make: "GMC",
    model: "Sierra 1500",
    generation: "3rd gen (K2XX)",
    years: [2014, 2018],
    bodyStyle: "Full-size pickup",
    verdict:
      "Mechanically the twin of the Silverado, with the same V8 lifter and 8-speed concerns. Fancier trims hold value well, so make sure you're paying for a healthy one.",
    issues: [gmLifters("sierra-k2-lifters", [2014, 2018]), gm8Speed("sierra-k2-8spd", [2015, 2018])],
    extraChecks: ["Look under the truck for hitch wear and frame rust.", "Test the A/C on max."],
  },
  {
    make: "Chevrolet",
    model: "Tahoe",
    generation: "4th gen (K2XX)",
    years: [2015, 2020],
    bodyStyle: "Full-size SUV",
    verdict:
      "Roomy and tough, but it shares the Silverado's V8 lifter risk and some 8-speed shudder. A cold-start listen is the most important test.",
    issues: [gmLifters("tahoe-k2-lifters", [2015, 2020]), gm8Speed("tahoe-k2-8spd", [2017, 2020])],
    extraChecks: ["Check the third-row seats and power liftgate work.", "Look for frame rust and towing wear."],
  },
  {
    make: "Ram",
    model: "1500",
    generation: "4th gen (DS)",
    years: [2013, 2018],
    bodyStyle: "Full-size pickup",
    verdict:
      "Great ride and interior for the money. The 5.7 Hemi can develop a lifter tick that eats the camshaft, so a cold-start listen and service records matter.",
    issues: [
      {
        id: "ram-ds-hemi-tick",
        years: [2013, 2018],
        title: "Hemi tick: failed lifters and worn camshaft",
        appliesTo: "5.7L Hemi V8 with MDS",
        severity: "red",
        summary:
          "Lifter rollers on the 5.7 Hemi can seize and grind down the cam lobes. It starts as a tick and ends with misfires and a big repair bill.",
        symptoms: "Ticking from the engine, especially at cold start, misfire codes, rough running.",
        howToCheck:
          "Start it cold and listen near the valve covers. Scan for misfire codes. Ask about oil change history and any lifter or cam repair.",
        cost: "Lifters and camshaft about $3,000 to $5,000.",
        sources: [SRC.hemiTickRepairPal, SRC.hemiTickCc],
      },
    ],
    extraChecks: [
      "Air suspension trucks: check the ride height changes and no warning lights.",
      "Look for rust on the rear wheel arches and cab corners.",
    ],
  },
  {
    make: "Jeep",
    model: "Wrangler",
    generation: "JK",
    years: [2007, 2017],
    bodyStyle: "Compact SUV",
    verdict:
      "Holds value like nothing else and is fun off-road. Expect a noisy, bumpy ride and check hard for the 'death wobble' and for lifts done badly.",
    issues: [
      {
        id: "wrangler-jk-wobble",
        years: [2007, 2017],
        title: "'Death wobble': violent front-end shake",
        appliesTo: "Solid front axle",
        severity: "red",
        summary:
          "After hitting a bump at highway speed, the front end can shake violently until you slow way down. Worn track bars, ball joints, tie rods and poorly installed lifts are common causes. Federal regulators have looked into it and owners have sued.",
        symptoms: "Sudden hard shaking of the steering wheel after a bump, usually above 45 mph.",
        howToCheck:
          "Drive over expansion joints at highway speed. Have someone turn the wheel left and right while you watch the track bar and tie rod ends for play. Ask about lift kits and who installed them.",
        cost: "Track bar, steering damper and tie rods about $500 to $1,500; front end rebuild $2,000+.",
        sources: [SRC.wranglerWobbleCbs, SRC.wranglerWobbleSuit],
      },
    ],
    extraChecks: [
      "Check the soft top or hard top for leaks.",
      "Look under for off-road damage: dented skid plates, bent control arms, frame rust.",
    ],
  },
  {
    make: "Jeep",
    model: "Wrangler",
    generation: "JL",
    years: [2018, 2023],
    bodyStyle: "Compact SUV",
    verdict:
      "Better on the road than the JK, but early JLs also had steering shake reports. Check recalls and test drive at highway speed.",
    issues: [
      {
        id: "wrangler-jl-wobble",
        years: [2018, 2020],
        title: "Front-end shake and steering wobble",
        appliesTo: "Solid front axle",
        severity: "amber",
        summary:
          "Owners of early JLs reported a wobble similar to the JK's. Jeep changed the steering damper and NHTSA tracked the complaints.",
        symptoms: "Shaking steering wheel after bumps at speed.",
        howToCheck:
          "Drive over rough pavement at highway speed. Check for an updated steering damper in the service records.",
        cost: "Steering damper about $200 to $400; front end parts $500 to $1,500.",
        sources: [SRC.wranglerJlWobble],
      },
    ],
    extraChecks: ["Run the VIN for open recalls.", "Check the top and doors for leaks."],
  },
  {
    make: "Chevrolet",
    model: "Traverse",
    generation: "1st gen",
    years: [2009, 2017],
    bodyStyle: "3-row SUV",
    verdict:
      "A big, roomy family hauler that's cheap used. The 3.6 V6 timing chains stretch, especially with skipped oil changes, so records matter a lot.",
    issues: [
      {
        id: "traverse-chain",
        years: [2009, 2017],
        title: "Stretched timing chains",
        appliesTo: "3.6L V6",
        severity: "red",
        summary:
          "Timing chains on GM's 3.6 V6 can stretch early, throwing cam timing codes and, if ignored, damaging the engine. GM put out service bulletins on it.",
        symptoms: "Check-engine light with codes P0008, P0016, P0017; rough running; rattle at start.",
        howToCheck:
          "Scan for stored codes, even if the light is off. Ask for oil change records and any timing chain repair.",
        cost: "Timing chain job about $2,000 to $3,500.",
        sources: [SRC.traverseChainTsb, SRC.traverseKnown],
      },
    ],
    extraChecks: ["Check the A/C blows cold in the third row.", "Test the power liftgate."],
  },
  {
    make: "Chevrolet",
    model: "Cruze",
    generation: "1st gen (J300)",
    years: [2011, 2015],
    bodyStyle: "Compact car",
    verdict:
      "Cheap and comfortable, but the 1.4 turbo is known for coolant and oil leaks and PCV problems. Budget for small repairs.",
    issues: [
      {
        id: "cruze-leaks",
        years: [2011, 2015],
        title: "Coolant and oil leaks, PCV/valve cover problems",
        appliesTo: "1.4L turbo",
        severity: "amber",
        summary:
          "The 1.4 turbo commonly leaks coolant from the water pump and outlet, and the valve cover's built-in PCV valve fails, causing oil leaks, whistling and rough idle.",
        symptoms: "Sweet coolant smell, low coolant warning, oil seeping at the valve cover, whistle at idle, rough idle.",
        howToCheck:
          "Check the coolant level and look for crusty residue around the water pump. Listen for a whistle at idle. Look for oil around the valve cover.",
        cost: "Valve cover with PCV about $300 to $600; water pump $500 to $900.",
        sources: [SRC.cruzeSamarins, SRC.cruzeValveCover],
      },
    ],
    extraChecks: ["Run the VIN for open recalls.", "Check the A/C works on max."],
  },
  {
    make: "Ford",
    model: "Escape",
    generation: "3rd gen",
    years: [2013, 2019],
    bodyStyle: "Compact SUV",
    verdict:
      "Drives well and is cheap used, but the small EcoBoost engines have had overheating and coolant problems. Make sure every recall is done.",
    issues: [
      {
        id: "escape-16-fire",
        years: [2013, 2014],
        title: "1.6L EcoBoost overheating and fire risk",
        appliesTo: "1.6L EcoBoost",
        severity: "red",
        summary:
          "Ford recalled 1.6L Escapes because the cylinder head could overheat and crack, leaking oil that could catch fire.",
        symptoms: "Overheating warnings, coolant loss, burning smell.",
        howToCheck: "Run the VIN for open recalls and ask for proof the recall was done. Check the coolant level.",
        cost: "Recall repair free; a new engine otherwise $5,000+.",
        sources: [SRC.escapeFireRecall, SRC.escapeFireRecallDoc],
      },
      {
        id: "escape-coolant",
        years: [2013, 2019],
        title: "Coolant leaking into the cylinders",
        appliesTo: "1.5L and 1.6L EcoBoost",
        severity: "amber",
        summary:
          "Federal regulators investigated coolant getting into cylinders on these engines. It can cause misfires and, in time, engine damage.",
        symptoms: "Coolant level dropping with no visible leak, white exhaust smoke, misfire codes.",
        howToCheck:
          "Check the coolant level when cold and ask if it needs topping up. Look for white smoke at start-up and scan for misfire codes.",
        cost: "Engine replacement $4,000 to $7,000.",
        sources: [SRC.escapeCoolantProbe],
      },
    ],
    extraChecks: ["Test the power liftgate.", "Check for transmission shudder at low speed."],
  },
  {
    make: "Honda",
    model: "Pilot",
    generation: "3rd gen",
    years: [2016, 2022],
    bodyStyle: "3-row SUV",
    verdict:
      "A dependable 3-row family SUV overall. The early 9-speed automatics were rough, so make sure the software updates are done.",
    issues: [
      {
        id: "pilot-9spd",
        years: [2016, 2018],
        title: "Rough or hesitant 9-speed automatic",
        appliesTo: "9-speed automatic (Touring and Elite)",
        severity: "amber",
        summary:
          "Higher trims got a 9-speed automatic that owners say hesitates and shifts roughly. Honda put out software updates.",
        symptoms: "Jerky low-speed shifts, hesitation from a stop, rough downshifts.",
        howToCheck: "Drive in stop-and-go traffic. Ask for transmission software update records.",
        cost: "Software update often free at a Honda dealer; transmission $4,000+.",
        sources: [SRC.pilot9SpdTsb, SRC.pilot9SpdCc],
      },
    ],
    extraChecks: ["Check the infotainment screen doesn't freeze or reboot.", "Test the power liftgate."],
  },
  {
    make: "Hyundai",
    model: "Elantra",
    generation: "5th gen (MD)",
    years: [2011, 2016],
    bodyStyle: "Compact car",
    verdict:
      "Cheap to buy and run, but some engines suffered piston damage. A class-action settlement extended coverage, so check if the car qualifies.",
    issues: [
      {
        id: "elantra-md-piston",
        years: [2011, 2016],
        title: "Piston damage and engine knock",
        appliesTo: "1.8L and 2.0L Nu engine",
        severity: "red",
        summary:
          "A class-action settlement covered engine damage from piston problems on these Elantras. It extended warranties and added software that warns of trouble.",
        symptoms: "Knocking from the engine, oil consumption, check-engine light.",
        howToCheck:
          "Listen at idle and under load. Ask whether the knock-sensor software update was done and check settlement coverage with a Hyundai dealer.",
        cost: "May be covered by the settlement; otherwise engine replacement $4,000 to $6,000.",
        coverage: "Settlement coverage may apply. Check with Hyundai using the VIN.",
        sources: [SRC.elantraSettlement, SRC.elantraSettlementCc],
      },
    ],
    extraChecks: ["Run the VIN for open recalls.", "Check the steering for clicking (steering coupler)."],
  },
  {
    make: "Dodge",
    model: "Grand Caravan",
    generation: "5th gen (RT)",
    years: [2011, 2020],
    bodyStyle: "Minivan",
    verdict:
      "The cheapest way into a big minivan, and parts are everywhere. The 3.6 V6 can develop a tick, and the power module causes no-starts on earlier years.",
    issues: [
      {
        id: "caravan-rocker",
        years: [2011, 2020],
        title: "Ticking from worn rocker arms",
        appliesTo: "3.6L Pentastar V6",
        severity: "amber",
        summary:
          "Rocker arms in the 3.6 Pentastar can wear and tick, sometimes with a misfire. Left too long, it can wear the camshaft too.",
        symptoms: "Ticking from the top of the engine, misfire on one cylinder.",
        howToCheck: "Listen with the hood open at idle. Scan for misfire codes.",
        cost: "Rocker arms about $800 to $1,500; with camshafts $2,000+.",
        sources: [SRC.pentastarRocker, SRC.caravanSamarins],
      },
      {
        id: "caravan-tipm",
        years: [2011, 2013],
        title: "Power module (TIPM) fuel pump relay: no-start or stalling",
        severity: "amber",
        summary:
          "A relay inside the Totally Integrated Power Module can fail, so the van won't start or stalls. Federal regulators looked into it and recalls followed.",
        symptoms: "Cranks but won't start, stalls while driving, random electrical problems.",
        howToCheck: "Run the VIN for open recalls. Start the van several times and ask about no-start history.",
        cost: "Free if the recall is open; TIPM replacement $1,000 to $1,500 otherwise.",
        sources: [SRC.tipmInvestigation],
      },
    ],
    extraChecks: ["Test both power sliding doors many times.", "Check the Stow 'n Go seats fold and lock."],
  },
  {
    make: "Toyota",
    model: "Highlander",
    generation: "2nd gen (XU40)",
    years: [2008, 2013],
    bodyStyle: "3-row SUV",
    verdict:
      "One of the safest used 3-row bets around. Problems are mostly small: oil cooler hose leaks on the V6, ignition coils, water pumps and a clunking steering shaft.",
    issues: [
      {
        id: "highlander-xu40-oil-hose",
        years: [2008, 2013],
        title: "Oil cooler hose leak",
        appliesTo: "3.5L V6",
        severity: "amber",
        summary:
          "The rubber oil cooler hoses on the V6 can split and leak oil, sometimes quickly. An all-metal replacement line is the usual fix.",
        symptoms: "Oil spots under the front of the engine, burning oil smell, low oil level.",
        howToCheck: "Look under the front of the engine for wet oil. Ask whether the oil cooler line was replaced.",
        cost: "About $250 to $350.",
        sources: [SRC.highlanderSamarins],
      },
      {
        id: "highlander-xu40-steering",
        years: [2008, 2013],
        title: "Clunking steering (intermediate shaft)",
        severity: "info",
        summary: "Worn U-joints in the steering shaft can cause popping or clunking when turning.",
        symptoms: "Pop or clunk from the steering when turning the wheel at low speed.",
        howToCheck: "Turn the wheel lock to lock while parked and in a slow parking lot drive. Listen for clunks.",
        cost: "About $380 to $640.",
        sources: [SRC.highlanderSamarins],
      },
    ],
    extraChecks: ["Check the water pump for coolant crust.", "Test the power liftgate and the third row."],
  },
  {
    make: "Toyota",
    model: "Corolla",
    generation: "10th gen (E140)",
    years: [2009, 2013],
    bodyStyle: "Compact car",
    verdict:
      "As dependable as they come, with one known weak spot: some 2009 to 2011 engines burn oil. Check the oil level and the service history.",
    issues: [
      {
        id: "corolla-e140-oil",
        years: [2009, 2011],
        title: "Excessive oil consumption",
        severity: "amber",
        summary:
          "Toyota issued a bulletin to replace pistons and rings on some 2009 to 2011 Corollas that burn too much oil.",
        symptoms: "Oil level drops between changes, blue smoke, low-oil light.",
        howToCheck: "Check the dipstick. Ask how often it needs topping up and whether the piston repair was done.",
        cost: "Piston and ring job about $2,500 to $3,500 if not done under warranty.",
        sources: [SRC.toyotaOilCars, SRC.corollaOilCc],
      },
    ],
    extraChecks: ["Run the VIN for open recalls.", "Check the A/C and the water pump for leaks."],
  },
  {
    make: "Volkswagen",
    model: "Tiguan",
    generation: "1st gen",
    years: [2009, 2017],
    bodyStyle: "Compact SUV",
    verdict:
      "Fun to drive and well built inside, but early 2.0T engines can have timing chain tensioner failures that wreck the engine. Records are a must.",
    issues: [
      {
        id: "tiguan-chain",
        years: [2009, 2012],
        title: "Timing chain tensioner failure",
        appliesTo: "2.0L TSI (EA888)",
        severity: "red",
        summary:
          "A class action said the timing chain tensioner on these 2.0 turbo engines can fail, letting the chain jump and destroying the engine. The case was settled.",
        symptoms: "Rattle on cold start, check-engine light for cam timing, sudden engine failure in the worst case.",
        howToCheck:
          "Start it cold and listen for rattle. Ask whether the tensioner was updated and get the receipt.",
        cost: "Updated tensioner and chain about $1,500 to $2,500; engine replacement $6,000+.",
        sources: [SRC.vwChainSuit, SRC.vwChainSettled],
      },
    ],
    extraChecks: ["Check for oil leaks around the turbo and valve cover.", "Make sure it was serviced with the right oil."],
  },
  {
    make: "Volkswagen",
    model: "Jetta",
    generation: "5th gen (Mk5)",
    years: [2008, 2010],
    bodyStyle: "Compact car",
    verdict:
      "Solid and comfortable, but the 2.0 turbo has the same tensioner risk as other VWs of this era. The 2.5 five-cylinder avoids it.",
    issues: [
      {
        id: "jetta-mk5-chain",
        years: [2008, 2010],
        title: "Timing chain tensioner failure",
        appliesTo: "2.0L TSI (EA888)",
        severity: "red",
        summary:
          "The timing chain tensioner can fail on the 2.0 turbo, letting the chain skip and damaging the engine. It was the subject of a settled class action.",
        symptoms: "Cold-start rattle, cam timing codes, engine failure in the worst case.",
        howToCheck: "Listen at a cold start. Ask for proof the tensioner was updated.",
        cost: "Tensioner and chain about $1,500 to $2,500; engine $5,000+.",
        sources: [SRC.vwChainSuit, SRC.vwChainSettled],
      },
    ],
    extraChecks: ["Check all windows go up and down (regulators).", "Look for oil leaks."],
  },
  {
    make: "Mazda",
    model: "CX-5",
    generation: "1st gen (KE)",
    years: [2013, 2016],
    bodyStyle: "Compact SUV",
    verdict:
      "A reliable, fun compact SUV with no major engine or transmission pattern problems. Watch for wheel bearings, rusty rear brakes in snow states, and the 2016 headlight recall.",
    issues: [
      {
        id: "cx5-ke-drl",
        years: [2016, 2016],
        title: "LED daytime running lights fail",
        severity: "amber",
        summary:
          "One LED running light can flicker or fail. Mazda recalled 2016 models for it. Out of warranty, the fix is a whole headlight.",
        symptoms: "One headlight's LED strip flickers or goes dark.",
        howToCheck: "Turn on the lights and look at both LED strips. Run the VIN for the recall.",
        cost: "Free under the recall; a headlight unit otherwise costs $800+.",
        sources: [SRC.cx5Samarins],
      },
      {
        id: "cx5-ke-brakes",
        years: [2013, 2016],
        title: "Sticking rear brake calipers (salt states)",
        severity: "info",
        summary: "Rear calipers can corrode and stick, wearing pads early. The electronic parking brake can also be affected.",
        symptoms: "Burning smell, a rear wheel hotter than the others, pulling, parking brake warning.",
        howToCheck: "After the drive, carefully feel near each wheel for one much hotter than the rest. Check rear pad wear.",
        cost: "About $250 to $450 per caliper.",
        sources: [SRC.cx5Samarins],
      },
    ],
    extraChecks: ["Listen for humming wheel bearings at highway speed.", "Check the A/C blows cold."],
  },
  {
    make: "Chevrolet",
    model: "Malibu",
    generation: "8th gen",
    years: [2013, 2015],
    bodyStyle: "Midsize sedan",
    verdict:
      "Comfortable and cheap used. Check the 2.0 turbo for oil use, listen for wheel bearings and expect to replace tires and brakes.",
    issues: [
      {
        id: "malibu-8-oil",
        years: [2013, 2015],
        title: "Oil consumption",
        appliesTo: "2.0L turbo",
        severity: "amber",
        summary: "Some turbo Malibus use a lot of oil. Oil pooling in the turbo pipes is a warning sign.",
        symptoms: "Oil level dropping between changes, low-oil warning, oil in the intake pipes.",
        howToCheck: "Check the dipstick and ask a mechanic to look for oil in the turbo charge pipes.",
        cost: "Varies; turbo replacement about $1,500 to $2,500.",
        sources: [SRC.malibuAutotrader],
      },
      {
        id: "malibu-8-bearings",
        years: [2013, 2015],
        title: "Early wheel bearing failure",
        severity: "info",
        summary: "Owners report wheel bearings failing at low mileage.",
        symptoms: "A drone or roar that rises with speed.",
        howToCheck: "Listen at highway speed and while gently swerving.",
        cost: "About $300 to $500 per wheel.",
        sources: [SRC.malibuAutotrader],
      },
    ],
    extraChecks: ["Test the MyLink screen and Bluetooth.", "Sniff for a sweet coolant smell inside (heater core)."],
  },
  {
    make: "Ford",
    model: "Fusion",
    generation: "2nd gen",
    years: [2013, 2016],
    bodyStyle: "Midsize sedan",
    verdict:
      "Handsome and good to drive, but early 1.6 EcoBoost cars were recalled for an engine fire risk. The 2.5 base engine is the simplest choice.",
    issues: [
      {
        id: "fusion-16-fire",
        years: [2013, 2015],
        title: "1.6L EcoBoost overheating and fire risk",
        appliesTo: "1.6L EcoBoost",
        severity: "red",
        summary:
          "Ford recalled 1.6L Fusions because the engine could overheat and leak oil onto hot parts, which could start a fire.",
        symptoms: "Overheating warning, coolant loss, burning smell.",
        howToCheck: "Run the VIN for open recalls and ask for proof they were done. Check the coolant level.",
        cost: "Recall repairs free; engine replacement otherwise $5,000+.",
        sources: [SRC.fusionFireRecall, SRC.fusionFireCc],
      },
    ],
    extraChecks: ["Test the SYNC screen and backup camera.", "Feel for transmission shudder from a stop."],
  },
];

