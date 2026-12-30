import { foodOffers } from "../data/foodData.js";
import { drinkOffers } from "../data/drinksData.js";
import Hero from "../sections/HeroSection.jsx";
import OffersSection from "../sections/OffersSection.jsx";
export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <OffersSection
        title="Current Food Offers"
        offers={foodOffers}
        viewAllTo="/food"
        viewAllLabel="View Full Food Menu"
      />
      <OffersSection
        title="Current Drinks Offers"
        offers={drinkOffers}
        viewAllTo="/drinks"
        viewAllLabel="View Full Drinks Menu"
      />
    </main>
  );
}
