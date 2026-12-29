import { useState } from "react";
import { Link } from "react-router";

const links = [
  { to: "/", label: "Home" },
  { to: "/food", label: "Food" },
  { to: "/drinks", label: "Drinks" },
  { to: "/login", label: "Sign In" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="mt-auto bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {/* Links */}
        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">Quick Links</h2>
          <ul className="space-y-0.5">
            {links.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-flex min-h-11 min-w-11 items-center rounded-md py-2 transition-colors hover:text-orange-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-white">
            Stay Updated
          </h2>
          <p className="mb-3 text-sm">
            Subscribe with your email to follow our news.
          </p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 sm:flex-row"
          >
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubmitted(false);
              }}
              placeholder="Your email"
              required
              className="min-h-11 min-w-0 flex-1 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2.5 text-white placeholder:text-gray-400 focus:border-orange-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
            />
            <button
              type="submit"
              className="min-h-11 rounded-lg bg-orange-700 px-4 py-2.5 font-medium text-white transition hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
            >
              Subscribe
            </button>
          </form>
          {submitted && (
            <p role="status" className="mt-2 text-sm text-green-400">
              Subscribed (preview mode — no real emails are sent).
            </p>
          )}
        </div>

        {/* Contact */}
        <div className="sm:col-span-2 lg:col-span-1">
          <h2 className="mb-4 text-lg font-semibold text-white">Contact Us</h2>
          <p className="mb-2 flex items-center gap-3">
            <span>Cairo, Egypt (Fictional Demo)</span>
          </p>
          <p className="flex items-center gap-3">
            <span>+20 100 000 0000 (Demo)</span>
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-gray-800 py-4 text-center text-sm">
        © {year} Baladi Kitchen.{" "}
        <span>All rights reserved. Momen T. Abdelhady.</span>
      </div>
    </footer>
  );
}
