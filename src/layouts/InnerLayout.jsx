import Side from "../shared/Side";
import { Outlet } from "react-router";
import menu from "../data/menu";
import { useParams } from "react-router";
import NotFound from "../pages/NotFound";

export default function InnerLayout() {
  const { section } = useParams(); // من react-router
  if (!Object.hasOwn(menu, section)) return <NotFound />;
  return (
    <main className="flex flex-1 flex-col md:flex-row md:gap-4">
      <Side menu={menu} />
      <Outlet />
    </main>
  );
}
