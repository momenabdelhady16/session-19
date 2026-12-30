import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router";
import LoggedLayout from "./layouts/LoggedLayout";
import NotLoggedLayout from "./layouts/NotLoggedLayout";
import Home from "./pages/Home";

import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import InnerLayout from "./layouts/InnerLayout";
import InnerPage from "./pages/InnerPage";
const ROUTE_TITLES = {
  "/": "Baladi Kitchen — Menu & Current Offers",
  "/food": "Food Menu — Baladi Kitchen",
  "/drinks": "Drinks Menu — Baladi Kitchen",
  "/login": "Sign In — Baladi Kitchen",
};

export default function App() {
  const {pathname} = useLocation();
  useEffect(() => {
    const base = pathname.split("/")[1]
    window.scrollTo(0, 0);
    document.title = ROUTE_TITLES[`/${base}`] ?? "Not Found";
  }, [pathname]);

  return (
    <>
      <Routes>
        <Route element={<LoggedLayout />}>
          <Route index element={<Home />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/:section" element={<InnerLayout />}>
            <Route index element={<InnerPage />} />
            <Route path=":key" element={<InnerPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route element={<NotLoggedLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </>
  );
}
