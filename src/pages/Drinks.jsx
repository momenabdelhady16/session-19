import { useSearchParams } from "react-router";
import { hot, juices, softDrinks } from "../data/drinksData.js";
import Side from "../shared/Side.jsx";
import ItemCard from "../shared/ItemCard.jsx";

const categories = [
  { key: "hot", label: "Hot Drinks", icon: "☕", items: hot },
  { key: "juices", label: "Juices", icon: "🍹", items: juices },
  { key: "softDrinks", label: "Soft Drinks", icon: "🥤", items: softDrinks },
];

export default function Drink() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const current =
    categories.find((c) => c.key === categoryParam) ?? categories[0];
  const selected = current.key;
  const items = current.items;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 md:flex-row md:py-8">
      {/* Sidebar */}
      <Side title="Drinks Menu" categories={categories} selected={selected} />
      {/* Items */}
      <section className="flex-1">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            <span aria-hidden="true">{current.icon}</span> {current.label}
          </h1>
          <p className="mt-1 text-sm text-gray-600">All prices in EGP</p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
