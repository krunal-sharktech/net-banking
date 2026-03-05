import PageHeader from "../PageHeader";
import { Link } from "react-router-dom";
import { Container , Row , Col , Accordion} from "react-bootstrap";
import { FaHandHoldingUsd, FaChartLine, FaCalendarAlt, FaHome, FaFileInvoiceDollar, FaHandshake } from "react-icons/fa";

const MortgageOffers = () => {

     const items = [
    {
      letter: "A",
      icon: <FaHandHoldingUsd size={26} />,
      title: "Loan amount",
      text: "The mortgage offer specifies the approved loan amount, which is the maximum amount the lender is willing to lend to the borrower. This is based on factors such as the borrower’s income."
    },
    {
      letter: "B",
      icon: <FaChartLine size={26} />,
      title: "Interest rate",
      text: "The mortgage offer specifies the interest rate applied to the loan. This may be fixed or variable and affects the overall repayment cost of the mortgage."
    },
    {
      letter: "C",
      icon: <FaCalendarAlt size={26} />,
      title: "Loan term",
      text: "The loan term outlines the duration over which the mortgage must be repaid. Common terms include 15, 20, or 30 years."
    },
    {
      letter: "D",
      icon: <FaHome size={26} />,
      title: "Down payment",
      text: "The down payment represents the upfront payment made by the borrower. A higher down payment can reduce monthly payments and interest costs."
    },
    {
      letter: "E",
      icon: <FaFileInvoiceDollar size={26} />,
      title: "Fees & charges",
      text: "Mortgage offers may include additional fees such as origination fees, processing charges, and insurance costs."
    },
    {
      letter: "F",
      icon: <FaHandshake size={26} />,
      title: "Terms & conditions",
      text: "The offer includes specific terms and legal conditions agreed upon between lender and borrower."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Apply for a mortgage:",
      text: "Mortgage payment calculators Enim sodales vulputate eu turpis et habitant. Non lectus feugiat sem nam eu lectus. Dui sit egestas urna morbi quis egestas scelerisque ullamcorper adipiscing."
    },
    {
      number: "02",
      title: "Get your mortgage funded:",
      text: "Mortgage payment calculators Enim sodales vulputate eu turpis et habitant. Non lectus feugiat sem nam eu lectus. Dui sit egestas urna morbi quis egestas scelerisque ullamcorper adipiscing."
    },
    {
      number: "03",
      title: "Make your payment from a Torado account:",
      text: "Mortgage payment calculators Enim sodales vulputate eu turpis et habitant. Non lectus feugiat sem nam eu lectus. Dui sit egestas urna morbi quis egestas scelerisque ullamcorper adipiscing."
    },
    {
      number: "04",
      title: "Enjoy your cash back:",
      text: "Mortgage payment calculators Enim sodales vulputate eu turpis et habitant. Non lectus feugiat sem nam eu lectus. Dui sit egestas urna morbi quis egestas scelerisque ullamcorper adipiscing."
    }
  ];




    return(
        <>
            <PageHeader title = "Mortgage Offers" breadcrumb = "Mortgage Offers" />

            {/* section 1 */}
              <section className="bg-black text-white py-5">
      <Container>

        {/* Top Heading Row */}
        <Row className="mb-5">
          <Col lg={6}>
            <h2 className="fw-bold" style={{ fontSize: "48px" }}>
              Special mortgage offers
            </h2>
          </Col>

          <Col lg={6}>
            <p className="text-secondary" style={{ fontSize: "16px", lineHeight: "28px" }}>
              Mortgage offers refer to the specific terms and conditions
              presented by lenders to borrowers for obtaining a mortgage loan.
              These offers outline the key details of the loan, including the
              loan amount, interest rate, loan term, and any associated fees
              or requirements.
            </p>
          </Col>
        </Row>

        {/* Cards Row */}
        <Row className="g-4">

          {/* Card 1 */}
          <Col lg={6}>
            <div
              className="p-4 rounded-4 h-100"
              style={{
                background: "linear-gradient(135deg, #3a2b22, #2b2b2b)",
                border: "1px solid #2f2f2f"
              }}
            >
              <h4 className="fw-semibold mb-3">
                Limited time offer
              </h4>

              <p className="fw-semibold">
                Get up to $1,000 and 20,000 points, only with an Torado mortgage.
              </p>

              <p className="text-secondary">
                Mortgage offers refer to the specific terms and conditions
                presented by lenders to borrowers for obtaining a mortgage loan.
              </p>

              <div className="d-flex justify-content-between align-items-center mt-4">
                <Link
                  to="/open-account"
                  className="text-white fw-semibold text-decoration-none"
                >
                  Get started →
                </Link>

                <span className="text-secondary">
                  Offer available until December 31th, 2025
                </span>
              </div>
            </div>
          </Col>

          {/* Card 2 */}
          <Col lg={6}>
            <div
              className="p-4 rounded-4 h-100"
              style={{
                background: "linear-gradient(135deg, #1f2433, #2a2f44)",
                border: "1px solid #2f2f2f"
              }}
            >
              <h4 className="fw-semibold mb-3">
                Limited switch offer
              </h4>

              <p className="fw-semibold">
                Get up to $1,500 and 50,000 points, only with an Torado mortgage.
              </p>

              <p className="text-secondary">
                After submitting your application, the credit card issuer
                will review your application and assess your creditworthiness.
              </p>

              <div className="d-flex justify-content-between align-items-center mt-4">
                <Link
                  to="/open-account"
                  className="text-white fw-semibold text-decoration-none"
                >
                  Get started →
                </Link>

                <span className="text-secondary">
                  Offer available until December 31th, 2025
                </span>
              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </section>

    {/* section 2 */}
     <section className="bg-black text-white py-5">
      <Container>

        {/* Section Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ fontSize: "48px" }}>
            Here are some elements commonly found in mortgage offers
          </h2>
        </div>

        {/* Cards Grid */}
        <Row className="g-4">
          {items.map((item, index) => (
            <Col lg={4} md={6} key={index}>
              <div
                className="p-4 rounded-4 h-100 position-relative"
                style={{
                  background: "linear-gradient(135deg, #2c2c2c, #3a3a3a)",
                  border: "1px solid #2f2f2f"
                }}
              >

                {/* Alphabet Letter */}
                <div
                  style={{
                    position: "absolute",
                    top: "20px",
                    right: "20px",
                    fontSize: "40px",
                    fontWeight: "600",
                    color: "#8a8a8a"
                  }}
                >
                  {item.letter}
                </div>

                {/* Icon Circle */}
                <div
                  className="d-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "50%",
                    background: "#f1f1f1",
                    color: "#000"
                  }}
                >
                  {item.icon}
                </div>

                {/* Title */}
                <h5 className="fw-semibold mb-3">
                  {item.title}
                </h5>

                {/* Description */}
                <p className="text-secondary" style={{ lineHeight: "26px" }}>
                  {item.text}
                </p>

              </div>
            </Col>
          ))}
        </Row>

      </Container>
    </section>

    {/* section 3 */}
          <section
      className="py-5 text-white"
      style={{
        background: "linear-gradient(90deg, #2c2c2c, #3a3a3a)"
      }}
    >
      <Container>

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ fontSize: "48px" }}>
            How to get your cash back
          </h2>
        </div>

        {/* Steps Grid */}
        <Row className="g-4">
          {steps.map((step, index) => (
            <Col lg={6} key={index}>
              <div
                className="p-4 rounded-4 h-100 d-flex align-items-start"
                style={{
                  background: "#052f30",
                  border: "1px solid rgba(255,255,255,0.08)"
                }}
              >

                {/* Step Circle */}
                <div
                  className="d-flex align-items-center justify-content-center me-4"
                  style={{
                    minWidth: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    border: "2px solid red",
                    color: "white",
                    fontWeight: "600",
                    fontSize: "18px"
                  }}
                >
                  {step.number}
                </div>

                {/* Text Content */}
                <div>
                  <h6 className="fw-bold mb-2">
                    {step.title}
                  </h6>
                  <p className="mb-0 text-light" style={{ lineHeight: "26px" }}>
                    {step.text}
                  </p>
                </div>

              </div>
            </Col>
          ))}
        </Row>

      </Container>
    </section>

    {/* section 4 */}
    <section className="bg-black text-white py-5">
      <Container>

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ fontSize: "48px" }}>
            Mortgage offers FAQs
          </h2>
        </div>

        <Row className="g-4">

          {/* Left Column */}
          <Col lg={6}>
            <Accordion flush>

              <Accordion.Item
                eventKey="0"
                style={{
                  background: "transparent",
                  border: "1px solid #2a2a2a",
                  borderRadius: "8px",
                  marginBottom: "15px"
                }}
              >
                <Accordion.Header>
                  What is the best credit card for me?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  The best credit card depends on your spending habits,
                  income, and financial goals.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="1"
                style={{
                  background: "transparent",
                  border: "1px solid #2a2a2a",
                  borderRadius: "8px",
                  marginBottom: "15px"
                }}
              >
                <Accordion.Header>
                  How do I apply for a credit card?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  You can apply online by submitting your personal and
                  financial information.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="2"
                style={{
                  background: "transparent",
                  border: "1px solid #2a2a2a",
                  borderRadius: "8px",
                  marginBottom: "15px"
                }}
              >
                <Accordion.Header>
                  What are the eligibility requirements?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  Eligibility depends on credit score, income, and residency.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="3"
                style={{
                  background: "transparent",
                  border: "1px solid #2a2a2a",
                  borderRadius: "8px",
                  marginBottom: "15px"
                }}
              >
                <Accordion.Header>
                  How does a credit card work?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  A credit card allows you to borrow funds up to a set limit
                  and repay monthly.
                </Accordion.Body>
              </Accordion.Item>

            </Accordion>
          </Col>

          {/* Right Column */}
          <Col lg={6}>
            <Accordion flush>

              <Accordion.Item
                eventKey="4"
                style={{
                  background: "transparent",
                  border: "1px solid #2a2a2a",
                  borderRadius: "8px",
                  marginBottom: "15px"
                }}
              >
                <Accordion.Header>
                  What is a credit limit?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  A credit limit is the maximum amount you can borrow.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="5"
                style={{
                  background: "transparent",
                  border: "1px solid #2a2a2a",
                  borderRadius: "8px",
                  marginBottom: "15px"
                }}
              >
                <Accordion.Header>
                  What fees are associated?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  Fees may include annual fees, late payment fees,
                  and interest charges.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="6"
                style={{
                  background: "transparent",
                  border: "1px solid #2a2a2a",
                  borderRadius: "8px",
                  marginBottom: "15px"
                }}
              >
                <Accordion.Header>
                  How can I track expenses?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  You can track expenses via online banking or mobile apps.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="7"
                style={{
                  background: "transparent",
                  border: "1px solid #2a2a2a",
                  borderRadius: "8px",
                  marginBottom: "15px"
                }}
              >
                <Accordion.Header>
                  What happens if I close my account?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  Closing an account may impact your credit score.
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

export default MortgageOffers;
