import React from "react";  
import "../component/PageHeader.css"; 
import { Container , Row , Col , Button } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";
import { Accordion } from "react-bootstrap";

const CheckingAccount = () => {


return(
        <>
<section className="page-header">
      <div className="page-header-container">  
        <div className="page-header-content">
          <h1>Checking Account</h1>
          <p>
            Home  |  Checking Account
          </p>
        </div>
        <div className="page-header-image">
          <img src="/images/br-14.jpg" alt="Header Background"/>
    </div>
      </div>
    </section>

            {/* SECTION */}

       <section className="py-5 bg-black text-white">
      <Container>

        {/* TOP HEADING ROW */}

        <Row className="align-items-start mb-5">
          <Col lg={6}>
            <h2 className="display-5 fw-semibold">
              Everyday convenience <br />
              with checking account
            </h2>
          </Col>

          <Col lg={6}>
            <p style={{ opacity: 0.85 }}>
              A checking account, also known as a transactional account or a
              current account, is a type of bank account that is designed for
              everyday financial transactions. It provides a convenient and
              secure way to manage your money, make payments, and access funds
              as needed.
            </p>
          </Col>
        </Row>

        {/* CARDS ROW */}
        <Row className="g-4">

          {/* CARD 1 */}
          <Col lg={4} md={6}>
            <div className="account-card p-4 rounded-4 h-100">
              <h5 className="fw-semibold mb-3">
                Essential checking account
              </h5>

              <p style={{ opacity: 0.8 }}>
                Ultrices nisi arcu ornare suspendisse non risus faucibus
                pretium nulla. Tristique sagittis pretium tellus vivamus dolor.
              </p>

              <ul className="list-unstyled mt-4 mb-4">
                <li className="mb-3 d-flex">
                  <FaCheckCircle className="me-2 text-light" />
                  Elementum eget sed egestas pharetra condimentum.
                </li>
                <li className="mb-3 d-flex">
                  <FaCheckCircle className="me-2 text-light" />
                  Malesuada non semper mauris sollicitudin egestas.
                </li>
                <li className="mb-3 d-flex">
                  <FaCheckCircle className="me-2 text-light" />
                  Iaculis elementum eget amet facilisis blandit.
                </li>
                <li className="d-flex">
                  <FaCheckCircle className="me-2 text-light" />
                  Sapien faucibus egestas ut eu felis cursus.
                </li>
              </ul>
              <Button variant="danger" className="w-100 py-2">
                Open An Account
              </Button>
            </div>
          </Col>

          {/* CARD 2 */}
          <Col lg={4} md={6}>
            <div className="account-card p-4 rounded-4 h-100">
              <h5 className="fw-semibold mb-3">
                Rewards checking account
              </h5>

              <p style={{ opacity: 0.8 }}>
                Ultrices nisi arcu ornare suspendisse non risus faucibus
                pretium nulla. Tristique sagittis pretium tellus vivamus dolor.
              </p>

              <ul className="list-unstyled mt-4 mb-4">
                <li className="mb-3 d-flex">
                  <FaCheckCircle className="me-2 text-light" />
                  Elementum eget sed egestas pharetra condimentum.
                </li>
                <li className="mb-3 d-flex">
                  <FaCheckCircle className="me-2 text-light" />
                  Malesuada non semper mauris sollicitudin egestas.
                </li>
                <li className="mb-3 d-flex">
                  <FaCheckCircle className="me-2 text-light" />
                  Iaculis elementum eget amet facilisis blandit.
                </li>
                <li className="d-flex">
                  <FaCheckCircle className="me-2 text-light" />
                  Sapien faucibus egestas ut eu felis cursus.
                </li>
              </ul>

              <Button variant="danger" className="w-100 py-2">
                Open An Account
              </Button>
            </div>
          </Col>

          {/* CARD 3 */}
          <Col lg={4} md={6}>
            <div className="account-card p-4 rounded-4 h-100">
              <h5 className="fw-semibold mb-3">
                Cashback checking account
              </h5>

              <p style={{ opacity: 0.8 }}>
                Ultrices nisi arcu ornare suspendisse non risus faucibus
                pretium nulla. Tristique sagittis pretium tellus vivamus dolor.
              </p>

              <ul className="list-unstyled mt-4 mb-4">
                <li className="mb-3 d-flex">
                  <FaCheckCircle className="me-2 text-light" />
                  Elementum eget sed egestas pharetra condimentum.
                </li>
                <li className="mb-3 d-flex">
                  <FaCheckCircle className="me-2 text-light" />
                  Malesuada non semper mauris sollicitudin egestas.
                </li>
                <li className="mb-3 d-flex">
                  <FaCheckCircle className="me-2 text-light" />
                  Iaculis elementum eget amet facilisis blandit.
                </li>
                <li className="d-flex"> 
                  <FaCheckCircle className="me-2 text-light" />
                  Sapien faucibus egestas ut eu felis cursus.
                </li>
              </ul>

              <Button variant="danger" className="w-100 py-2">
                Open An Account
              </Button>
            </div>
          </Col>

        </Row>

      </Container>

      {/* CUSTOM STYLING */}
      <style>
        {`
          .account-card {
            background: #121212;
            border: 1px solid rgba(255,255,255,0.1);
            transition: all 0.3s ease;
          }

          .account-card:hover {
            transform: translateY(-8px);
            border-color: rgba(255,255,255,0.4);
            box-shadow: 0 20px 40px rgba(0,0,0,0.5);
          }
        `}
      </style>
    </section>

    {/* section */}

     <section className="py-5 bg-black">
      <Container>
        <div className="trust-wrapper overflow-hidden rounded-4">

          <Row className="g-0 align-items-stretch">

            {/* LEFT IMAGE */}
            <Col lg={6}>
              <img
                src="/images/about-2.jpg"
                alt="Trust"
                className="w-100 h-100"
                style={{
                  objectFit: "cover",
                  minHeight: "500px"
                }}
              />
            </Col>

            {/* RIGHT CONTENT */}
            <Col
              lg={6}
              className="text-white d-flex align-items-center"
            >
              <div className="p-5 w-100">

                <h2 className="display-5 fw-semibold mb-4">
                  A bank you can trust
                </h2>

                <p className="mb-4" style={{ opacity: 0.85 }}>
                  Welcome to "Torado" secure and user-friendly online banking platform,
                  designed to provide convenient access to your financial accounts,
                  including Credit Cards, Banking, Mortgage, and Personal loans.
                </p>

                <p className="mb-4" style={{ opacity: 0.85 }}>
                  Manage your finances with ease and enjoy a seamless banking
                  experience from the comfort of your home or on the go.
                </p>

                <div>
                  <small style={{ opacity: 0.8 }}>
                    Call our consultant
                  </small>

                  <div className="fw-bold fs-5 text-danger">
                    +1 (878)-753-9922
                  </div>
                </div>

              </div>
            </Col>

          </Row>

        </div>
      </Container>

      {/* Custom Style */}
      <style>
        {`
          .trust-wrapper {
            background: linear-gradient(135deg, #0c0f2d, #1a0140);
          }
        `}
      </style>

    </section>

    {/* section  */}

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

        {/* TOP ROW */}
        <Row className="align-items-start mb-5">

          {/* LEFT SIDE */}
          <Col lg={6}>
            <h2 className="display-4 fw-semibold mb-4">
              Banking account <br /> opening system
            </h2>

            <p style={{ opacity: 0.85 }}>
              The process for opening a bank account may vary slightly
              depending on the bank and the country you are in.
              However, the general steps involved in opening a bank account.
            </p>
          </Col>

          {/* RIGHT SIDE FEATURE GRID */}
          <Col lg={6}>
            <Row className="g-3">

              {[
                "Bank securely",
                "ATM Access",
                "Online banking",
                "Move money easily",
                "Get paid early",
                "Get help in person"
              ].map((item, index) => (
                <Col md={6} key={index}>
                  <div
                    className="d-flex align-items-center p-3 rounded-3"
                    style={{ background: "#083d3a" }}
                  >
                    <FaCheckCircle className="text-danger me-3" />
                    <span>{item}</span>
                  </div>
                </Col>
              ))}

            </Row>
          </Col>

        </Row>

        {/* BOTTOM CARDS */}
        <Row className="g-4">

          <Col lg={6}>
            <div className="premium-card p-5 rounded-4 h-100">
              <h3 className="fw-semibold mb-3">
                High interest checking
              </h3>

              <p className="fw-semibold">
                A et auctor id scelerisque semper. Suspendisse ullamcorper
                quis sapien elementum dui mattis pellentesque laoreet.
              </p>

              <p style={{ opacity: 0.8 }}>
                Laculis ultrices egestas purus eget facilisis justo dignissim.
                Eget morbi condimentum lobortis in vulputate consequat.
              </p>
            </div>
          </Col>

          <Col lg={6}>
            <div className="premium-card p-5 rounded-4 h-100">
              <h3 className="fw-semibold mb-3">
                Cash rewards checking
              </h3>

              <p className="fw-semibold">
                A et auctor id scelerisque semper. Suspendisse ullamcorper
                quis sapien elementum dui mattis pellentesque laoreet.
              </p>

              <p style={{ opacity: 0.8 }}>
                Laculis ultrices egestas purus eget facilisis justo dignissim.
                Eget morbi condimentum lobortis in vulputate consequat.
              </p>
            </div>
          </Col>

        </Row>

      </Container>

      {/* Custom Styling */}
      <style>
        {`
          .premium-card {
            background: #062f2d;
            border: 1px solid rgba(255,255,255,0.15);
            transition: all 0.3s ease;
          }

          .premium-card:hover {
            transform: translateY(-6px);
            border-color: rgba(255,255,255,0.4);
            box-shadow: 0 20px 40px rgba(0,0,0,0.6);
          }
        `}
      </style>

    </section>

    {/* section */}

       <section className="py-5 bg-black text-white">
      <Container>

        <Row className="align-items-center g-5">

          {/* LEFT CONTENT */}
          <Col lg={6}>

            <h2 className="display-4 fw-semibold mb-4">
              Why you choose the <br /> Torado accounts
            </h2>

            <p className="mb-5" style={{ opacity: 0.85 }}>
              Getting a credit card typically involves a straightforward
              process that can be summarized in three simple steps:
            </p>

            {/* FEATURE 01 */}
            <div className="d-flex mb-4">
              <h2 className="me-4 fw-light" style={{ opacity: 0.7 }}>
                01
              </h2>
              <div>
                <h5 className="fw-semibold">24/7 custom support</h5>
                <p style={{ opacity: 0.8 }}>
                  Start by researching and comparing different credit card
                  options available to find the one that suits your needs.
                </p>
              </div>
            </div>

            <hr style={{ borderColor: "rgba(255,255,255,0.2)" }} />

            {/* FEATURE 02 */}
            <div className="d-flex my-4">
              <h2 className="me-4 fw-light" style={{ opacity: 0.7 }}>
                02
              </h2>
              <div>
                <h5 className="fw-semibold">Digital security</h5>
                <p style={{ opacity: 0.8 }}>
                  Once you have identified the credit card that aligns
                  with your preferences, you can proceed to the
                  application process.
                </p>
              </div>
            </div>

            <hr style={{ borderColor: "rgba(255,255,255,0.2)" }} />

            {/* FEATURE 03 */}
            <div className="d-flex my-4">
              <h2 className="me-4 fw-light" style={{ opacity: 0.7 }}>
                03
              </h2>
              <div>
                <h5 className="fw-semibold">No fees</h5>
                <p style={{ opacity: 0.8 }}>
                  After submitting your application, the credit card
                  issuer will review your application and assess your
                  creditworthiness.
                </p>
              </div>
            </div>

            {/* BUTTON */}
            <Button variant="danger" size="lg" className="mt-3 px-4">
              Get Started →
            </Button>

          </Col>

          {/* RIGHT IMAGE */}
          <Col lg={6}>
            <div className="overflow-hidden rounded-4 shadow-lg">
              <img
                src="/images/process-img-3.jpg"
                alt="Why Choose"
                className="w-100"
                style={{
                  objectFit: "cover",
                  minHeight: "500px"
                }}
              />
            </div>
          </Col>

        </Row>

      </Container>
    </section>

    {/* section 7 */}

   <section className="container-fluid bg-black text-white py-5">
                      <Container>
                        <h2 className="text-center display-5 fw-bold mb-5">
                        Top credit card questions
                        </h2>    
                      <Row className="g-4">
           <Col lg={6} md={6} xs={12}>   
        <Accordion defaultActiveKey="0" className="accordion-flush">
    
        <Accordion.Item eventKey="0" className="bg-transparent border border-secondary rounded mb-3">
          <Accordion.Header className="bg-transparent text-white">
            How does a credit card work?
          </Accordion.Header>
          <Accordion.Body className="text-muted">
            A credit card allows you to borrow funds up to a preset limit and repay later.
          </Accordion.Body>
        </Accordion.Item>
    
        <Accordion.Item eventKey="1" className="bg-transparent border border-secondary rounded mb-3">
          <Accordion.Header className="bg-transparent text-white">
            What is APR?
          </Accordion.Header>
          <Accordion.Body className="text-muted">
            APR stands for Annual Percentage Rate and represents the cost of borrowing.
          </Accordion.Body>
        </Accordion.Item>
    
        <Accordion.Item eventKey="2" className="bg-transparent border border-secondary rounded mb-3">
          <Accordion.Header className="bg-transparent text-white">
            Are there hidden charges?
          </Accordion.Header>
          <Accordion.Body className="text-muted">
            Charges depend on your card type and issuing bank terms.
          </Accordion.Body>
        </Accordion.Item>
    
        <Accordion.Item eventKey="3" className="bg-transparent border border-secondary rounded mb-3">
          <Accordion.Header className="bg-transparent text-white">
            How can I increase my limit?
          </Accordion.Header>
          <Accordion.Body className="text-muted">
            You can request a limit increase after maintaining a good repayment history.
          </Accordion.Body>
        </Accordion.Item>  
      </Accordion>   
    </Col>
      
    {/* right side  */}
    
    <Col lg={6} md={6} xs={12}>
    
      <Accordion defaultActiveKey="0" className="accordion-flush">
    
        <Accordion.Item eventKey="0" className="bg-transparent border border-secondary rounded mb-3">
          <Accordion.Header className="bg-transparent text-white">
            How do I apply for a credit card?
          </Accordion.Header>
          <Accordion.Body className="text-muted">
            You can apply online by submitting your personal and financial details.
          </Accordion.Body>
        </Accordion.Item>
    
        <Accordion.Item eventKey="1" className="bg-transparent border border-secondary rounded mb-3">
          <Accordion.Header className="bg-transparent text-white">
            What is the minimum payment?
          </Accordion.Header>
          <Accordion.Body className="text-muted">
            The minimum payment is a small percentage of your total outstanding balance.
          </Accordion.Body>
        </Accordion.Item>
    
        <Accordion.Item eventKey="2" className="bg-transparent border border-secondary rounded mb-3">
          <Accordion.Header className="bg-transparent text-white">
            Can I withdraw cash using my card?
          </Accordion.Header>
          <Accordion.Body className="text-muted">
            Yes, but cash withdrawals may attract additional charges and interest.
          </Accordion.Body>
        </Accordion.Item>
    
        <Accordion.Item eventKey="3" className="bg-transparent border border-secondary rounded mb-3">
          <Accordion.Header className="bg-transparent text-white">
            How do rewards programs work?
          </Accordion.Header>
          <Accordion.Body className="text-muted">
            You earn reward points on purchases which can be redeemed for gifts or cashback.
          </Accordion.Body>
        </Accordion.Item>   
      </Accordion>                          
     </Col>
</Row>
</Container>
</section>

<section style={{ background: "#000", padding: "80px 0" }}>
      <Container>
        <div
          style={{
            background: "linear-gradient(135deg, #1a1a1a, #2b2b2b)",
            borderRadius: "20px",
            padding: "60px",
            overflow: "hidden"
          }}
        >
          <Row className="align-items-center">


            <Col lg={6} className="text-white">
              <h1
                style={{
                  fontSize: "42px",
                  fontWeight: "600",
                  lineHeight: "1.3"
                }}
              >
                Do all your banking safely <br />
                and conveniently <br />
                through our mobile app
              </h1>

              <div
                style={{
                  marginTop: "30px",
                  fontSize: "18px",
                  color: "#ddd"
                }}
              >
                Download now:
              </div>

              <div
                style={{
                  marginTop: "20px",
                  display: "flex",
                  gap: "20px",
                  flexWrap: "wrap"
                }}
              >
                <img
                  src="/images/play-store.jpg"
                  alt="Google Play"
                  style={{ height: "55px", cursor: "pointer" }}
                />
                <img
                  src="/images/app-store.jpg"
                  alt="App Store"
                  style={{ height: "55px", cursor: "pointer" }}
                />
              </div>
            </Col>


            <Col lg={6} className="text-center mt-5 mt-lg-0">
              <img
                src="/images/app-bg-3.jpg"
                alt="Mobile App"
                style={{
                  maxWidth: "420px",
                  width: "100%"
                }}
              />
            </Col>

          </Row>
        </div>
      </Container>
    </section>

</>
)
};

export default CheckingAccount;

