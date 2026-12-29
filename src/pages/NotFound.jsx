import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <p aria-hidden="true" className="text-7xl">🍽️</p>
      <h1 className="mt-4 text-3xl font-extrabold text-orange-700 sm:text-4xl">
        404 - Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-gray-600 text-pretty">
        Sorry, the page you are looking for doesn't exist or has been moved.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-orange-700 px-6 py-3 font-medium text-white transition hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
        >
          Back to Home
        </Link>
        <Link
          to="/food"
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-orange-700 px-6 py-3 font-medium text-orange-700 transition hover:bg-orange-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
        >
          Food Menu
        </Link>
        <Link
          to="/drinks"
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-orange-700 px-6 py-3 font-medium text-orange-700 transition hover:bg-orange-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
        >
          Drinks Menu
        </Link>
      </div>
    </main>
  );
}