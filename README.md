# Baladi Kitchen 🍽️

A responsive front-end website for a fictional Egyptian casual restaurant. Visitors can browse a 91-item food and drinks menu priced in EGP, check the current offers, and fill in a sign-in form with their dining preferences.

> This is a showcase / course project. The restaurant, address, phone number and menu are fictional, and there is no backend: the sign-in and newsletter forms only run in the browser and send no data anywhere.

## Features

- **Home page** with a hero section and two "Current Offers" sections (food and drinks). Each offer links straight to its menu category.
- **Food menu** (`/food`): Pizza, Crepe and Meals, 15 items each.
- **Drinks menu** (`/drink`): Hot Drinks, Juices and Soft Drinks (15, 15 and 16 items).
- **Single source of truth for prices:** an item gets a `discount` percentage in the data files, and the menu badge, the struck-through price and the Home offers are all calculated from it, so prices can never disagree.
- **Category in the URL:** the selected category is stored in the query string (for example `/food?category=crepe`), so it survives a refresh and works with the browser's back button. An unknown category falls back to the first one.
- **Sign In page** (`/login`) with six required fields (email, password, service, gender, country, comment), inline validation (including an email format check) and a success message. Nothing is stored or sent.
- **Newsletter box** in the footer (preview only).
- **404 page** that keeps the navbar and footer and links back to Home, Food and Drinks. `/home` redirects to `/`.
- **Responsive layout:** the navbar collapses into a dropdown menu on mobile and tablet, the category bar sticks to the top on small screens, and the menu rows are compact so several items fit on a phone screen.
- **Accessibility:** a visible focus ring on every interactive element, labels linked to their inputs, grouped radio/checkbox fields, error messages announced to screen readers, required-field markers, sale/original price labels for screen readers, AA-contrast colours and 44px minimum touch targets.
- Each route sets its own page title.

## Tech stack

| Tool | Version |
| --- | --- |
| React | 19 |
| React Router | 8 |
| Vite | 8 |
| Tailwind CSS | 4 (via `@tailwindcss/vite`) |
| ESLint | 10 |

## Getting started

You need [Node.js](https://nodejs.org/) installed.

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# check code quality
npm run lint

# build for production
npm run build

# preview the production build
npm run preview
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home: hero and current offers |
| `/home` | Redirects to `/` |
| `/food` | Food menu (`?category=pizza`, `crepe` or `meals`) |
| `/drink` | Drinks menu (`?category=hot`, `juices` or `softDrinks`) |
| `/login` | Sign In form (no navbar or footer) |
| `*` | 404 page |

## Project structure

```
├── public/
│   └── favicon.svg            # BK monogram icon
├── src/
│   ├── main.jsx               # app entry, wraps the app in BrowserRouter
│   ├── App.jsx                # routes, per-route page titles, scroll to top
│   ├── index.css              # Tailwind import, focus ring and input styles
│   ├── layouts/
│   │   ├── LoggedLayout.jsx   # navbar + page + footer
│   │   └── NotLoggedLayout.jsx# bare layout used by the Sign In page
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Food.jsx
│   │   ├── Drinks.jsx
│   │   ├── Login.jsx
│   │   └── NotFound.jsx
│   ├── sections/
│   │   ├── HeroSection.jsx
│   │   └── OffersSection.jsx
│   ├── shared/
│   │   ├── Nav.jsx            # collapsible navbar
│   │   ├── Footer.jsx         # links, newsletter box, contact
│   │   ├── Side.jsx           # category sidebar (pill bar on mobile)
│   │   ├── ItemCard.jsx       # one menu row
│   │   ├── OfferCard.jsx      # one offer card
│   │   └── InputField.jsx     # label + input + error message wrapper
│   └── data/
│       ├── foodData.js        # pizza, crepe, meals + foodOffers
│       └── drinksData.js      # hot, juices, softDrinks + drinkOffers
├── index.html
├── vite.config.js
└── eslint.config.js
```

## How the data works

Each menu item is a plain object:

```js
{
  id: 1,
  name: "Margherita",
  description: "Tomato sauce, mozzarella and fresh basil",
  price: 120,      // original price in EGP
  discount: 20,    // optional, percentage
  image: "🍕",
}
```

- `price` is always the normal menu price.
- Adding a `discount` number to an item is all it takes to put it on offer: the menu shows `-20%` with the new price, and the item appears in the Home offers automatically.
- The final price is `Math.round(price * (1 - discount / 100))`.

To add an item, append an object to the right array in `src/data/foodData.js` or `src/data/drinksData.js`.

## Possible future work

- Search and an "offers only" filter across the menu.
- Real order or reservation flow with a backend.
- Arabic language and right-to-left layout.
- Real restaurant photos and brand identity.

## Author

Momen T. Abdelhady

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
