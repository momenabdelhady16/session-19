export default function ItemCard({ item }) {
  const hasDiscount = typeof item.discount === "number" && item.discount > 0;
  const finalPrice = hasDiscount
    ? Math.round(item.price * (1 - item.discount / 100))
    : item.price;

  return (
    <div className="flex items-start justify-between gap-4 min-h-30 rounded-xl border border-gray-100 bg-white px-4 py-3.5 shadow-sm transition hover:shadow-md">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-base font-semibold text-gray-800">{item.name}</h2>
          {hasDiscount && (
            <span className="rounded-full bg-orange-700 px-2 py-0.5 text-xs font-bold text-white tabular-nums">
              -{item.discount}%
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-gray-600 text-pretty">
          {item.description}
        </p>
      </div>

      <div className="shrink-0 text-right">
        {hasDiscount ? (
          <>
            <p className="text-base font-bold text-orange-700 tabular-nums">
              <span className="sr-only">Sale price: </span>
              {finalPrice} EGP
            </p>
            <del className="block text-xs text-gray-600 tabular-nums">
              <span className="sr-only">Original price: </span>
              {item.price} EGP
            </del>
          </>
        ) : (
          <p className="text-base font-bold text-orange-700 tabular-nums">
            {item.price} EGP
          </p>
        )}
      </div>
    </div>
  );
}
