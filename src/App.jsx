import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router";
import LoggedLayout from "./layouts/LoggedLayout";
import NotLoggedLayout from "./layouts/NotLoggedLayout";
import Home from "./pages/Home";
import Food from "./pages/Food";
import Drink from "./pages/Drinks";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

const ROUTE_TITLES = {
  "/": "Baladi Kitchen — Menu & Current Offers",
  "/food": "Food Menu — Baladi Kitchen",
  "/drink": "Drinks Menu — Baladi Kitchen",
  "/login": "Sign In — Baladi Kitchen",
};

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      ROUTE_TITLES[pathname] ?? "Page Not Found — Baladi Kitchen";
  }, [pathname, search]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<LoggedLayout />}>
          <Route index element={<Home />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/food" element={<Food />} />
          <Route path="/drink" element={<Drink />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route element={<NotLoggedLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </>
  );
}
