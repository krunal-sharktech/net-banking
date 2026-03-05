import React, { useState } from "react";
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import { FaCreditCard, FaUniversity, FaHome, FaMoneyCheckAlt } from "react-icons/fa";
import { Card } from "react-bootstrap";
import { ShieldLock, ArrowsAngleExpand } from "react-bootstrap-icons";
import CountUp from "react-countup";


const HeroSection = () => {
  const [formData, setFormData] = useState({
    cardNumber: "",
    loginId: "",
    password: "",
  });



  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
    alert("Login Submitted");
  };

  const cards = [
  {
    image: "/images/card-1.jpg",
    number: "374 2444 5550 0003",
    name: "John Majesk",
    type: "Business",
  },
  {
    image: "/images/card-2.jpg",
    number: "374 2333 4444 0099",
    name: "Tony Myers",
    type: "Travel",
  },
  {
    image: "/images/card-3.jpg",
    number: "374 2444 5555 0009",
    name: "Daniel Lambert",
    type: "Cash Back",
  },
  {
    image: "/images/card-4.jpg",
    number: "374 2444 5566 0005",
    name: "David Gordon",
    type: "Customized",
  },
];




const StepCard = ({ text }) => {
  return (
    <div
      className="d-flex align-items-center p-3 rounded-3 h-100"
      style={{ backgroundColor: "#0b3d3a" }}
    >
      <div
        className="d-flex align-items-center justify-content-center rounded-circle me-3"
        style={{
          width: "32px",
          height: "32px",
          backgroundColor: "#ff1e1e",
          fontSize: "14px",
          fontWeight: "bold"
        }}
      >
        ✓
      </div>
      <span>{text}</span>
    </div>
  );
};

  const styles = {
    cardBox: {
  marginTop: "60px",
  display: "flex",
  gap: "20px",
  flexWrap: "wrap",
},

singleCard: {
  width: "180px",
  textAlign: "center",
},

cardImg: {
  width: "100%",
  height: "110px",
  objectFit: "cover",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
},

cardType: {
  marginTop: "12px",
  fontSize: "16px",
  fontWeight: "500",
  color: "#e0e0e0",
},


   hero: {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  position: "relative",
  background: `
    linear-gradient(90deg, rgba(10,20,30,0.9) 0%, rgba(10,20,30,0.7) 45%, rgba(10,20,30,0.3) 100%),
    url("/images/hero-img1.jpg")
  `,
  backgroundSize: "contain",
  backgroundPosition: "right center",  // 🔥 important
  backgroundRepeat: "no-repeat",
  color: "#fff",
  paddingTop: "120px",
},

    heading: {
      fontSize: "55px",
      fontWeight: "700",
      lineHeight: "1.2",
    },
    paragraph: {
      color: "#ddd",
      marginTop: "20px",
      marginBottom: "30px",
    },
    button: {
      backgroundColor: "#ff0000",
      border: "none",
      padding: "12px 30px",
      fontSize: "16px",
      borderRadius: "6px",
      marginRight: "20px",
    },
  ratingBox: {
  background: "#0d2c2c",
  padding: "15px 30px",
  borderRadius: "50px",
  display: "inline-flex",
  alignItems: "center",
  gap: "12px",
  fontSize: "18px",
},

loginCard: {
  background: "rgba(0,0,0,0.9)",
  padding: "35px",
  borderRadius: "20px",
  boxShadow: "0 15px 50px rgba(0,0,0,0.7)",
  maxWidth: "420px",
  marginLeft: "auto",
},

    input: {
      background: "transparent",
      border: "1px solid #444",
      color: "#fff",
      marginBottom: "15px",
    },
    loginBtn: {
      background: "#ff0000",
      border: "none",
      padding: "12px",
      width: "100%",
      marginTop: "10px",
      fontWeight: "600",
    },
  };

  return (
    <>
    <section style={styles.hero}>
      <Container>
        <Row className="align-items-center">

          {/* LEFT CONTENT */}
          <Col lg={6} md={12} className="mb-5">
            <div>Online Banking</div>
            <h1 style={styles.heading}>
              Choose the credit card that makes sense for you
            </h1>

            <p style={styles.paragraph}>
              Welcome to Torado secure and user-friendly online banking platform,
              designed to provide convenient access to your financial accounts.
            </p>

            <div className="d-flex align-items-center flex-wrap gap-3">
              <Button style={styles.button}>Get Started →</Button>

              <div style={styles.ratingBox}>
                <strong style={{ fontSize: "22px" }}>4.98</strong>
                ⭐⭐⭐⭐⭐
                <span style={{ fontSize: "14px", color: "#aaa" }}>
                  10,000+ Client reviews
                </span>
              </div>
            </div>
            <div style={styles.cardBox} className="d-flex flex-wrap gap-3">
  {cards.map((card, index) => (
    <div key={index} style={styles.singleCard}>
      <img src={card.image} alt="card" style={styles.cardImg} />
      <div style={styles.cardType}>{card.type}</div>
    </div>
  ))}
</div>

          </Col>

          {/* RIGHT LOGIN FORM */}
          <Col lg={5} md={12}>
            <div style={styles.loginCard}>
              <h4 style={{ marginBottom: "20px" }}>
                🔒 Login to your account
              </h4>

              <Form onSubmit={handleSubmit}>
                <Form.Control
                  type="text"
                  placeholder="Card number"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  style={styles.input}
                />

                <Form.Control
                  type="text"
                  placeholder="Login ID"
                  name="loginId"
                  value={formData.loginId}
                  onChange={handleChange}
                  style={styles.input}
                />

                <Form.Control
                  type="password"
                  placeholder="Password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  style={styles.input}
                />

                <div className="d-flex justify-content-between text-muted small mb-2">
                  <span>Forgot Password</span>
                  <span>Not enrolled? Sign up now</span>
                </div>

                <Button type="submit" style={styles.loginBtn}>
                  Log In
                </Button>
              </Form>
            </div>
          </Col>

        </Row>
      </Container>
    </section>

{/* section - 2 */}
      <section
  style={{
    background: "#000",
    padding: "100px 0",
    color: "#fff",
  }}
>
  <div className="container">
    <h2
      style={{
        textAlign: "center",
        fontSize: "42px",
        fontWeight: "600",
        marginBottom: "70px",
      }}
    >
      Choose what’s right for you
    </h2>

    <div className="row">

{[
  { icon: <FaCreditCard />, title: "Credit Cards", text: "A credit card is a payment card that allows cardholder to borrow funds from a financial institution." },
  { icon: <FaUniversity />, title: "Banking", text: "Banks play a crucial role in the economy by facilitating financial transactions method." },
  { icon: <FaHome />, title: "Mortgage", text: "A mortgage is a type of loan specifically used for purchasing refinance real estate properties." },
  { icon: <FaMoneyCheckAlt />, title: "Personal Loan", text: "Personal loans help individuals manage financial needs with flexible repayment options." }
].map((item, index) => (

  <div
    key={index}
    className={`col-lg-4 col-md-6 mb-4 ${
      index === 3 ? "mx-auto" : ""
    }`}
  >
    <div className="folder-card">
      <div className="overlay"></div>
      <div className="card-content">
        <div className="icon">{item.icon}</div>
        <h4>{item.title}</h4>
        <p>{item.text}</p>
        <span>Get Started →</span>
      </div>
    </div>
  </div>
))}


    </div>
  </div>

  <style>
    {`
      .folder-card {
        position: relative;
        background: #2b2b2b;
        padding: 50px 40px 40px 40px;
        border-radius: 25px;
        min-height: 300px;
        overflow: hidden;
        transition: 0.4s ease;
        cursor: pointer;
      }

      /* 🔥 Curved Folder Tab */
      .folder-card::before {
        content: "";
        position: absolute;
        top: -20px;
        left: 40px;
        width: 120px;
        height: 60px;
        background: inherit;
        border-radius: 30px 30px 0 0;
      }

      .overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(135deg, #5a5cff, #7b7bff);
        transform: scaleX(0);
        transform-origin: left;
        transition: 0.4s ease;
        z-index: 0;
      }

      .card-content {
        position: relative;
        z-index: 2;
      }

      .icon {
        font-size: 45px;
        margin-bottom: 20px;
      }

      .folder-card h4 {
        font-weight: 600;
        margin-bottom: 15px;
      }

      .folder-card p {
        color: #bbb;
        margin-bottom: 25px;
      }

      .folder-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 20px 40px rgba(0,0,0,0.6);
      }

      .folder-card:hover .overlay {
        transform: scaleX(1);
      }

      .folder-card:hover p,
      .folder-card:hover h4,
      .folder-card:hover span {
        color: #fff;
      }
    `}
  </style>
</section>


        {/* section - 3  */}
<section className="py-5 bg-black">
  <Container>
    <div className="rounded-4 overflow-hidden shadow-lg">
      <Row 
        className="align-items-center g-0"
        style={{ minHeight: "550px" }}
      >
        
        {/* Left Side */}
        <Col lg={6} className="p-0 ">
          <img
            src="/images/about.jpg"
            alt="About Us"
            className="img-fluid w-100 h-100"
            style={{ objectFit: "cover" }}
          />
        </Col>

        {/* Right Side */}
        <Col
          lg={6}
          className="p-5 text-white d-flex flex-column justify-content-center "
          style={{
            background: "linear-gradient(135deg, #0c0f2d, #1c0140)"
          }}
        >
          

          <h2 className="display-5 fw-semibold mb-4">
            Who We Are
          </h2>


          <p 
            className="mb-4 lh-lg"
            style={{ opacity: 0.85 }}
          >
            We are a modern digital banking solution providing innovative
            financial services tailored to your needs. Our goal is to simplify
            your banking experience with secure and reliable systems that work
            seamlessly across all devices.
          </p>

    
          <div className="d-flex justify-content-between align-items-center flex-wrap mt-3">
            

            <div className="d-flex align-items-center">
              <img
                src="/images/ceo.jpg"
                alt="CEO"
                className="rounded-circle me-3"
                width="70"
                height="70"
                style={{ objectFit: "cover" }}
              />
              <div>
                <h6 className="mb-0 fw-bold">James Anderson</h6>
                <small style={{ opacity: 0.8 }}>
                  Chief Executive Officer
                </small>
              </div>
            </div>

            <div className="text-lg-end mt-3 mt-lg-0">
              <small style={{ opacity: 0.8 }}>
                Call us anytime
              </small>
              <div className="fw-bold text-danger fs-5">
                +1 (800) 123 4567
              </div>
            </div>

          </div>

        </Col>

      </Row>
    </div>
  </Container>
</section>

          {/* section 5 */}
  <section
      className="py-5 text-white"
      style={{
        background: `
          radial-gradient(circle at top left, rgba(255,200,0,0.15), transparent 40%),
          radial-gradient(circle at bottom right, rgba(0,255,150,0.15), transparent 40%),
          #0f0f0f
        `
      }}
    >
      <Container>
        {/* TOP SECTION */}
        <Row className="align-items-start mb-5">
          
          {/* LEFT SIDE */}
          <Col lg={6}>
            <h2 className="display-4 fw-semibold mb-4">
              Banking account <br /> opening system
            </h2>

            <p className="text-light lh-lg" style={{ opacity: 0.85 }}>
              The process for opening a bank account may vary slightly depending
              on the bank and the country you are in. However, the general
              steps involved in opening a bank account
            </p>
          </Col>

          {/* RIGHT SIDE */}
          <Col lg={6}>
            <Row className="g-4">
              <Col md={6}>
                <StepCard text="Research and choose a bank" />
              </Col>

              <Col md={6}>
                <StepCard text="Choose the account type" />
              </Col>

              <Col md={6}>
                <StepCard text="Gather required documents" />
              </Col>

              <Col md={6}>
                <StepCard text="Sign the agreement" />
              </Col>

              <Col md={6}>
                <StepCard text="Complete account opening forms" />
              </Col>

              <Col md={6}>
                <StepCard text="Activate and access your account" />
              </Col>
            </Row>
          </Col>

        </Row>

        {/* BOTTOM SECTION */}
        <Row className="align-items-center mt-5">
          <Col lg={6}>
            <h2 className="display-4 fw-semibold">
              Start banking with ease
            </h2>
          </Col>

          <Col lg={6}>
            <p className="text-light lh-lg" style={{ opacity: 0.85 }}>
              Start by researching and comparing different credit card options
              available to find the one that suits your needs.
            </p>
          </Col>
        </Row>

      </Container>
    </section>

    {/* section 6 */}
    <section
      className="py-5 text-white"
      style={{
        background: `
          radial-gradient(circle at top left, rgba(255,200,0,0.15), transparent 40%),
          radial-gradient(circle at bottom right, rgba(0,255,150,0.15), transparent 40%),
          #0f0f0f
        `
      }}
    >
      <Container>
        <Row className="g-4">

          {/* CARD 1 */}
          <Col lg={4} md={6}>
            <Card
              className="h-100 border-0 text-white rounded-4 shadow-lg"
              style={{
                background: "linear-gradient(145deg, #1b1b1b, #101010)",
                border: "1px solid rgba(255,255,255,0.05)"
              }}
            >
              <Card.Img
                variant="top"
                src="/images/card-img-9.jpg"
                style={{
                  height: "220px",
                  objectFit: "cover",
                  borderTopLeftRadius: "1rem",
                  borderTopRightRadius: "1rem"
                }}
              />

              <Card.Body className="p-4">
                <Card.Title className="fw-semibold mb-3">
                  Invite friends
                </Card.Title>

                <Card.Text style={{ opacity: 0.8 }}>
                  Invite felis vitae egestas nunc enim magna nascetur tellus.
                  Faucibus tortor interdum mauris.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          {/* CARD 2 */}
          <Col lg={4} md={6}>
            <Card
              className="h-100 border-0 text-white rounded-4 shadow-lg"
              style={{
                background: "linear-gradient(145deg, #1b1b1b, #101010)",
                border: "1px solid rgba(255,255,255,0.05)"
              }}
            >
              <Card.Img
                variant="top"
                src="/images/card-img-10.jpg"
                style={{
                  height: "220px",
                  objectFit: "cover",
                  borderTopLeftRadius: "1rem",
                  borderTopRightRadius: "1rem"
                }}
              />

              <Card.Body className="p-4">
                <Card.Title className="fw-semibold mb-3">
                  Automate bills
                </Card.Title>

                <Card.Text style={{ opacity: 0.8 }}>
                  Automate bills felis vitae egestas id sodales nunc enim magna
                  nascetur tellus.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          {/* CARD 3 */}
          <Col lg={4} md={6}>
            <Card
              className="h-100 border-0 text-white rounded-4 shadow-lg"
              style={{
                background: "linear-gradient(145deg, #1b1b1b, #101010)",
                border: "1px solid rgba(255,255,255,0.05)"
              }}
            >
              <Card.Img
                variant="top"
                src="/images/card-img-11.jpg"
                style={{
                  height: "220px",
                  objectFit: "cover",
                  borderTopLeftRadius: "1rem",
                  borderTopRightRadius: "1rem"
                }}
              />

              <Card.Body className="p-4">
                <Card.Title className="fw-semibold mb-3">
                  Send money to Friends
                </Card.Title>

                <Card.Text style={{ opacity: 0.8 }}>
                  Send money enim magna nascetur tellus. Faucibus tortor orci
                  interdum integer mauris.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

           <Col lg={4} md={6}>
            <Card
              className="h-100 border-0 text-white rounded-4 shadow-lg"
              style={{
                background: "linear-gradient(145deg, #1b1b1b, #101010)",
                border: "1px solid rgba(255,255,255,0.05)"
              }}
            >
              <Card.Img
                variant="top"
                src="/images/card-img-12.jpg"
                style={{
                  height: "220px",
                  objectFit: "cover",
                  borderTopLeftRadius: "1rem",
                  borderTopRightRadius: "1rem"
                }}
              />

              <Card.Body className="p-4">
                <Card.Title className="fw-semibold mb-3">
                  Card management
                </Card.Title>

                <Card.Text style={{ opacity: 0.8 }}>
                  Card management enim magna nascetur tellus. Faucibus tortor orci interdum integer mauris.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>
    </section>


            {/* section 7 */}
            <section className="container-fluid bg-black text-white py-5">
                  <Container className="py-5">
                    <Row className="align-items-center g-5">
            
                      <Col lg={6} md={12} className="position-relative">
            
                        <div
                          style={{
                            position: "absolute",
                            width: "500px",
                            height: "500px",
                            borderRadius: "50%",
                            background:
                              "radial-gradient(circle, rgba(0,60,255,0.2) 0%, rgba(0,0,0,0) 70%)",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            zIndex: 0
                          }}
                        />
            
                        <img
                          src="/images/process-img-2.jpg"
                          alt="Purple Card"
                          className="img-fluid"
                          style={{
                            position: "absolute",
                            bottom: "-40px",
                            left: "120px",
                            transform: "rotate(10deg)",
                            maxWidth: "350px",
                            zIndex: 1
                          }}
                        />
            
                      </Col>
            
                      <Col lg={6} md={12}>
            
                        <h2 className="display-5 fw-semibold mb-4">
                          Cash back rewards
                        </h2>
            
                        <p className="text-white mb-5">
                          With a cash back credit card, a percentage of your eligible
                          purchases is returned to you in the form of cash rewards.
                          The cash back amount is typically a percentage of the
                          purchase price, such as 1%, 2%, or more.
                        </p>
            
                        <div className="mb-4 pb-4 border-bottom border-secondary">
                          <div className="d-flex align-items-start">
                            <h3 className="me-4 fw-light" style={{ fontSize: "40px", opacity: 0.8 }}>
                              01
                            </h3>
                            <div>
                              <h5 className="fw-semibold">Earn Points</h5>
                              <p className="text-white mb-0">
                                Cash back credit cards can be a great way to earn
                                rewards on everyday purchases and potentially save money.
                              </p>
                            </div>
                          </div>
                        </div>
            
                        <div className="mb-4 pb-4 border-bottom border-secondary">
                          <div className="d-flex align-items-start">
                            <h3 className="me-4 fw-light" style={{ fontSize: "40px", opacity: 0.8 }}>
                              02
                            </h3>
                            <div>
                              <h5 className="fw-semibold">Redeem Rewards</h5>
                              <p className="text-white">
                                Review the terms and use the card responsibly by paying
                                your balance in full and on time.
                              </p>
                              <ul className="text-white ps-3">
                                <li>Flexible reward redemption options</li>
                                <li>No annual fee in first year</li>
                                <li>Secure transactions and fraud protection</li>
                              </ul>
                            </div>
                          </div>
                        </div>
            
                        <div>
                          <div className="d-flex align-items-start">
                            <h3 className="me-4 fw-light" style={{ fontSize: "40px", opacity: 0.8 }}>
                              03
                            </h3>
                            <div>
                              <h5 className="fw-semibold">Avion Rewards</h5>
                              <p className="text-white mb-0">
                                After submitting your application, the issuer will
                                review your application and assess your creditworthiness.
                              </p>
                            </div>
                          </div>
                        </div>
            
                      </Col>
            
                    </Row>
                  </Container>
                </section>


{/* section 8 */}
   <section
      className="py-5 text-white"
      style={{
        background: `
          radial-gradient(circle at top left, rgba(255,200,0,0.1), transparent 40%),
          radial-gradient(circle at bottom right, rgba(0,255,150,0.1), transparent 40%),
          #0f0f0f
        `
      }}
    >
      <Container>
        <Row className="align-items-center g-4">

          {/* LEFT SIDE */}
          <Col lg={5}>
            <h2 className="display-4 fw-semibold mb-4">
              How to choose <br /> the right bank
            </h2>

            <p className="text-light lh-lg" style={{ opacity: 0.85 }}>
              Choosing the right bank account is an important decision that
              can impact your financial management and banking experience.
            </p>
          </Col>

          {/* RIGHT SIDE */}
          <Col lg={7}>
            <Row className="g-4">

              {/* CARD 1 */}
              <Col md={6}>
                <div
                  className="h-100 p-4 rounded-4 shadow-lg"
                  style={{
                    background: "linear-gradient(145deg, #2c2015, #1a1410)",
                    border: "1px solid rgba(255,255,255,0.05)"
                  }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle mb-4"
                    style={{
                      width: "80px",
                      height: "80px",
                      backgroundColor: "#ffffff",
                      color: "#000"
                    }}
                  >
                    <ArrowsAngleExpand size={32} />
                  </div>

                  <h5 className="fw-semibold mb-3">Flexible terms</h5>

                  <p className="text-light lh-lg mb-0" style={{ opacity: 0.8 }}>
                    After submitting your application, the credit card issuer
                    will review your application and assess your
                    creditworthiness.
                  </p>
                </div>
              </Col>

              {/* CARD 2 */}
              <Col md={6}>
                <div
                  className="h-100 p-4 rounded-4 shadow-lg"
                  style={{
                    background: "linear-gradient(145deg, #1b2235, #101522)",
                    border: "1px solid rgba(255,255,255,0.05)"
                  }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle mb-4"
                    style={{
                      width: "80px",
                      height: "80px",
                      backgroundColor: "#ffffff",
                      color: "#000"
                    }}
                  >
                    <ShieldLock size={32} />
                  </div>

                  <h5 className="fw-semibold mb-3">
                    Get 24/7 identity protection
                  </h5>

                  <p className="text-light lh-lg mb-0" style={{ opacity: 0.8 }}>
                    After submitting your application, the credit card issuer
                    will review your application and assess your
                    creditworthiness.
                  </p>
                </div>
              </Col>

            </Row>
          </Col>

        </Row>
      </Container>
    </section>

    {/* section 8 */}
    <section className="py-5 bg-black">
      <Container>
        <div
          className="p-5 rounded-4 text-white"
          style={{
            background: "linear-gradient(135deg, #1c2f2c, #21423f)"
          }}
        >
          <Row className="align-items-center g-4">

            {/* LEFT SIDE */}
            <Col lg={6}>
              <h2 className="display-5 fw-semibold mb-0">
                2023 World's best <br />
                Award winning bank
              </h2>
            </Col>

            {/* RIGHT SIDE */}
            <Col lg={6}>
              <Row className="text-center g-4">

                <Col md={6}>
                  <div>
                    <div
                      className="d-flex justify-content-center align-items-center mb-3"
                      style={{
                        width: "70px",
                        height: "70px",
                        margin: "0 auto",
                        borderRadius: "50%",
                        border: "2px solid rgba(255,255,255,0.2)"
                      }}
                    >
                      🏆
                    </div>

                    <h6 className="fw-semibold mb-0">
                      Retail banking <br />
                      innovation Awards
                    </h6>
                  </div>
                </Col>

                <Col md={6}>
                  <div>
                    <div
                      className="d-flex justify-content-center align-items-center mb-3"
                      style={{
                        width: "70px",
                        height: "70px",
                        margin: "0 auto",
                        borderRadius: "50%",
                        border: "2px solid rgba(255,255,255,0.2)"
                      }}
                    >
                      🏆
                    </div>

                    <h6 className="fw-semibold mb-0">
                      World finance <br />
                      banking Awards
                    </h6>
                  </div>
                </Col>

              </Row>
            </Col>

          </Row>
        </div>
      </Container>
    </section>

    {/* section 9 */}
        <section>
      <Container fluid className="p-0">
        <Row className="g-0 align-items-stretch">

          {/* LEFT IMAGE */}
          <Col lg={6} className="p-0">
            <img
              src="/images/bt-img.jpg"
              alt="Credit Card"
              className="w-100 h-100"
              style={{ objectFit: "cover", minHeight: "600px" }}
            />
          </Col>

          {/* RIGHT CONTENT */}
          <Col
            lg={6}
            className="d-flex align-items-center"
            style={{
              background: "linear-gradient(135deg, #2d2f33, #1c1e22)"
            }}
          >
            <div className="p-5 text-white w-100">

              {/* Heading */}
              <h2 className="display-5 fw-semibold mb-4">
                How credit card balance <br />
                transfers are processed
              </h2>

              {/* Paragraph */}
              <p className="text-light mb-4" style={{ opacity: 0.85 }}>
                Credit card balance transfer allows you to move an existing
                balance from one credit card to another, typically with the
                aim of taking advantage of lower interest rates or promotional
                offers.
              </p>

              {/* Checklist */}
              <Row className="mb-4 g-3">

                <Col md={6}>
                  <ul className="list-unstyled">
                    <li className="mb-3">✔ Find a suitable credit card</li>
                    <li className="mb-3">✔ Apply for the new credit card</li>
                    <li>✔ Request the balance transfer</li>
                  </ul>
                </Col>

                <Col md={6}>
                  <ul className="list-unstyled">
                    <li className="mb-3">✔ Verification and processing</li>
                    <li className="mb-3">✔ Pay attention to timing</li>
                    <li>✔ Confirmation and monitoring</li>
                  </ul>
                </Col>

              </Row>

              {/* Button */}
              <Button
                variant="danger"
                size="lg"
                className="px-4 py-2 fw-semibold"
              >
                Get Started →
              </Button>

            </div>
          </Col>

        </Row>
      </Container>
    </section>

    {/* section 10 */}
    
    <section
          className="container-fluid text-white py-5"
          style={{
            backgroundImage: "url('/images/card-6.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            position: "relative"
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(0, 0, 40, 0.85)",
              zIndex: 1
            }}
          />
    
          <Container
            className="py-5 text-center position-relative"
            style={{ zIndex: 2 }}
          >
            <p className="text-light mb-2">
              We welcome you to join us
            </p>
    
            <h2 className="display-4 fw-semibold mb-4">
              Start your journey
            </h2>
    
            <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">
              <Form.Control
                type="email"
                placeholder="Enter email address"
                className="bg-transparent text-white"
                style={{
                  maxWidth: "450px",
                  border: "1px solid rgba(255,255,255,0.3)",
                  padding: "12px 20px"
                }}
              />
    
              <Button
                variant="danger"
                style={{
                  padding: "12px 30px",
                  borderRadius: "6px"
                }}
              >
                Subscribe Now →
              </Button>
            </div>
          </Container>
        </section>

        {/* section 11 */}


    </>
  );
};

export default HeroSection;
