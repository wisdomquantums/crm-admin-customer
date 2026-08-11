import { Outlet } from "react-router-dom";
import CustomerSidebar from "./CustomerSidebar";
import CustomerTopbar from "./CustomerTopbar";
import "./CustomerLayout.css";

export default function CustomerLayout() {
  return (
    <div className="cust-layout">
      <CustomerSidebar />
      <div className="cust-main">
        <CustomerTopbar />
        <main className="cust-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
