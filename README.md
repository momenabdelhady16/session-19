# Baladi Kitchen 🍽️

A responsive front-end website for a fictional Egyptian casual restaurant. Visitors can browse a 91-item food and drinks menu priced in EGP, check the current offers, and fill in a sign-in form with their dining preferences.

> This is a showcase / course project. The restaurant, address, phone number and menu are fictional, and there is no backend: the sign-in and newsletter forms only run in the browser and send no data anywhere.

## What's New

### Routing

The selected category moved from the query string to the URL path.

| Before | After |
| --- | --- |
| `/food?category=crepe` | `/food/crepe` |
| `/drink?category=juices` | `/drinks/juices` |

- Two separate routes (`/food`, `/drink`) were replaced by one dynamic nested route: `/:section/:key`.
- `/food` redirects to `/food/pizza`, and `/drinks` redirects to `/drinks/hot`.
- An unknown section or category now shows the 404 page (before, an unknown category fell back to the first one).
- `/drink` was renamed to `/drinks` in all links, offers and page titles.

```jsx
<Route path="/:section" element={<InnerLayout />}>
  <Route index element={<InnerPage />} />
  <Route path=":key" element={<InnerPage />} />
</Route>
```

### Layout and structure

- **`InnerLayout`** (new) validates the section and renders the category sidebar next to an `<Outlet />`. The sidebar is now shared by both menus.
- **`InnerPage`** (new) reads `section` and `key` from the URL and renders the items. It replaces `Food.jsx` and `Drinks.jsx`, which were almost identical.
- **`data/menu.js`** (new) is the one place that maps sections to their categories, labels, icons and items.
- **`Side`** reads the current section and category with `useParams` and uses `NavLink`.
- The menu grid now has three columns on large screens.
- The scroll-to-top and page title logic moved into `App`.

### Sign In form

- **Comment** is now optional.
- On an invalid submit, focus moves to the first field with an error. One ref holds all the inputs, keyed by their `name`.
- After a successful submit, the form is replaced by a success message.
- Added spacing between fields and a focus outline on checkboxes and radio buttons.
- Fixed the touch-target size of the "Back to Home" and "Continue to Home" links.

### UI fixes

- Menu cards use a minimum height, so long text no longer spills out of them.
- The navbar logo is now a plain `Link`, so it has no active state.
- The browser tab title in `index.html` is now "Baladi Kitchen".

## Features

- **Home page** with a hero section and current food and drink offers, each linking to its category.
- **Food menu:** Pizza, Crepe and Meals, 15 items each.
- **Drinks menu:** Hot Drinks (15), Juices (15) and Soft Drinks (16).
- **Automatic discounts:** add a `discount` to an item, and its badge, prices and Home offer are calculated from it.
- **Shareable category URLs** that work with refresh and the back button.
- **Sign In form** with inline validation.
- **Newsletter box** (preview only) and a custom **404 page**.
- **Responsive and accessible:** collapsible navbar, sticky category bar, labelled inputs, visible focus states and screen-reader price labels.

## Tech Stack

React 19 · React Router 8 · Vite 8 · Tailwind CSS 4 · ESLint 10

## Getting Started

You need [Node.js](https://nodejs.org/) 22.22.0 or newer.

```bash
npm install       # install dependencies
npm run dev       # start the dev server
npm run lint      # check code quality
npm run build     # build for production
npm run preview   # preview the production build
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/home` | Redirects to `/` |
| `/food/:key` | Food menu (`pizza`, `crepe`, `meals`) |
| `/drinks/:key` | Drinks menu (`hot`, `juices`, `softDrinks`) |
| `/login` | Sign In (no navbar or footer) |
| `*` | 404 page |

## Project Structure

```
src/
├── main.jsx
├── App.jsx                  # routes, page titles, scroll to top
├── index.css
├── layouts/
│   ├── LoggedLayout.jsx     # navbar + page + footer
│   ├── NotLoggedLayout.jsx  # bare layout for Sign In
│   └── InnerLayout.jsx      # sidebar + menu page
├── pages/
│   ├── Home.jsx
│   ├── InnerPage.jsx        # food and drinks items
│   ├── Login.jsx
│   └── NotFound.jsx
├── sections/                # HeroSection, OffersSection
├── shared/                  # Nav, Footer, Side, ItemCard, OfferCard, InputField
└── data/                    # foodData, drinksData, menu
```

## Possible Future Work

- Search and an "offers only" filter.
- Ordering or reservations with a backend.
- Arabic language and right-to-left layout.

## Author

Momen T. Abdelhady