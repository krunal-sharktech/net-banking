import PageHeader from "./PageHeader";
import { Container , Row , Col , Card , Button , Accordion } from "react-bootstrap";
import { FaSeedling, FaDollarSign, FaHandHoldingUsd , FaCheckCircle  } from "react-icons/fa";

const Certificate = ( ) => {
     const certificates = [
    { months: "6 Months", rate: "5.00%" },
    { months: "24 Months", rate: "4.60%" },
    { months: "36 Months", rate: "4.30%" },
    { months: "60 Months", rate: "4.00%" },
  ];

   const items = [
    {
      number: "01",
      title: "Fixed Term",
      desc: "CDs have a fixed term or maturity period, which is predetermined at the time of purchase.",
    },
    {
      number: "02",
      title: "Interest Rate",
      desc: "CDs offer a fixed interest rate, meaning the rate is set at the time of purchase and remains constant throughout the term of the CD.",
    },
    {
      number: "03",
      title: "Guaranteed return",
      desc: "One of the main features of CDs is the guarantee of both the principal amount and the accrued interest at maturity.",
    },
    {
      number: "04",
      title: "Penalties for early withdrawal",
      desc: "If you need to withdraw funds from a CD before its maturity date, you will typically incur penalties.",
    },
  ];


        return(
            <>
                <PageHeader title="Certificate of deposit" breadcrumb= " Certificate of deposit" />    


                   {/* section 1 */}
<section className="cd-section py-5 bg-black text-white">
      <Container>
        <Row className="mb-5 align-items-start">
          <Col lg={6}>
            <h2 className="cd-title">
              What is a certificate <br /> of deposit
            </h2>
          </Col>

          <Col lg={6}>
            <p className="cd-desc">
              A Certificate of Deposit (CD) is a financial product offered by
              banks and credit unions that allows individuals to deposit a
              fixed amount of money for a specific period of time, known as
              the term or maturity.
            </p>
          </Col>
        </Row>

        <Row>
          <Col lg={4} md={6} className="mb-4">
            <div className="cd-card card-one">
              <div className="icon-circle">
                <FaSeedling />
              </div>
              <h5>Fixed-term investment</h5>
              <p>
                After submitting your application, the credit card issuer will
                review your application and assess your creditworthiness.
              </p>
            </div>
          </Col>

          <Col lg={4} md={6} className="mb-4">
            <div className="cd-card card-two">
              <div className="icon-circle">
                <FaDollarSign />
              </div>
              <h5>Guaranteed returns</h5>
              <p>
                After submitting your application, the credit card issuer will
                review your application and assess your creditworthiness.
              </p>
            </div>
          </Col>

          <Col lg={4} md={6} className="mb-4">
            <div className="cd-card card-three">
              <div className="icon-circle">
                <FaHandHoldingUsd />
              </div>
              <h5>Penalties for withdrawal</h5>
              <p>
                After submitting your application, the credit card issuer will
                review your application and assess your creditworthiness.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>

   
         <section className="py-5 bg-black text-white">
      <Container>

        <Row className="mb-5 text-center">
          <Col>
            <h2 className="fw-bold" style={{ fontSize: "42px" }}>
              Choose a featured certificate <br /> of deposit
            </h2>
          </Col>
        </Row>

        <Row>

        
          <Col lg={4} className="mb-4 mb-lg-0">
            <h5 className="fw-semibold mb-3">Features</h5>

            <p className="text-secondary" style={{ fontSize: "14px" }}>
              A savings account is a type of bank account that is designed to help
              individuals save money while earning interest on their deposits.
            </p>

            <ul className="list-unstyled mt-4">
              {[
                "Earn up to 0.10% APY",
                "Free interest transfers",
                "No setup or maintenance fees",
                "CDs offer a fixed interest rate",
                "$100 minimum balance to open an account",
              ].map((item, index) => (
                <li key={index} className="d-flex align-items-center mb-3">
                  <FaCheckCircle className="me-2 text-primary" />
                  <span style={{ fontSize: "14px" }}>{item}</span>
                </li>
              ))}
            </ul>

            <Button
              style={{
                backgroundColor: "#ff0000",
                border: "none",
                padding: "10px 22px",
                fontWeight: "500",
              }}
              className="mt-3"
            >
              Open An Account
            </Button>
          </Col>

 
          <Col lg={8}>
            <Row>
              {certificates.map((item, index) => (
                <Col md={6} className="mb-4" key={index}>
                  <div
                    className="text-center h-100"
                    style={{
                      backgroundColor: "#2a2a2a",
                      borderRadius: "12px",
                      padding: "30px",
                      transition: "0.3s",
                    }}
                  >
                    <h6 className="fw-semibold mb-2">{item.months}</h6>

                    <h2 className="fw-bold" style={{ fontSize: "36px" }}>
                      {item.rate}{" "}
                      <span style={{ fontSize: "16px", fontWeight: "500" }}>
                        APY
                      </span>
                    </h2>

                    <p
                      className="text-secondary"
                      style={{ fontSize: "13px" }}
                    >
                      View rates and balance ranges
                    </p>

                    <button
                      style={{
                        background: "none",
                        border: "none",
                        color: "#fff",
                        fontWeight: "500",
                        cursor: "pointer",
                      }}
                    >
                      Get Started →
                    </button>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>

        </Row>
      </Container>
    </section>



       <section
      className="py-5 text-white"
      style={{
        background: "linear-gradient(90deg, #1e1e1e, #2b2b2b)",
      }}
    >
      <Container>
        <Row className="align-items-center">


          <Col lg={6} className="mb-5 mb-lg-0">

            <h2 className="fw-bold mb-3" style={{ fontSize: "42px" }}>
              Ready to get started <br />
              certificate of deposit
            </h2>

            <p className="text-secondary mb-4" style={{ fontSize: "14px" }}>
              Determine the type of account you need based on your banking
              requirements.
            </p>

            {items.map((item, index) => (
              <div key={index} className="mb-4 pb-4"
                style={{ borderBottom: index !== 3 ? "1px solid #444" : "none" }}
              >
                <div className="d-flex">
                  <div
                    className="me-3"
                    style={{
                      fontWeight: "600",
                      color: "#bbb",
                      minWidth: "35px",
                    }}
                  >
                    {item.number}
                  </div>
                  <div>
                    <h6 className="fw-semibold mb-1">{item.title}</h6>
                    <p
                      className="text-secondary mb-0"
                      style={{ fontSize: "14px", lineHeight: "1.6" }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Col>
          <Col lg={6}>
            <div className="position-relative text-center">     
              <img
                src="./images/cod-1.jpg"
                alt="man banking"
                className="img-fluid"
                style={{
                  borderRadius: "15px",
                  maxWidth: "85%",
                }}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>

        <section className="py-5 bg-black text-white">
      <Container>
        <Row className="align-items-center">

          
          <Col lg={6} className="mb-4 mb-lg-0 text-center">
            <img
              src="./images/simple-1.jpg"
              alt="happy customer"
              className="img-fluid"
              style={{
                borderRadius: "16px",
                maxWidth: "90%",
              }}
            />
          </Col>

  
          <Col lg={6}>
            <h2
              className="fw-bold mb-4"
              style={{
                fontSize: "42px",
                lineHeight: "1.2",
              }}
            >
              Torado bank offers high <br />
              rates of guaranteed returns <br />
              fully secured
            </h2>

            <p
              className="text-secondary"
              style={{
                fontSize: "15px",
                lineHeight: "1.7",
              }}
            >
              Banks offer CDs with fixed interest rates and guaranteed returns.
              These are low-risk investments where you deposit a specific amount
              for a fixed term, and upon maturity, you receive your principal
              amount along with the accrued interest.
            </p>

            <p
              className="text-secondary"
              style={{
                fontSize: "15px",
                lineHeight: "1.7",
              }}
            >
              Some banks offer high-yield savings accounts that provide
              competitive interest rates compared to traditional savings
              accounts. These accounts allow you to earn higher returns on your
              deposited funds while still providing the security of a bank
              deposit. Fixed-rate annuities also provide predictable income
              streams and principal protection.
            </p>
          </Col>

        </Row>
      </Container>
    </section>

    
    <section className="py-5 bg-black">
      <Container>
        <div
          className="p-5 text-white overflow-hidden"
          style={{
            borderRadius: "20px",
            background:
              "linear-gradient(90deg, #1f2937, #1e3a8a, #2b2b2b)",
          }}
        >
          <Row className="align-items-center">

            {/* LEFT CONTENT */}
            <Col lg={6}>
              <h2
                className="fw-bold mb-4"
                style={{
                  fontSize: "40px",
                  lineHeight: "1.2",
                }}
              >
                Do all your banking safely <br />
                and conveniently through <br />
                our mobile app
              </h2>

              <div className="d-flex align-items-center flex-wrap">
                <span className="me-3 text-light">
                  Download now:
                </span>

              
                <a
                  href="#"
                  className="me-3 mb-2"
                >
                  <img
                    src="./images/play-store.jpg"
                    alt="Google Play"
                    style={{ height: "45px" }}
                  />
                </a>

                <a href="#" className="mb-2">
                  <img
                    src="./images/app-store.jpg"
                    alt="App Store"
                    style={{ height: "45px" }}
                  />
                </a>
              </div>
            </Col>
            <Col lg={6} className="text-end mt-4 mt-lg-0">
              <img
                src="./images/app-bg-3.jpg"
                alt="mobile app"
                className="img-fluid"
                style={{
                  maxHeight: "420px",
                  objectFit: "contain",
                }}
              />
            </Col>

          </Row>
        </div>
      </Container>
    </section>

      
         <section className="py-5 bg-black text-white">
      <Container>

        {/* Heading */}
        <Row className="mb-5 text-center">
          <Col>
            <h2 className="fw-bold" style={{ fontSize: "40px" }}>
              Saving account FAQs
            </h2>
          </Col>
        </Row>

        <Row>

          {/* LEFT COLUMN */}
          <Col lg={6}>
            <Accordion defaultActiveKey="0">

              <Accordion.Item
                eventKey="0"
                style={{
                  backgroundColor: "transparent",
                  border: "1px solid #333",
                  marginBottom: "15px",
                  borderRadius: "8px",
                }}
              >
                <Accordion.Header>
                  What is the best credit card for me?
                </Accordion.Header>
                <Accordion.Body
                  style={{ backgroundColor: "#111", color: "#ccc" }}
                >
                  Credit cards offer a convenient and widely accepted method of
                  payment for goods and services, both online and in physical
                  stores. Credit cards also offer various benefits and rewards
                  programs, such as cashback.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="1"
                style={{
                  backgroundColor: "transparent",
                  border: "1px solid #333",
                  marginBottom: "15px",
                  borderRadius: "8px",
                }}
              >
                <Accordion.Header>
                  How do I apply for a credit card?
                </Accordion.Header>
                <Accordion.Body style={{ backgroundColor: "#111", color: "#ccc" }}>
                  You can apply online through your bank’s official website or
                  visit a branch with required documents.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="2"
                style={{
                  backgroundColor: "transparent",
                  border: "1px solid #333",
                  marginBottom: "15px",
                  borderRadius: "8px",
                }}
              >
                <Accordion.Header>
                  What are the eligibility requirements for a credit card?
                </Accordion.Header>
                <Accordion.Body style={{ backgroundColor: "#111", color: "#ccc" }}>
                  Eligibility depends on income level, credit history, and age.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="3"
                style={{
                  backgroundColor: "transparent",
                  border: "1px solid #333",
                  marginBottom: "15px",
                  borderRadius: "8px",
                }}
              >
                <Accordion.Header>
                  How does a credit card work?
                </Accordion.Header>
                <Accordion.Body style={{ backgroundColor: "#111", color: "#ccc" }}>
                  A credit card allows you to borrow funds up to a set limit and
                  repay later with possible interest.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="4"
                style={{
                  backgroundColor: "transparent",
                  border: "1px solid #333",
                  marginBottom: "15px",
                  borderRadius: "8px",
                }}
              >
                <Accordion.Header>
                  How can I build or improve my credit?
                </Accordion.Header>
                <Accordion.Body style={{ backgroundColor: "#111", color: "#ccc" }}>
                  Pay bills on time and maintain low credit utilization.
                </Accordion.Body>
              </Accordion.Item>

            </Accordion>
          </Col>

          {/* RIGHT COLUMN */}
          <Col lg={6}>
            <Accordion>

              <Accordion.Item
                eventKey="5"
                style={{
                  backgroundColor: "transparent",
                  border: "1px solid #333",
                  marginBottom: "15px",
                  borderRadius: "8px",
                }}
              >
                <Accordion.Header>
                  What is a credit limit and how is it determined?
                </Accordion.Header>
                <Accordion.Body style={{ backgroundColor: "#111", color: "#ccc" }}>
                  Your credit limit is determined based on income, credit score,
                  and financial profile.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="6"
                style={{
                  backgroundColor: "transparent",
                  border: "1px solid #333",
                  marginBottom: "15px",
                  borderRadius: "8px",
                }}
              >
                <Accordion.Header>
                  What fees are associated with credit cards?
                </Accordion.Header>
                <Accordion.Body style={{ backgroundColor: "#111", color: "#ccc" }}>
                  Fees may include annual fees, late payment charges, and
                  interest on outstanding balances.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="7"
                style={{
                  backgroundColor: "transparent",
                  border: "1px solid #333",
                  marginBottom: "15px",
                  borderRadius: "8px",
                }}
              >
                <Accordion.Header>
                  How do I dispute fraudulent charges?
                </Accordion.Header>
                <Accordion.Body style={{ backgroundColor: "#111", color: "#ccc" }}>
                  Contact your bank immediately to report suspicious transactions.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="8"
                style={{
                  backgroundColor: "transparent",
                  border: "1px solid #333",
                  marginBottom: "15px",
                  borderRadius: "8px",
                }}
              >
                <Accordion.Header>
                  How can I close a credit card account?
                </Accordion.Header>
                <Accordion.Body style={{ backgroundColor: "#111", color: "#ccc" }}>
                  Contact customer support and ensure all dues are cleared.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="9"
                style={{
                  backgroundColor: "transparent",
                  border: "1px solid #333",
                  marginBottom: "15px",
                  borderRadius: "8px",
                }}
              >
                <Accordion.Header>
                  What are the consequences of closing an account?
                </Accordion.Header>
                <Accordion.Body style={{ backgroundColor: "#111", color: "#ccc" }}>
                  Closing an account may temporarily impact your credit score.
                </Accordion.Body>
              </Accordion.Item>

            </Accordion>
          </Col>

        </Row>
      </Container>
    </section>
            </>
        )
};

export default Certificate;