import { Container, Form , Row, Col , Modal , Accordion , Button} from "react-bootstrap";
import { House, ArrowRepeat, FileText } from "react-bootstrap-icons";
import { useState } from "react";
import { PlayFill } from "react-bootstrap-icons";
import { Envelope } from "react-bootstrap-icons";


const ExploreMortgage = () => {

  const [show, setShow] = useState(false);

  const VIDEO_LINK = "https://www.youtube.com/embed/3FjT7etqxt8?autoplay=1";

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


  return (
    <>
    <section
      className="text-white position-relative"
      style={{
        background: "linear-gradient(90deg, #0f1b2d, #1b2b45)",
        padding: "120px 0",
        overflow: "hidden"
      }}
    >
      <Container>
        <Row className="align-items-center">
          
          {/* Left Side */}
          <Col lg={6}>
            <h1 className="fw-bold mb-3" style={{ fontSize: "48px" }}>
              Explore Mortgage
            </h1>

            <div className="text-light">
              <span>Home</span> |{" "}
              <span className="fw-semibold text-white">
                Explore Mortgage
              </span>
            </div>
          </Col>

          {/* Right Side */}
          <Col lg={6} className="position-relative">
            
            {/* Diagonal Image */}
            <div
              style={{
                clipPath: "polygon(15% 0, 100% 0, 85% 100%, 0% 100%)"
              }}
            >
              <img
                src="/images/br-18.jpg"
                alt="Mortgage"
                className="img-fluid"
                style={{
                  filter: "grayscale(30%)"
                }}
              />
            </div>

            {/* Floating Credit Card */}
            <div
              className="position-absolute"
              style={{
                bottom: "40px",
                left: "40px",
                width: "250px"
              }}
            >
            
            </div>

            {/* Floating Buttons */}
            <div
              className="position-absolute"
              style={{
                right: "-60px",
                top: "50%",
                transform: "translateY(-50%)"
              }}
            >
              <div
                className="bg-white text-dark fw-semibold mb-2 px-4 py-2 rounded shadow"
                style={{ cursor: "pointer" }}
              >
                Demos
              </div>

              <div
                className="bg-white text-dark fw-semibold px-4 py-2 rounded shadow"
                style={{ cursor: "pointer" }}
              >
                Docs
              </div>
            </div>

          </Col>
        </Row>
      </Container>
    </section>

       <section
      className="text-white position-relative"
      style={{
        background: "#000",
        padding: "100px 0",
        overflow: "hidden"
      }}
    >
      <Container>

        {/* Section Title */}
        <h2 className="text-center fw-bold mb-5" style={{ fontSize: "42px" }}>
          Types of mortgages
        </h2>

        <Row className="g-4">

          {/* Card 1 */}
          <Col lg={4}>
            <div
              className="p-4 h-100 position-relative"
              style={{
                background: "linear-gradient(145deg, #111, #1c1c1c)",
                border: "1px solid #2a2a2a",
                borderRadius: "20px"
              }}
            >
              <div className="mb-4">
                <House size={40} />
              </div>

              <h5 className="fw-bold mb-3">Fixed-rate mortgage</h5>

              <p className="text-secondary">
                With a fixed-rate mortgage, the interest rate remains constant
                throughout the loan term. This provides stability in monthly
                mortgage payments, making it easier to budget.
              </p>

              <div className="fw-semibold mt-4">
                Get Started →
              </div>

              <div
                className="position-absolute top-0 end-0 px-3 py-2"
                style={{
                  background: "#111",
                  borderBottomLeftRadius: "15px",
                  fontWeight: "600"
                }}
              >
                A
              </div>
            </div>
          </Col>

          {/* Card 2 */}
          <Col lg={4}>
            <div
              className="p-4 h-100 position-relative"
              style={{
                background: "linear-gradient(145deg, #111, #1c1c1c)",
                border: "1px solid #2a2a2a",
                borderRadius: "20px"
              }}
            >
              <div className="mb-4">
                <ArrowRepeat size={40} />
              </div>

              <h5 className="fw-bold mb-3">Adjustable-rate mortgage</h5>

              <p className="text-secondary">
                With a fixed-rate mortgage, the interest rate remains constant
                throughout the loan term. This provides stability in monthly
                mortgage payments, making it easier to budget.
              </p>

              <div className="fw-semibold mt-4">
                Get Started →
              </div>

              <div
                className="position-absolute top-0 end-0 px-3 py-2"
                style={{
                  background: "#111",
                  borderBottomLeftRadius: "15px",
                  fontWeight: "600"
                }}
              >
                B
              </div>
            </div>
          </Col>

          {/* Card 3 */}
          <Col lg={4}>
            <div
              className="p-4 h-100 position-relative"
              style={{
                background: "linear-gradient(145deg, #111, #1c1c1c)",
                border: "1px solid #2a2a2a",
                borderRadius: "20px"
              }}
            >
              <div className="mb-4">
                <FileText size={40} />
              </div>

              <h5 className="fw-bold mb-3">Government-backed mortgages</h5>

              <p className="text-secondary">
                With a fixed-rate mortgage, the interest rate remains constant
                throughout the loan term. This provides stability in monthly
                mortgage payments, making it easier to budget.
              </p>

              <div className="fw-semibold mt-4">
                Get Started →
              </div>

              <div
                className="position-absolute top-0 end-0 px-3 py-2"
                style={{
                  background: "#111",
                  borderBottomLeftRadius: "15px",
                  fontWeight: "600"
                }}
              >
                C
              </div>
            </div>
          </Col>

        </Row>
      </Container>

      {/* Floating Right Buttons */}
      <div
        className="position-fixed"
        style={{
          right: "20px",
          top: "40%",
          zIndex: 10
        }}
      >
        <div className="bg-white text-dark px-3 py-2 rounded mb-2 shadow fw-semibold">
          Demos
        </div>
        <div className="bg-white text-dark px-3 py-2 rounded mb-2 shadow fw-semibold">
          Docs
        </div>
        <div className="bg-white text-dark px-3 py-2 rounded shadow fw-semibold">
          Buy Now
        </div>
      </div>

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

        <section
      className="text-center text-white d-flex align-items-center"
      style={{
        background: "#e50914",
        minHeight: "260px"
      }}
    >
      <Container>
        <h2
          className="fw-bold mb-3"
          style={{
            fontSize: "48px"
          }}
        >
          Take your first step towards a new home
        </h2>

        <p
          className="fw-semibold"
          style={{
            fontSize: "18px"
          }}
        >
          Start your application
        </p>
      </Container>
    </section>

       <section
      className="text-white"
      style={{
        background: "#000",
        padding: "100px 0"
      }}
    >
      <Container>

        {/* Section Title */}
        <h2
          className="text-center fw-bold mb-5"
          style={{ fontSize: "42px" }}
        >
          What kind of mortgage is right for you
        </h2>

        <Row className="g-4">

          {/* Card 1 */}
          <Col lg={4}>
            <div
              className="h-100"
              style={{
                border: "1px solid #2a2a2a",
                borderRadius: "18px",
                overflow: "hidden",
                background: "#111"
              }}
            >
              <img
                src="/images/news-1.jpg"
                alt=""
                className="img-fluid w-100"
              />

              <div className="p-4">
                <h5 className="fw-bold mb-3">
                  Fixed-rate mortgage
                </h5>

                <p className="text-secondary">
                  Enim sodales vulputate ut turpis et habitant.
                  Non lectus feugiat sem nam eu lectus. Duis
                  sit egestas urna morbi quis egestas scelerisque
                  ullamcorper adipiscing.
                </p>
              </div>
            </div>
          </Col>

          {/* Card 2 */}
          <Col lg={4}>
            <div
              className="h-100"
              style={{
                border: "1px solid #2a2a2a",
                borderRadius: "18px",
                overflow: "hidden",
                background: "#111"
              }}
            >
              <img
                src="/images/news-2.jpg"
                alt=""
                className="img-fluid w-100"
              />

              <div className="p-4">
                <h5 className="fw-bold mb-3">
                  Variable rate mortgage
                </h5>

                <p className="text-secondary">
                  Enim sodales vulputate ut turpis et habitant.
                  Non lectus feugiat sem nam eu lectus. Duis
                  sit egestas urna morbi quis egestas scelerisque
                  ullamcorper adipiscing.
                </p>
              </div>
            </div>
          </Col>

          {/* Card 3 */}
          <Col lg={4}>
            <div
              className="h-100"
              style={{
                border: "1px solid #2a2a2a",
                borderRadius: "18px",
                overflow: "hidden",
                background: "#111"
              }}
            >
              <img
                src="/images/news-3.jpg"
                alt=""
                className="img-fluid w-100"
              />

              <div className="p-4">
                <h5 className="fw-bold mb-3">
                  Home power plan
                </h5>

                <p className="text-secondary">
                  Enim sodales vulputate ut turpis et habitant.
                  Non lectus feugiat sem nam eu lectus. Duis
                  sit egestas urna morbi quis egestas scelerisque
                  ullamcorper adipiscing.
                </p>
              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </section>

     <section
        className="text-white text-center"
        style={{
          background: "#000",
          padding: "100px 0"
        }}
      >
        <Container>
          <h2 className="fw-bold mb-5" style={{ fontSize: "42px" }}>
            Mortgage process overview
          </h2>

          <div
            className="position-relative mx-auto"
            style={{
              maxWidth: "900px",
              borderRadius: "20px",
              overflow: "hidden",
              cursor: "pointer"
            }}
            onClick={() => setShow(true)}
          >
            <img
              src="/images/video-bg.jpg"
              alt=""
              className="img-fluid w-100"
            />

            {/* Dark Overlay */}
            <div
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{ background: "rgba(0,0,0,0.35)" }}
            ></div>

            {/* Play Button */}
            <div
              className="position-absolute top-50 start-50 translate-middle"
              style={{
                width: "100px",
                height: "100px",
                background: "rgba(255,255,255,0.15)",
                borderRadius: "50%",
                backdropFilter: "blur(6px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <PlayFill size={45} color="white" />
            </div>
          </div>
        </Container>
      </section>

      {/* Modal */}
      <Modal
        show={show}
        onHide={() => setShow(false)}
        centered
        size="lg"
      >
        <Modal.Body className="p-0">
          <div className="ratio ratio-16x9">
            {show && (
              <iframe
                src={VIDEO_LINK}
                title="Mortgage Video"
                allow="autoplay; encrypted-media"
                allowFullScreen
              ></iframe>
            )}
          </div>
        </Modal.Body>
      </Modal>

         <section
      className="text-white"
      style={{
        background: "#000",
        padding: "100px 0"
      }}
    >
      <Container>

        {/* Section Title */}
        <h2
          className="text-center fw-bold mb-5"
          style={{ fontSize: "42px" }}
        >
          Mortgage FAQs
        </h2>

        <Row className="g-4">

          {/* Left Column */}
          <Col lg={6}>
            <Accordion alwaysOpen>

              <Accordion.Item eventKey="0" style={accordionStyle}>
                <Accordion.Header>
                  What is the best credit card for me?
                </Accordion.Header>
                <Accordion.Body style={{ color: "#bbb" }}>
                  Credit cards offer a convenient and widely accepted
                  method of payment for goods and services, both online
                  and in physical stores. Credit cards also offer various
                  benefits and rewards programs, such as cashback.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="1" style={accordionStyle}>
                <Accordion.Header>
                  How do I apply for a credit card?
                </Accordion.Header>
                <Accordion.Body style={{ color: "#bbb" }}>
                  You can apply online or by visiting a branch.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="2" style={accordionStyle}>
                <Accordion.Header>
                  What are the eligibility requirements for a credit card?
                </Accordion.Header>
                <Accordion.Body style={{ color: "#bbb" }}>
                  Eligibility depends on income, credit history, and bank policies.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="3" style={accordionStyle}>
                <Accordion.Header>
                  How does a credit card work?
                </Accordion.Header>
                <Accordion.Body style={{ color: "#bbb" }}>
                  A credit card allows you to borrow money up to a limit.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="4" style={accordionStyle}>
                <Accordion.Header>
                  How can I build or improve my credit?
                </Accordion.Header>
                <Accordion.Body style={{ color: "#bbb" }}>
                  Paying bills on time and maintaining low balances helps.
                </Accordion.Body>
              </Accordion.Item>

            </Accordion>
          </Col>

          {/* Right Column */}
          <Col lg={6}>
            <Accordion alwaysOpen>

              <Accordion.Item eventKey="5" style={accordionStyle}>
                <Accordion.Header>
                  What is a credit limit, and how is it determined?
                </Accordion.Header>
                <Accordion.Body style={{ color: "#bbb" }}>
                  The limit is based on your income and credit profile.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="6" style={accordionStyle}>
                <Accordion.Header>
                  What fees are associated with credit cards?
                </Accordion.Header>
                <Accordion.Body style={{ color: "#bbb" }}>
                  Fees may include annual charges, interest, and penalties.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="7" style={accordionStyle}>
                <Accordion.Header>
                  How do I dispute fraudulent charges?
                </Accordion.Header>
                <Accordion.Body style={{ color: "#bbb" }}>
                  Contact your bank immediately to file a dispute.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="8" style={accordionStyle}>
                <Accordion.Header>
                  How can I close a credit card account?
                </Accordion.Header>
                <Accordion.Body style={{ color: "#bbb" }}>
                  Request closure after clearing dues.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="9" style={accordionStyle}>
                <Accordion.Header>
                  What are consequences of closing an account?
                </Accordion.Header>
                <Accordion.Body style={{ color: "#bbb" }}>
                  It may temporarily affect your credit score.
                </Accordion.Body>
              </Accordion.Item>

            </Accordion>
          </Col>

        </Row>
      </Container>
    </section>
      
           <section
      className="text-white text-center"
      style={{
        background: "#05052d",
        padding: "100px 0",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <Container>

        {/* Small Text */}
        <p className="text-secondary mb-2">
          We welcome you to join us
        </p>

        {/* Main Heading */}
        <h2 className="fw-bold mb-4" style={{ fontSize: "42px" }}>
          Start your journey
        </h2>

        {/* Email + Button */}
        <Row className="justify-content-center">
          <Col lg={6}>
            <div className="d-flex gap-3">

              <div className="position-relative flex-grow-1">
                <Envelope
                  className="position-absolute"
                  style={{
                    left: "15px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#888"
                  }}
                />

                <Form.Control
                  type="email"
                  placeholder="Enter email address"
                  className="bg-transparent text-white"
                  style={{
                    paddingLeft: "45px",
                    height: "50px",
                    border: "1px solid #2a2a4a",
                    borderRadius: "8px"
                  }}
                />
              </div>

              <Button
                style={{
                  background: "#e50914",
                  border: "none",
                  padding: "0 25px",
                  height: "50px",
                  borderRadius: "8px",
                  fontWeight: "600"
                }}
              >
                Subscribe Now →
              </Button>

            </div>
          </Col>
        </Row>

      </Container>
    </section>

    </>
  );
};
const accordionStyle = {
  background: "#111",
  border: "1px solid #2a2a2a",
  borderRadius: "10px",
  marginBottom: "12px",
  overflow: "hidden"
};
export default ExploreMortgage;
