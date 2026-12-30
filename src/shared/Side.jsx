import { NavLink, useParams } from "react-router";

export default function Side({ menu }) {
  const { section: currentLocation, key: currentKey } = useParams();
  const isActive = "bg-orange-700 text-white";
  return (
    <aside
      aria-label={currentLocation}
      className="sticky top-14 z-40  bg-white px-4 py-2 md:top-20  md:w-56 md:shrink-0 md:self-start md:bg-transparent "
    >
      <p
        aria-hidden="true"
        className="mb-3 hidden text-lg font-bold text-gray-800 md:block capitalize "
      >
        {currentLocation}
      </p>
      <ul className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:pb-0">
        {menu[currentLocation].map(({ key, label }) => {
          return (
            <li key={key} className="shrink-0">
              <NavLink
                to={`${key}`}
                className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-4 py-3 text-left font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 
                    ${key === currentKey ? isActive : ''}`}
              >
                <span>{label}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
