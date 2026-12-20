import { RATING_LABEL, RATING_STYLE, type BuyRating } from "@/lib/insights";

export function RatingPill({ rating }: { rating: BuyRating }) {
  return (
    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${RATING_STYLE[rating]}`}>
      {RATING_LABEL[rating]}
    </span>
  );
}
