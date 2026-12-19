import { Outlet } from "react-router";
import Header from "../widget/Header/Header";


export const DefaultLayout: React.FC = () => {
  return (
    <main className="page">
      <Header />
      <div className="page__content">
        <Outlet />
      </div>
    </main>
  );
}
