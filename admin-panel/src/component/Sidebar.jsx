import { Nav } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaImages,
  FaTools,
  FaUser,
  FaFileAlt,
  FaMoneyBill,
  FaCreditCard,
  FaLayerGroup,
  FaBlog,
  FaBriefcase 
} from "react-icons/fa";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ||
    location.pathname.startsWith(path + "/");

  const menuStyle = (path) => ({
    padding: "12px 18px",
    borderRadius: "10px",
    marginBottom: "8px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontWeight: 500,
    background: isActive(path) ? "#2563eb" : "transparent",
    color: isActive(path) ? "#ffffff" : "#cbd5e1",
    textDecoration: "none",
    transition: "all 0.3s ease",
  });

  return (
    <div
      style={{
        height: "100%",
        background: "linear-gradient(180deg, #0f172a, #1e293b)",
        padding: "25px 20px",
        color: "white",
      }}
    >
      <h4 style={{ marginBottom: "35px", fontWeight: 600 }}>
        NetBanking Admin
      </h4>

      <Nav className="flex-column">

        <Link to="/" style={menuStyle("/dashboard")}>
          <FaTachometerAlt /> Dashboard
        </Link>

        <Link to="/dashboard/sliders" style={menuStyle("/dashboard/sliders")}>
          <FaImages /> Sliders
        </Link>

        <Link to="/dashboard/services" style={menuStyle("/dashboard/services")}>
          <FaTools /> Services
        </Link>

        <Link to="/dashboard/accounts" style={menuStyle("/dashboard/accounts")}>
          <FaUser /> Accounts
        </Link>

        <Link to="/dashboard/card-applications" style={menuStyle("/dashboard/card-applications")}>
          <FaFileAlt /> Card Applications
        </Link>

        <Link to="/dashboard/AdminMortgageApplications" style={menuStyle("/dashboard/AdminMortgageApplications")}>
          <FaMoneyBill /> Mortgage Applications
        </Link>

        <Link to="/dashboard/AdminCaseStudies" style={menuStyle("/dashboard/AdminCaseStudies")} >
            <FaBriefcase /> Case Studies
        </Link>

        <Link to="/dashboard/loan-applications" style={menuStyle("/dashboard/loan-applications")}>
          <FaMoneyBill /> Loan Applications
        </Link>

        <Link to="/dashboard/credit-cards" style={menuStyle("/dashboard/credit-cards")}>
          <FaCreditCard /> Credit Cards
        </Link>

        <Link
          to="/dashboard/credit-cards/categories"
          style={menuStyle("/dashboard/credit-cards/categories")}
        >
          <FaLayerGroup /> Card Categories
        </Link>

        <Link to="/dashboard/blogs" style={menuStyle("/dashboard/blogs")}>
          <FaBlog /> Blogs
        </Link>

      </Nav>
    </div>
  );
};

export default Sidebar;