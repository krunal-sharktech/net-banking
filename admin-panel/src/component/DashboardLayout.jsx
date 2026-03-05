import Sidebar from "../component/Sidebar";
import Header from "../component/Header";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "260px 1fr",
        gridTemplateRows: "70px 1fr",
        height: "100vh",
      }}
    >
      {/* Sidebar */}
      <div style={{ gridRow: "1 / 3" }}>
        <Sidebar />
      </div>

      {/* Header */}
      <div style={{ gridColumn: "2 / 3" }}>
        <Header />
      </div>

      {/* Content */}
      <div
        style={{
          gridColumn: "2 / 3",
          gridRow: "2 / 3",
          background: "#f4f6f9",
          padding: "30px 40px",
          overflowY: "auto",
        }}
      >
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;