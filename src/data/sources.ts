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
  nhtsaRecalls: {
    title: "NHTSA: check any VIN for open recalls",
    url: "https://www.nhtsa.gov/recalls",
  },
} satisfies Record<string, Source>;
