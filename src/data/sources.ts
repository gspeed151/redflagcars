import type { Source } from "./types";

/** Every outside source we cite, in one place so links are easy to audit. */
export const SRC = {
  nissanCvtOverview: {
    title: "CarWhere: Nissan CVT reliability, settlements and warranty extensions",
    url: "https://www.carwhere.com/transmissions/nissan-cvt",
  },
  nissanRadiatorExtension: {
    title: "Star Tribune: Some Nissan warranties extended due to defect (2015)",
    url: "https://www.startribune.com/some-nissan-warranties-extended-due-to-defect/312889491",
  },
  milkshakeExplainer: {
    title: "The Autopian: the 'strawberry milkshake of death' explained",
    url: "https://www.theautopian.com/how-the-strawberry-milkshake-of-death-could-ruin-your-car-without-you-noticing/",
  },
  vq40ChainTsb: {
    title: "Vehicle Service Pros: 'Quieting a whiny Nissan' bulletin write-up (2011)",
    url: "https://www.vehicleservicepros.com/tsbs/article/53093033/quieting-a-whiny-nissan-2011-08-30",
  },
  vcTurboRecallNews: {
    title: "NBC News: Nissan recalls 480,000 vehicles over engine failure risk (2025)",
    url: "https://www.nbcnews.com/business/autos/nissan-recalls-480000-vehicles-us-canada-engine-failure-risk-rcna216896",
  },
  vcTurboRecallDoc: {
    title: "NHTSA recall report 25V437",
    url: "https://static.nhtsa.gov/odi/rcl/2025/RCLRPT-25V437-8519.pdf",
  },
  rogueAebProbe: {
    title: "NHTSA investigation PE19010: Rogue automatic emergency braking",
    url: "https://static.nhtsa.gov/odi/inv/2019/INOA-PE19010-2831.PDF",
  },
  altimaHoodLatch: {
    title: "Consumer Reports: Altima hood latch recall expanded",
    url: "https://www.consumerreports.org/car-recalls-defects/nissan-altima-recall-expanded-hoods-that-could-open-unexpectedly",
  },
  titanProblems: {
    title: "MotorBiscuit: 4 common first-gen Nissan Titan problems",
    url: "https://motorbiscuit.com/4-common-first-gen-nissan-titan-problems",
  },
  hondaOilDilution: {
    title: "Consumer Reports: Honda extends warranty on troubled turbo engines",
    url: "https://www.consumerreports.org/car-recalls-defects/honda-extends-warranty-on-troubled-turbo-engines",
  },
  hondaOilDilutionCars: {
    title: "Cars.com: Honda extends warranty on CR-V, Civic for 1.5-liter turbo oil issue",
    url: "https://cars.com/articles/honda-extends-warranty-on-cr-v-civic-for-1-5-liter-turbo-oil-issue-402938",
  },
  fordDps6Settlement: {
    title: "Cars.com: Ford Focus, Fiesta transmission settlement, what owners should know",
    url: "https://www.cars.com/articles/ford-focus-fiesta-transmission-settlement-what-owners-should-know-420135",
  },
  fordDps6Extension: {
    title: "Cars.com: Ford extends warranty on more Focus, Fiesta transmissions",
    url: "https://www.cars.com/articles/ford-extends-warranty-on-more-focus-fiesta-transmissions-407553",
  },
  thetaSettlement: {
    title: "Hyundai and Kia press release: Hyundai Motor America and Kia Motors America resolve engine litigation (Oct 2019)",
    url: "https://prnewswire.com/news-releases/hyundai-motor-america-and-kia-motors-america-resolve-engine-litigation-300937047.html",
  },
  thetaHowToTell: {
    title: "The Drive: How to tell if your 2011-2019 Hyundai or Kia engine might fail",
    url: "https://www.thedrive.com/guides-and-gear/how-to-tell-if-your-2011-2019-hyundai-or-kia-engine-might-fail",
  },
  gm24OilLawsuit: {
    title: "GM Authority: class action over 2.4L engine oil consumption (2021)",
    url: "https://gmauthority.com/blog/2021/06/general-motors-hit-with-class-action-lawsuit-over-2-4l-engine-oil-consumption/amp/",
  },
  toyotaZe7: {
    title: "CarComplaints: Toyota ZE7 warranty enhancement for 2AZ-FE oil consumption",
    url: "https://www.carcomplaints.com/Toyota/Camry/2007/tsbs/tsb-ze7-wep-dealer-l.shtml",
  },
  subaruOilSettlement: {
    title: "Jalopnik: Subaru owners win compensation and warranty boost for oil-burning cars (2016)",
    url: "https://jalopnik.com/subaru-settles-lawsuit-over-oil-burning-cars-1752805682",
  },
  toyotaFrameSettlement: {
    title: "Cars.com: Toyota settles pickup frame rust lawsuit for $3.4 billion",
    url: "https://www.cars.com/articles/toyota-settles-pickup-frame-rust-lawsuit-for-3-4-billion-453136",
  },
  explorerExhaustCr: {
    title: "Consumer Reports: NHTSA widens investigation into Ford Explorer exhaust leaks",
    url: "https://www.consumerreports.org/car-safety/nhtsa-widens-investigation-into-ford-explorer-exhaust-leaks",
  },
  explorerExhaustNhtsa: {
    title: "NHTSA engineering analysis EA17002: Ford Explorer exhaust odor in cabin",
    url: "https://static.nhtsa.gov/odi/inv/2017/INOA-EA17002-5925.PDF",
  },
  cherokee9spdReflash: {
    title: "Autoblog: Jeep Cherokee 9-speed automatic gets software reflash (2015)",
    url: "https://www.autoblog.com/2015/02/02/jeep-cherokee-9-speed-automatic-software-reflash/",
  },
  cherokee9spdRecall: {
    title: "KOMO News: Woes mount for 9-speed automatic, recall covers 82K Jeep Cherokees",
    url: "https://komonews.com/news/auto-matters/woes-mount-for-9-speed-automatic-transmission-latest-recall-covers-82k-jeep-cherokees",
  },
  tipmInvestigation: {
    title: "CarComplaints: NHTSA investigation DP14004, TIPM fuel pump relay failures",
    url: "https://www.carcomplaints.com/Dodge/Grand_Caravan/2008/investigations/totally-integrated-power-module-failure-dp14004.shtml",
  },
  odysseyTransRecall: {
    title: "NHTSA recall data: 2003 Honda Odyssey (includes transmission recall 04V176)",
    url: "https://api.nhtsa.gov/recalls/recallsByVehicle?make=honda&model=odyssey&modelYear=2003",
  },
  accordTransRecall: {
    title: "NHTSA recall data: 2003 Honda Accord (includes transmission recall 04V176)",
    url: "https://api.nhtsa.gov/recalls/recallsByVehicle?make=honda&model=accord&modelYear=2003",
  },
  f150TenSpeedSuit: {
    title: "ClassAction.org: suit alleges 2017-2019 F-150 10R80 shifts harshly and erratically",
    url: "https://www.classaction.org/news/class-action-suit-alleges-2017-2019-ford-f-150-10r80-transmission-prone-to-shifting-harshly-and-erratically",
  },
  f150TenSpeedCc: {
    title: "CarComplaints: Ford F-150 10-speed transmission problems lawsuit",
    url: "https://m.carcomplaints.com/news/2020/ford-f-150-10-speed-transmission-problems-lawsuit.shtml",
  },
  f150CamPhaserTsb: {
    title: "Vehicle Service Pros: cold soak causes Ford to rattle (cam phaser bulletin)",
    url: "https://www.vehicleservicepros.com/tsbs/article/53094708/cold-soak-causes-ford-to-rattle",
  },
  f150CamPhaserCc: {
    title: "CarComplaints: 2017 F-150 bulletin 21-2310 (engine rattle on cold start)",
    url: "https://m.carcomplaints.com/Ford/F-150/2017/tsbs/tsb-21n03.shtml",
  },
  gmLifterSuit: {
    title: "CarComplaints: GM lifter recall needed, says class action lawsuit",
    url: "https://m.carcomplaints.com/news/2021/gm-lifter-recall-class-action-lawsuit.shtml",
  },
  gmLifterAuthority: {
    title: "GM Authority: GM seeing more V8 valve lifter issues",
    url: "https://gmauthority.com/blog/2021/07/gm-experiencing-an-increasing-amount-of-v8-engine-valve-lifter-issues/amp/",
  },
  gm8SpeedClass: {
    title: "GM Authority: GM 8-speed automatic lawsuit granted class action status",
    url: "https://gmauthority.com/blog/2023/03/gm-8-speed-automatic-transmission-lawsuit-granted-class-action-status",
  },
  gm8SpeedCc: {
    title: "CarComplaints: GM 8-speed transmission lawsuit filed over shuddering",
    url: "https://m.carcomplaints.com/news/2022/gm-8-speed-transmission-lawsuit-shuddering.shtml",
  },
  hemiTickRepairPal: {
    title: "RepairPal: Ram 1500 engine ticking from damaged lifters (MDS Hemi)",
    url: "https://repairpal.com/problem/ram/1500/engine-ticking-from-damaged-lifters-773",
  },
  hemiTickCc: {
    title: "CarComplaints: 2013 Ram 1500 lifter and cam lobe failure reports",
    url: "https://m.carcomplaints.com/Ram/1500/2013/engine/lifter_and_cam_lobe_failure.shtml",
  },
  wranglerWobbleCbs: {
    title: "CBS Boston: 'Jeep wobble' has federal investigators looking at safety",
    url: "https://www.cbsnews.com/amp/boston/news/jeep-wobble-federal-investigators-safety-wbz-iteam",
  },
  wranglerWobbleSuit: {
    title: "Mopar Insiders: class action lawsuit filed over Wrangler death wobble",
    url: "https://moparinsiders.com/class-action-lawsuit-filed-against-wrangler-death-wobble/",
  },
  wranglerJlWobble: {
    title: "Autoblog: JL Wrangler death wobble, NHTSA checking into it",
    url: "https://www.autoblog.com/2018/11/19/jeep-wrangler-death-wobble-nhtsa/",
  },
  traverseChainTsb: {
    title: "GM bulletin on file with NHTSA: 3.6L timing chain codes (P0008/P0017)",
    url: "https://static.nhtsa.gov/odi/tsbs/2014/MC-10135196-9999.pdf",
  },
  traverseKnown: {
    title: "CarWhere: Chevrolet Traverse problems and known issues",
    url: "https://www.carwhere.com/chevrolet/known-issues/traverse",
  },
  cruzeSamarins: {
    title: "Samarins: Chevrolet Cruze 2011-2015 common problems",
    url: "https://www.samarins.com/reviews/cruze.html",
  },
  cruzeValveCover: {
    title: "CarComplaints: 2014 Cruze valve cover gasket leak reports",
    url: "https://www.carcomplaints.com/Chevrolet/Cruze/2014/engine/valve_cover_gasket_leak.shtml",
  },
  escapeFireRecall: {
    title: "Cars.com: recall alert, 2013 Ford Escape (1.6L engine fire risk)",
    url: "https://www.cars.com/articles/2013/11/recall-alert-2013-ford-escape",
  },
  escapeFireRecallDoc: {
    title: "NHTSA recall 13V583: 1.6L EcoBoost cylinder head overheating",
    url: "https://static.nhtsa.gov/odi/rcl/2013/RCONL-13V583-8142.pdf",
  },
  escapeCoolantProbe: {
    title: "NHTSA investigation PE18007 closing report (1.5L/1.6L coolant intrusion)",
    url: "https://static.nhtsa.gov/odi/inv/2018/INCLA-PE18007-10909.pdf",
  },
  pilot9SpdCc: {
    title: "CarComplaints: 2016 Honda Pilot transmission failure reports",
    url: "https://www.carcomplaints.com/Honda/Pilot/2016/transmission/transmission_failure.shtml",
  },
  pilot9SpdTsb: {
    title: "CarComplaints: Honda 9-speed transmission software bulletin for 2016 Pilot",
    url: "https://m.carcomplaints.com/Honda/Pilot/2016/tsbs/tsb-clkg4-11192018.shtml",
  },
  elantraSettlement: {
    title: "Top Class Actions: Hyundai piston engine settlement extends warranties",
    url: "https://topclassactions.com/lawsuit-settlements/closed-settlements/hyundai-piston-engine-settlement-provides-extended-warranties-reimbursement-for-consumers",
  },
  elantraSettlementCc: {
    title: "CarComplaints: Hyundai Elantra class action lawsuit settled",
    url: "https://carcomplaints.com/news/2021/hyundai-elantra-class-action-lawsuit-settled.shtml",
  },
  pentastarRocker: {
    title: "RepairPal: Dodge Grand Caravan engine ticking noise",
    url: "https://repairpal.com/dodge/grand-caravan/engine-ticking-noise",
  },
  caravanSamarins: {
    title: "Samarins: 2008-2020 Dodge Grand Caravan common problems",
    url: "https://www.samarins.com/reviews/caravan.html",
  },
  highlanderSamarins: {
    title: "Samarins: 2008-2013 Toyota Highlander common problems",
    url: "https://www.samarins.com/reviews/highlander_08.html",
  },
  toyotaOilCars: {
    title: "Cars.com: 2007-2013 Toyota oil consumption issue (TSB SB0030-15)",
    url: "https://www.cars.com/articles/2007-2013-toyota-oil-issue-1420690185925",
  },
  corollaOilCc: {
    title: "CarComplaints: 2009 Corolla excessive oil consumption reports",
    url: "https://m.carcomplaints.com/Toyota/Corolla/2009/engine/excessive_oil_consumption.shtml",
  },
  vwChainSuit: {
    title: "CarComplaints: Volkswagen timing chain tensioner lawsuit",
    url: "https://www.carcomplaints.com/news/2016/volkswagen-timing-chain-tensioner-lawsuit.shtml",
  },
  vwChainSettled: {
    title: "Kessler Topaz: Volkswagen timing chain case (settled)",
    url: "https://www.ktmc.com/settled-cases/volkswagen-timing-chain-i",
  },
  cx5Samarins: {
    title: "Samarins: Mazda CX-5 2013-2016 common problems",
    url: "https://www.samarins.com/reviews/mazda-cx5.html",
  },
  malibuAutotrader: {
    title: "AutoTrader.ca: used vehicle review, Chevrolet Malibu 2013-2015",
    url: "https://www.autotrader.ca/editorial/expert-reviews/chevrolet/malibu/used-vehicle-review-chevrolet-malibu-2013-2015/",
  },
  fusionFireRecall: {
    title: "Cars.com: 2013-2016 Focus and 2013-2015 Fusion recall alert",
    url: "https://www.cars.com/articles/2013-2016-ford-focus-2013-2015-fusion-recall-alert-1420699397774",
  },
  fusionFireCc: {
    title: "CarComplaints: 2013 Ford Fusion engine fire reports",
    url: "https://carcomplaints.com/Ford/Fusion/2013/engine/engine_fire.shtml",
  },
  nhtsaRecalls: {
    title: "NHTSA: check any VIN for open recalls",
    url: "https://www.nhtsa.gov/recalls",
  },
} satisfies Record<string, Source>;
