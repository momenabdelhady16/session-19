import { useState } from "react"; 
import { NavLink } from "react-router";

const links = [
  { to: "/", label: "Home" },
  { to: "/food", label: "Food" },
  { to: "/drink", label: "Drinks" },
  { to: "/login", label: "Sign In" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-1.5">
        <NavLink
          to="/"
          className="flex min-h-11 items-center gap-1 whitespace-nowrap py-2 text-xl md:text-2xl lg:text-4xl font-bold text-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 sm:gap-1.5 sm:text-xl"
        >
          Baladi Kitchen
        </NavLink>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="nav-links"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-2xl text-gray-700 hover:text-orange-700 lg:hidden"
        >
          <span aria-hidden="true">{open ? "✕" : "☰"}</span>
        </button>

        <ul
          id="nav-links"
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col bg-white px-4 pb-3 shadow lg:static lg:flex lg:flex-row lg:gap-4 lg:p-0 lg:shadow-none`}
        >
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={() => setOpen(false)} 
                className={({ isActive }) =>
                  `inline-flex min-h-11 min-w-11 w-full items-center justify-start whitespace-nowrap px-1.5 py-2 text-sm font-medium transition-colors hover:text-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 lg:w-auto lg:justify-center lg:px-2 lg:text-base ${
                    isActive
                      ? "border-b-2 border-orange-700 text-orange-700"
                      : "text-gray-700"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}