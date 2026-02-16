import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="app">

      <Sidebar />

      <div className="main">
        <Navbar />

        {/* CHILD PAGES LOAD HERE */}
        <Outlet />

      </div>

    </div>
  );
}
