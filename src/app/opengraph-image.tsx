import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "RedFlag Cars: spot the red flags before you buy a used car";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard(
    "Spot the red flags before you buy a used car",
    "Known problems by year, make and model · Free VIN recall check",
  );
}
