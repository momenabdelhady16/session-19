import { Link } from "react-router";

export default function Side({ title, categories, selected }) {
  return (
    <aside
      aria-label={title}
      className="sticky top-14 z-40 -mx-4 bg-white px-4 py-2 md:top-20 md:mx-0 md:w-56 md:shrink-0 md:self-start md:bg-transparent md:p-0"
    >
      <p
        aria-hidden="true"
        className="mb-3 hidden text-lg font-bold text-gray-800 md:block"
      >
        {title}
      </p>
      <ul className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:pb-0">
        {categories.map(({ key, label }) => {
          const isSelected = selected === key;
          return (
            <li key={key} className="shrink-0">
              <Link
                to={`?category=${key}`}
                aria-current={isSelected ? "page" : undefined}
                className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-4 py-3 text-left font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 ${
                  isSelected
                    ? "bg-orange-700 text-white"
                    : "bg-white text-gray-700 shadow hover:bg-orange-50"
                }`}
              >
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
