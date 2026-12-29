import { Link } from "react-router";

export default function Hero() {
  return (
    <section className="bg-orange-50">
      <div className="mx-auto grid max-w-6xl items-center gap-4 px-4 py-5 md:grid-cols-2 md:gap-8 md:py-14">
        <div className="text-center md:text-left">
          <h1 className="text-2xl font-extrabold text-gray-800 sm:text-4xl lg:text-5xl">
            Welcome to <span className="text-orange-700">Baladi Kitchen</span>
          </h1>
          <p className="mt-2 text-sm text-gray-600 text-pretty sm:mt-4 sm:text-lg">
            Fresh food, great drinks and a warm atmosphere. Explore our menu and
            enjoy our latest offers made just for you.
          </p>
          <div className="mt-4 flex justify-center gap-2.5 sm:mt-6 sm:gap-3 md:justify-start">
            <Link
              to="/food"
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-orange-700 px-4 py-2.5 font-medium text-white transition hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 sm:flex-none sm:px-6 sm:py-3"
            >
              Explore Food
            </Link>
            <Link
              to="/drinks"
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-orange-700 px-4 py-2.5 font-medium text-orange-700 transition hover:bg-orange-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 sm:flex-none sm:px-6 sm:py-3"
            >
              Explore Drinks
            </Link>
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80"
          alt="Restaurant interior"
          className="h-40 w-full rounded-xl object-cover shadow-md sm:h-72 sm:rounded-2xl md:h-96 md:shadow-lg"
        />
      </div>
    </section>
  );
}
