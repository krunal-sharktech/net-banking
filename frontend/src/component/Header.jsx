import React, { useState } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { FaSearch, FaUser, FaMapMarkerAlt } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom"
import { Link } from "react-bootstrap-icons";

const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  const styles = {
    navbar: {
      background: scrolled
        ? "#000000"
        : "linear-gradient(90deg, #1e1e1e, #2c2c2c)",
      transition: "all 0.4s ease",
    },
    navItem: {
      position: "relative",
      padding: "10px 12px", 
      color: "#fff",
      fontSize: "14px",
      fontWeight: "500",
      cursor: "pointer",
    },
    dropdown: {
      position: "absolute",
      top: "100%", 
      left: "0",
      background: "#062c2c",
      minWidth: "250px",
      padding: "15px 0",
      boxShadow: "0 5px 20px rgba(0,0,0,0.4)",
      zIndex: 999,
    },
    dropdownItem: {
      padding: "10px 20px",
      color: "#fff",
      fontSize: "14px",
      borderBottom: "1px dashed rgba(255,255,255,0.2)",
      transition: "0.3s",
      cursor: "pointer",
    },
    leftBorder: {
      position: "absolute",
      left: "0",
      top: "10px",
      bottom: "10px",
      width: "3px",
      background: "red",
    },
    rightItem: {
      color: "#ffffff",
      display: "flex",
      alignItems: "center",
      fontSize: "13px",
      cursor: "pointer",
      marginLeft: "15px",
      whiteSpace: "nowrap",
    },
    button: {
      backgroundColor: "#0d1df2",
      border: "none",
      padding: "6px 14px",
      fontSize: "13px",
      borderRadius: "6px",
      marginLeft: "15px",
    },
    logo: {
      height: "35px",
      marginRight: "20px",
    },
  };

const renderDropdown = (menuKey, items) =>
  activeMenu === menuKey && (
    <div style={styles.dropdown}>
      <div style={styles.leftBorder}></div>
      {items.map((item, index) => (
        <div
          key={index}
          style={styles.dropdownItem}
          onClick={() => {
            navigate(item.path);   
            setActiveMenu(null);   
          }}
        >
          {item.label}
        </div>
      ))}
    </div>
  );


  return (
    <Navbar expand="lg" style={styles.navbar} className="py-3" fixed="top">
      <Container fluid>

        <Navbar.Brand href="/">
          <img
            src="/images/logo-white.jpg"
            alt="Torado"
            style={styles.logo}
          />
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse className="justify-content-between">

          <Nav className="align-items-center">


            <div
              style={styles.navItem}
              onClick={() => toggleMenu("home")} 
            >
              Home+
              {renderDropdown("home", [
  { label: "Home One", path: "/" },
  { label: "Home Two", path: "/home-two" },
  { label: "Home Three", path: "/home-three" }
])}
            </div>

           
            <div
              style={styles.navItem}
              onClick={() => toggleMenu("cards")}
            >
              Credit Cards+
              {renderDropdown("cards", [
                { label : "Credit cards overview" , path:"/credit-card"},
                {label: "View all credit cards", path:"/credit-card/view"},
                {label: "Credit cards details", path:"/credit-card-details"},
                {label:"Apply for credit card", path:"/apply-card"},    
                {label:"Travel cards",path:"/travel-cards"},
                {label:"Reward cards",path:"/reward-card"},
                {label:"Cash back cards",path: "/cashback-card"},
                {label:"Low interest cards",path:"/low-interest-card"},
                {label:"No annual fee cards",path: "/no-annual-fee-card"},
                {label:"Student cards",path: "/student-card"},
                {label:"Business cards",path:"/business-card"}
              ])}
            </div>

          
            <div
              style={styles.navItem}
              onClick={() => toggleMenu("banking")}
            >
              Banking+
              {renderDropdown("banking", [
                {label: "Banking OverView", path:"/banking-over-view"},
                {label: "Checking Account", path:"/checking-account"},
                {label: "Saving Account", path: "/saving-account"},
                {label :"Certificate Of Deposit", path: "/certificate-of-deposit"},
                {label :"Small Business Banking", path: "/small-business-banking"},
                {label :"Banking IRS", path: "/banking-irs"},
                {label :"ATM locator", path: "/atm-locator"}
              ])}
            </div>
        
            <div
              style={styles.navItem}
              onClick={() => toggleMenu("mortgage")}
            >
              Mortgage+
              {renderDropdown("mortgage", [
              { label: "Explore Mortgage", path: "/explore-mortgage"},
               {label: "Mortgage Rate", path: "/mortgage-rate"},
                {label: "Mortgage payment calculator", path: "/mortgage-payment-calculator"},
                {label: "Mortgage offers ", path: "/mortgage-offers "},
                {label: "Apply for a Mortgage", path: "/apply-mortgage"},
              ])}
            </div>

         
            <div
              style={styles.navItem}
              onClick={() => toggleMenu("loan")}
            >
              Personal Loan+
              {renderDropdown("loan", [
                {label: "Personal loan", path: "/personal-loan"},
                {label: "Personal loan Application", path: "/personal-loan-application"}
              ])}
            </div>

         
            <div
              style={styles.navItem}
              onClick={() => toggleMenu("pages")}
            >
              Pages+
              {renderDropdown("pages", [
  { label: "About Us", path: "/about-us" },
  { label: "Services", path: "/services" },
  { label : "Case Studies" , path: "/case-studies"},
  { label : "Open Account" , path: "/open-account"},
  { label : "News paper" , path: "/newspaper" },
  { label : "News details paper" , path: "/news-details-page" },
  { label : "My Account" , path: "/my-account"},
  { label: "Teams & Conditions", path: "/team" },
  { label: "FAQ", path: "/faq" },
  { label: "News", path: "/news" },
  { label: "PrivacyPolicy", path: "/privacy-policy" },
  { label: "404", path: "/error" }
])}

            </div>
               <a href="/contact" style={{ textDecoration: "none", color: "inherit" }}>
            <div style={styles.rightItem}>
              <FaUser />
              <span className="ms-2">Contact</span>
            </div>
          </a>
          </Nav>

          <div className="d-flex align-items-center">
            <div style={styles.rightItem}>
              <FaSearch />
              <span className="ms-2">Search</span>
            </div>

            <a href="/my-account" style={{ textDecoration: "none", color: "inherit" }}>
            <div style={styles.rightItem}>
              <FaUser />
              <span className="ms-2">My Account</span>
            </div>
          </a>


              
            <Button
              style={styles.button}
              onClick={() => navigate("/open-account")}
            >
              Open An Account
            </Button>


            <div style={styles.rightItem}>
              <FaMapMarkerAlt />
              <span className="ms-2" onClick={() => navigate("/atm-locator")}>ATM / Branch</span>
            </div>
          </div>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
