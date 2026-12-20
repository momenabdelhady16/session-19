
import { Link } from "react-router";

export default function OfferCard({ offer }) {
  return (
    <Link
      to={offer.to}
      className="flex flex-col rounded-xl border border-orange-100 bg-white p-4 shadow-sm transition hover:border-orange-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold text-gray-800">{offer.title}</h3>
        <span className="shrink-0 rounded-full bg-orange-700 px-2.5 py-0.5 text-xs font-bold text-white tabular-nums">
          -{offer.discount}
        </span>
      </div>
      <p className="mt-1.5 flex-1 text-sm text-gray-600 text-pretty">
        {offer.desc}
      </p>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-lg font-bold text-orange-700 tabular-nums">
          <span className="sr-only">Sale price: </span>
          {offer.price} EGP
        </span>
        <del className="text-sm text-gray-600 tabular-nums">
          <span className="sr-only">Original price: </span>
          {offer.oldPrice} EGP
        </del>
      </div>
    </Link>
  );
}
