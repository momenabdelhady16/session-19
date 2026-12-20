import { Outlet } from "react-router";
import Nav from "../shared/Nav";
import Footer from "../shared/Footer";
export default function LoggedLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <Outlet />
      <Footer />
    </div>
  );
}
