import React from "react";
import PageHeader from "../component/PageHeader";
import { Container, Row , Col , Button , Form } from "react-bootstrap" 
import { FaCoins, FaExchangeAlt, FaExclamationTriangle, FaPercentage } from "react-icons/fa";
import { FaShieldAlt, FaWallet, FaUniversity, FaMobileAlt } from "react-icons/fa";

const CreditCardDetails = () => {


        return (
            <>
                      <PageHeader 
                        title="Credit Card Details" 
                        breadcrumb="Credit Card Details"
                      />

              {/* section - 1 */}
                   <section className="container-fluid bg-black text-white py-5">
      <Container className="py-5">
        <Row className="align-items-center g-5">

          <Col lg={5} md={12}>
            <h6 className="fw-semibold mb-3">Cash back card</h6>

              <div className="mb-3">
              <img
                src="/images/card-6.jpg"
                alt="Credit Card"
                className="img-fluid rounded-4 shadow-lg"
              />
            </div>
  

            <div className="d-flex align-items-center mt-3">
              <span className="text-warning me-2">★★★★★</span>
              <small className="text-muted">(4.9) 258 Reviews</small>
            </div>
          </Col>

          <Col lg={7} md={12}>
            <h1 className="display-4 fw-bold mb-4">
              Earn up to 5% cash back
            </h1>

            <p className="text-white lh-lg mb-4">
              As you make purchases using your cash back credit card, the cash
              back rewards accumulate based on the percentage offered. For
              example, if you spend $100 on eligible purchases and the cash
              back rate is 1%, you would earn $1 in cash back rewards.
            </p>

            <div className="d-flex align-items-center gap-4 flex-wrap mb-4">
              <Button variant="danger" className="px-4 py-2">
                Apply Now →
              </Button>

              <div className="d-flex flex-column">
                <small className="text-white">Call our consultant</small>
                <span className="fw-bold fs-5">+1 (878)-753-9922</span>
              </div>
            </div>

            <div className="d-flex justify-content-between flex-wrap mt-4 pt-3 border-top border-secondary">
              <div className="mb-2 me-4">
                <span className="fw-semibold">Annual Fee:</span> $100
              </div>
              <div className="mb-2 me-4">
                <span className="fw-semibold">Purchase Rate:</span> 9.99%
              </div>
              <div className="mb-2">
                Get a decision in as little as 60 seconds.
              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </section>

    {/* section 2 */}
   
  
    <section className="container-fluid bg-black text-white py-5">
      <Container className="py-5">

        <h2 className="display-5 fw-semibold mb-5">Additional Benefits</h2>

        <Row className="g-4">

          <Col lg={3} md={6} xs={12}>
            <div
              className="h-100 p-4 rounded-4"
              style={{
                background: "linear-gradient(145deg, #111111, #1a1a1a)",
                border: "1px solid rgba(255,255,255,0.08)",
                transition: "all 0.3s ease"
              }}
            >
              <div
                className="mb-4"
                style={{ fontSize: "40px", color: "white", opacity: 0.9 }}
              >
                <FaCoins />
              </div>
              <h5 className="fw-semibold mb-3">More cash back</h5>
              <p className="text-white mb-0">
                Potenti dui auctor volutpat sodales molestie ac vel. Lacus
                commodo vestibulum tellus blandit enim lectus viverra.
                Augue turpis lacus in molestie.
              </p>
            </div>
          </Col>

          <Col lg={3} md={6} xs={12}>
            <div
              className="h-100 p-4 rounded-4"
              style={{
                background: "linear-gradient(145deg, #111111, #1a1a1a)",
                border: "1px solid rgba(255,255,255,0.08)"
              }}
            >
              <div
                className="mb-4"
                style={{ fontSize: "40px", color: "white", opacity: 0.9 }}
              >
                <FaExchangeAlt />
              </div>
              <h5 className="fw-semibold mb-3">Pay over time</h5>
              <p className="text-white mb-0">
                Est congue lectus pellentesque sagittis penatibus egestas arcu
                amet. Blandit ut quisque odio libero facilisi mattis vestibulum.
              </p>
            </div>
          </Col>

          <Col lg={3} md={6} xs={12}>
            <div
              className="h-100 p-4 rounded-4"
              style={{
                background: "linear-gradient(145deg, #111111, #1a1a1a)",
                border: "1px solid rgba(255,255,255,0.08)"
              }}
            >
              <div
                className="mb-4"
                style={{ fontSize: "40px", color: "white", opacity: 0.9 }}
              >
                <FaExclamationTriangle />
              </div>
              <h5 className="fw-semibold mb-3">Automatic alerts</h5>
              <p className="text-white mb-0">
                Potenti dui auctor volutpat sodales molestie ac vel. Lacus
                commodo vestibulum tellus blandit enim lectus viverra.
              </p>
            </div>
          </Col>

          <Col lg={3} md={6} xs={12}>
            <div
              className="h-100 p-4 rounded-4"
              style={{
                background: "linear-gradient(145deg, #111111, #1a1a1a)",
                border: "1px solid rgba(255,255,255,0.08)"
              }}
            >
              <div
                className="mb-4"
                style={{ fontSize: "40px", color: "white", opacity: 0.9 }}
              >
                <FaPercentage />
              </div>
              <h5 className="fw-semibold mb-3">Low APR offer</h5>
              <p className="text-white mb-0">
                Potenti dui auctor volutpat sodales molestie ac vel. Lacus
                commodo vestibulum tellus blandit enim lectus viverra.
              </p>
            </div>
          </Col>

        </Row>
      </Container>
    </section>

    {/* section 3 */}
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

              
{/* section 4 */}
<section className="container-fluid bg-black text-white py-5">
      <Container className="py-5">

        <h2 className="text-center display-5 fw-semibold mb-5">
          Security & Features
        </h2>

        <Row className="g-4">

          <Col lg={6} md={12}>
            <div
              className="d-flex p-4 rounded-4 h-100"
              style={{
                border: "1px solid rgba(255,255,255,0.15)",
                backgroundColor: "#0d0d0d"
              }}
            >
              <div className="me-4 fs-1">
                <FaShieldAlt />
              </div>
              <div>
                <h4 className="fw-semibold mb-2">Stay protected</h4>
                <p className="text-muted mb-0">
                  Potenti dui auctor volutpat sodales molestie ac vel.
                  Lacus commodo vestibulum tellus blandit enim lectus
                  viverra. Augue turpis lacus in molestie.
                </p>
              </div>
            </div>
          </Col>

          <Col lg={6} md={12}>
            <div
              className="d-flex p-4 rounded-4 h-100"
              style={{
                border: "1px solid rgba(255,255,255,0.15)",
                backgroundColor: "#0d0d0d"
              }}
            >
              <div className="me-4 fs-1">
                <FaWallet />
              </div>
              <div>
                <h4 className="fw-semibold mb-2">Spend Instantly</h4>
                <p className="text-muted mb-0">
                  Potenti dui auctor volutpat sodales molestie ac vel.
                  Lacus commodo vestibulum tellus blandit enim lectus
                  viverra. Augue turpis lacus in molestie.
                </p>
              </div>
            </div>
          </Col>

          <Col lg={6} md={12}>
            <div
              className="d-flex p-4 rounded-4 h-100"
              style={{
                border: "1px solid rgba(255,255,255,0.15)",
                backgroundColor: "#0d0d0d"
              }}
            >
              <div className="me-4 fs-1">
                <FaUniversity />
              </div>
              <div>
                <h4 className="fw-semibold mb-2">Online mobile banking</h4>
                <p className="text-muted mb-0">
                  Potenti dui auctor volutpat sodales molestie ac vel.
                  Lacus commodo vestibulum tellus blandit enim lectus
                  viverra. Augue turpis lacus in molestie.
                </p>
              </div>
            </div>
          </Col>

          <Col lg={6} md={12}>
            <div
              className="d-flex p-4 rounded-4 h-100"
              style={{
                border: "1px solid rgba(255,255,255,0.15)",
                backgroundColor: "#0d0d0d"
              }}
            >
              <div className="me-4 fs-1">
                <FaMobileAlt />
              </div>
              <div>
                <h4 className="fw-semibold mb-2">Digital wallet technology</h4>
                <p className="text-muted mb-0">
                  Potenti dui auctor volutpat sodales molestie ac vel.
                  Lacus commodo vestibulum tellus blandit enim lectus
                  viverra. Augue turpis lacus in molestie.
                </p>
              </div>
            </div>
          </Col>

        </Row>

        <div className="text-center mt-5">
          <Button
            variant="danger"
            className="px-5 py-2"
            style={{ borderRadius: "8px" }}
          >
            Apply Now →
          </Button>
        </div>

      </Container>
    </section>

{/* section */}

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


            </>
        )
};

export default CreditCardDetails;