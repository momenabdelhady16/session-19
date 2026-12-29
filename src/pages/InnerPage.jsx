import ItemCard from "../shared/ItemCard.jsx";
import { useParams, Navigate } from "react-router";
import menu from "../data/menu";
import NotFound from "./NotFound.jsx";

export default function InnerPage() {
  const { section, key } = useParams();
  const current = menu[section].find((item) => item.key === key) || {
    items: null,
  };
  const { items } = current;
  const categories = menu[section];

  if (!key) return <Navigate to={`/${section}/${categories[0].key}`} replace />;
  if (!items) return <NotFound />;

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col  px-4 py-6 md:py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          <span aria-hidden="true">{current?.icon}</span> {current?.label}
        </h1>
        <p className="mt-1 text-sm text-gray-600">All prices in EGP</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 ">
        {items?.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
