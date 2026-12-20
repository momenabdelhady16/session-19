import { Link } from "react-router";
import OfferCard from "../shared/OfferCard";

export default function OffersSection({
  title,
  offers,
  viewAllTo,
  viewAllLabel = "View Full Menu",
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 md:mb-6">
        <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">{title}</h2>
        {viewAllTo && (
          <Link
            to={viewAllTo}
            className="inline-flex min-h-11 items-center gap-1 rounded-md px-1 py-2 text-sm font-medium text-orange-700 transition-colors hover:text-orange-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
          >
            {viewAllLabel} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {offers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </div>
    </section>
  );
}
