import { Outlet } from "react-router";
// import { Header } from "./Header/Header";


export const DefaultLayout: React.FC = () => {
  return (
    <main className="page">
      {/* <Header /> */}
      <div>header</div>
      <div className="page__content">
        <Outlet />
      </div>
    </main>
  );
}