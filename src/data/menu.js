import { pizza, crepe, meals } from "../data/foodData.js";
import { hot, juices, softDrinks } from "../data/drinksData.js";

const menu = {
  food: [
    { key: "pizza", label: "Pizza", icon: "🍕", items: pizza },
    { key: "crepe", label: "Crepe", icon: "🌯", items: crepe },
    { key: "meals", label: "Meals", icon: "🍔", items: meals },
  ],
  drinks: [
    { key: "hot", label: "Hot Drinks", icon: "☕", items: hot },
    { key: "juices", label: "Juices", icon: "🍹", items: juices },
    { key: "softDrinks", label: "Soft Drinks", icon: "🥤", items: softDrinks },
  ],
};
export default menu;
