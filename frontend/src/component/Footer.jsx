import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  const styles = {
    wrapper: {
      background: "#000",
      color: "#fff",
      width: "100%",
      paddingTop: "70px",
      paddingBottom: "30px",
    },
    logo: {
      height: "40px",
      marginBottom: "20px",
    },
    heading: {
      fontSize: "18px",
      fontWeight: "600",
      marginBottom: "20px",
    },
    link: {
      display: "block",
      color: "#ccc",
      marginBottom: "10px",
      textDecoration: "none",
      fontSize: "14px",
    },
    phone: {
      fontSize: "20px",
      fontWeight: "600",
      margin: "10px 0 20px",
    },
    socialIcon: {
      height: "40px",
      width: "40px",
      borderRadius: "50%",
      background: "#1c1c1c",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginRight: "10px",
      cursor: "pointer",
    },
    divider: {
      borderTop: "1px solid rgba(255,255,255,0.1)",
      marginTop: "40px",
      paddingTop: "20px",
    },
    bottomText: {
      fontSize: "14px",
      color: "#999",
    },
  };

  return (
    <div style={styles.wrapper}> 
      <Container>
        <Row>

          <Col lg={3} md={6} sm={12} className="mb-5 text-center text-md-start">
            <img src="/images/logo-white.jpg" alt="Torado" style={styles.logo} />
            <p>Need Help</p>
            <div style={styles.phone}>+1 (878)-753-9922</div>

            <div className="d-flex justify-content-center justify-content-md-start">
              <div style={styles.socialIcon}><FaFacebookF /></div>
              <div style={styles.socialIcon}><FaTwitter /></div>
              <div style={styles.socialIcon}><FaLinkedinIn /></div>
              <div style={styles.socialIcon}><FaInstagram /></div>
            </div>
          </Col>

          <Col lg={3} md={6} sm={12} className="mb-5 text-center text-md-start">
            <div style={styles.heading}>Company</div>
            <a href="#" style={styles.link}>» About us</a>
            <a href="#" style={styles.link}>» News</a>
            <a href="#" style={styles.link}>» Contact us</a>
            <a href="#" style={styles.link}>» FAQs</a>
          </Col>

          <Col lg={3} md={6} sm={12} className="mb-5 text-center text-md-start">
            <div style={styles.heading}>Services</div>
            <a href="#" style={styles.link}>» Credit card</a>
            <a href="#" style={styles.link}>» Banking</a>
            <a href="#" style={styles.link}>» Mortgage</a>
            <a href="#" style={styles.link}>» Personal loan</a>
          </Col>

          <Col lg={3} md={6} sm={12} className="mb-5 text-center text-md-start">
            <div style={styles.heading}>Help Center</div>
            <a href="#" style={styles.link}>» ATM Locator</a>
            <a href="#" style={styles.link}>» Terms & conditions</a>
            <a href="#" style={styles.link}>» Privacy policy</a>
            <a href="#" style={styles.link}>» Cookie Policy</a>
          </Col>

        </Row>

        <Row style={styles.divider} className="align-items-center text-center text-md-start">
          <Col md={6}>
            <div style={styles.bottomText}>
              © Torado is proudly owned by EnvyTheme
            </div>
          </Col>

          <Col md={6} className="text-md-end mt-3 mt-md-0">
            <div style={{ color: "#ccc" }}>
              United States ▼
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Footer;
