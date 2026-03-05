import PageHeader from "../PageHeader";
import {Link } from "react-router-dom";
import { FaCalendarAlt , FaHome , FaCalculator} from "react-icons/fa";
import { useState } from "react";
import { Container, Row, Col, Form, Button , Accordion} from "react-bootstrap";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip , Legend);


const PaymentCalculator = () => {

    const [loanAmount, setLoanAmount] = useState(100000);
  const [interestRate, setInterestRate] = useState(4);
  const [term, setTerm] = useState(10);
  const [downPayment, setDownPayment] = useState(10000);

  const [result, setResult] = useState(null);

  const calculateMortgage = () => {
    const principal = loanAmount - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = term * 12;

    const monthlyPayment =
      (principal * monthlyRate) /
      (1 - Math.pow(1 + monthlyRate, -totalPayments));

    const insurance = 100; // fixed example
    const tax = 75; // fixed example

    setResult({
      total: monthlyPayment + insurance + tax,
      principalInterest: monthlyPayment,
      insurance,
      tax
    });
  };

  const clearFields = () => {
    setLoanAmount("");
    setInterestRate("");
    setTerm("");
    setDownPayment("");
    setResult(null);
  };

  const chartData = result
    ? {
        labels: [
          "Principal & Interest",
          "Insurance",
          "Property Tax"
        ],
        datasets: [
          {
            data: [
              result.principalInterest,
              result.insurance,
              result.tax
            ],
            backgroundColor: [
              "#b6b8ff",
              "#f2c6a0",
              "#9be7e7"
            ],
            borderWidth: 0
          }
        ]
      }
    : null;

    return(
            <>
                <PageHeader title="Mortgage payment calculator" breadcrumb="Mortgage payment calculator"/>

                {/* section 1 */}
                <section className="bg-black text-white py-5">
      <Container>
        <Row className="mb-5">
          <Col lg={6}>
            <h2 className="display-5 fw-bold">
              Mortgage payment calculator
            </h2>

            <p className="text-secondary mt-3">
              Mortgage payment calculators take into account factors
              such as loan amount, interest rate, loan term, and other
              variables to provide an approximation of the monthly
              payment amount. Here’s an overview of how mortgage
              payment calculators work and their benefits.
            </p>
          </Col>
        </Row>

        <Row className="g-4">

          {/* Card 1 */}
          <Col lg={4}>
            <div className="p-4 rounded-4 border border-secondary position-relative h-100 bg-dark">

              <div className="position-absolute top-0 end-0 m-3 text-secondary fs-5">
                01
              </div>

              <FaCalendarAlt size={45} className="mb-4 text-light" />

              <h4 className="fw-semibold mb-4">
                Monthly payment calculator
              </h4>

              <Link
                to="/open-account"
                className="text-white text-decoration-none fw-semibold"
              >
                Get Started →
              </Link>
            </div>
          </Col>

          {/* Card 2 */}
          <Col lg={4}>
            <div className="p-4 rounded-4 border border-secondary position-relative h-100 bg-dark">

              <div className="position-absolute top-0 end-0 m-3 text-secondary fs-5">
                02
              </div>

              <FaHome size={45} className="mb-4 text-light" />

              <h4 className="fw-semibold mb-4">
                Home affordability calculator
              </h4>

              <Link
                to="/open-account"
                className="text-white text-decoration-none fw-semibold"
              >
                Get Started →
              </Link>
            </div>
          </Col>

          {/* Card 3 */}
          <Col lg={4}>
            <div className="p-4 rounded-4 border border-secondary position-relative h-100 bg-dark">

              <div className="position-absolute top-0 end-0 m-3 text-secondary fs-5">
                03
              </div>

              <FaCalculator size={45} className="mb-4 text-light" />

              <h4 className="fw-semibold mb-4">
                Loan amount calculator
              </h4>

              <Link
                to="/open-account"
                className="text-white text-decoration-none fw-semibold"
              >
                Get Started →
              </Link>
            </div>
          </Col>

        </Row>
      </Container>
    </section>

        {/* section 2 chart section */}
         <section className="bg-black text-white py-5">
      <Container>
        <h2 className="text-center mb-5">
          Monthly mortgage payment calculator
        </h2>

        <Row className="g-5">

          {/* LEFT SIDE FORM */}
          <Col lg={5}>
            <div className="p-4 rounded-4 border border-secondary bg-dark">

              <h5 className="mb-4">Mortgage calculator</h5>

              <Form>

                <Form.Group className="mb-3">
                  <Form.Label>Loan amount</Form.Label>
                  <Form.Control
                    type="number"
                    value={loanAmount}
                    onChange={(e) =>
                      setLoanAmount(Number(e.target.value))
                    }
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Interest rate (%)</Form.Label>
                  <Form.Select
                    value={interestRate}
                    onChange={(e) =>
                      setInterestRate(Number(e.target.value))
                    }
                  >
                    <option value="3">3%</option>
                    <option value="4">4%</option>
                    <option value="5">5%</option>
                    <option value="6">6%</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Term (years)</Form.Label>
                  <Form.Select
                    value={term}
                    onChange={(e) =>
                      setTerm(Number(e.target.value))
                    }
                  >
                    <option value="10">10 years</option>
                    <option value="15">15 years</option>
                    <option value="20">20 years</option>
                    <option value="30">30 years</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Down payment</Form.Label>
                  <Form.Control
                    type="number"
                    value={downPayment}
                    onChange={(e) =>
                      setDownPayment(Number(e.target.value))
                    }
                  />
                </Form.Group>

                <Button
                  variant="primary"
                  className="me-3"
                  onClick={calculateMortgage}
                >
                  Get My Results
                </Button>

                <Button
                  variant="link"
                  className="text-white"
                  onClick={clearFields}
                >
                  Clear all fields
                </Button>

              </Form>
            </div>
          </Col>

          {/* RIGHT SIDE CHART */}
          <Col lg={7}>
            {result && (
              <>
                <h5 className="text-center mb-4">
                  Monthly payment calculator
                </h5>

                <div style={{ width: "350px", margin: "0 auto" }}>
                  <Doughnut data={chartData} />
                </div>

                <div className="mt-4 text-center">
                  <h3>
                    Total monthly payment: $
                    {result.total.toFixed(2)}
                  </h3>
                </div>

                <div className="mt-4">

                  <p>
                    Principal & Interest: $
                    {result.principalInterest.toFixed(2)}
                  </p>

                  <p>
                    Insurance: $
                    {result.insurance.toFixed(2)}
                  </p>

                  <p>
                    Property Tax: $
                    {result.tax.toFixed(2)}
                  </p>

                </div>
              </>
            )}
          </Col>

        </Row>
      </Container>


            {/* section 3 */}
    </section>
    <section
      className="text-white py-5"
      style={{
        background:
          "linear-gradient(135deg, #3b3b3b 0%, #2a2a2a 50%, #1e1e1e 100%)",
      }}
    >
      <Container>
        <Row className="align-items-center g-5">

          {/* Left Image */}
          <Col lg={5}>
            <img
              src="/images/step-img-2.jpg"
              alt="Mortgage"
              className="img-fluid"
              style={{
                borderRadius: "18px",
                boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
              }}
            />
          </Col>

          {/* Right Content */}
          <Col lg={7}>
            <h2 className="fw-bold mb-4" style={{ fontSize: "38px" }}>
              Benefit of mortgage payment calculators
            </h2>

            {/* Card 1 */}
            <div
              className="d-flex align-items-start gap-4 p-4 mb-4"
              style={{
                background: "linear-gradient(135deg, #062f30, #041f20)",
                borderRadius: "16px",
                border: "1px solid rgba(0,255,200,0.15)",
              }}
            >
              <div
                className="d-flex align-items-center justify-content-center fw-bold"
                style={{
                  width: "55px",
                  height: "55px",
                  borderRadius: "50%",
                  border: "2px solid red",
                  color: "red",
                  boxShadow: "0 0 15px rgba(255,0,0,0.4)",
                }}
              >
                01
              </div>

              <div>
                <strong>Affordability Assessment:</strong> Mortgage payment
                calculators allow borrowers to assess financial capability and
                determine affordability of a specific loan.
              </div>
            </div>

            {/* Card 2 */}
            <div
              className="d-flex align-items-start gap-4 p-4 mb-4"
              style={{
                background: "linear-gradient(135deg, #062f30, #041f20)",
                borderRadius: "16px",
                border: "1px solid rgba(0,255,200,0.15)",
              }}
            >
              <div
                className="d-flex align-items-center justify-content-center fw-bold"
                style={{
                  width: "55px",
                  height: "55px",
                  borderRadius: "50%",
                  border: "2px solid red",
                  color: "red",
                  boxShadow: "0 0 15px rgba(255,0,0,0.4)",
                }}
              >
                02
              </div>

              <div>
                <strong>Comparison Tool:</strong> Compare different loan
                scenarios by adjusting interest rate and terms to evaluate
                monthly payments.
              </div>
            </div>

            {/* Card 3 */}
            <div
              className="d-flex align-items-start gap-4 p-4"
              style={{
                background: "linear-gradient(135deg, #062f30, #041f20)",
                borderRadius: "16px",
                border: "1px solid rgba(0,255,200,0.15)",
              }}
            >
              <div
                className="d-flex align-items-center justify-content-center fw-bold"
                style={{
                  width: "55px",
                  height: "55px",
                  borderRadius: "50%",
                  border: "2px solid red",
                  color: "red",
                  boxShadow: "0 0 15px rgba(255,0,0,0.4)",
                }}
              >
                03
              </div>

              <div>
                <strong>Budget Planning:</strong> Provides an estimate of
                monthly payment so borrowers can better plan housing expenses.
              </div>
            </div>

          </Col>
        </Row>
      </Container>
    </section>

    {/* section 4 */}
                <section className="bg-black text-white py-5">
      <Container>

        {/* Title */}
        <h2 className="text-center fw-bold mb-5" style={{ fontSize: "42px" }}>
          Mortgage Calculator FAQs
        </h2>

        <Row className="g-4">

          {/* Left Column */}
          <Col lg={6}>
            <Accordion flush>

              <Accordion.Item
                eventKey="0"
                className="bg-black border border-secondary rounded-3 mb-3"
              >
                <Accordion.Header>
                  What is the best credit card for me?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  Credit cards offer a convenient and widely accepted method
                  of payment for goods and services, both online and in
                  physical stores. Credit cards also offer various benefits
                  and rewards programs, such as cashback.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="1"
                className="bg-black border border-secondary rounded-3 mb-3"
              >
                <Accordion.Header>
                  How do I apply for a credit card?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  You can apply online by filling out the application form
                  with your personal and financial details.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="2"
                className="bg-black border border-secondary rounded-3 mb-3"
              >
                <Accordion.Header>
                  What are the eligibility requirements?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  Eligibility depends on income, credit history, and age
                  requirements.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="3"
                className="bg-black border border-secondary rounded-3 mb-3"
              >
                <Accordion.Header>
                  How does a credit card work?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  A credit card allows you to borrow money up to a set limit
                  and repay it monthly.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="4"
                className="bg-black border border-secondary rounded-3"
              >
                <Accordion.Header>
                  How can I build or improve my credit?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  Make payments on time and keep your credit utilization low.
                </Accordion.Body>
              </Accordion.Item>

            </Accordion>
          </Col>

          {/* Right Column */}
          <Col lg={6}>
            <Accordion flush>

              <Accordion.Item
                eventKey="5"
                className="bg-black border border-secondary rounded-3 mb-3"
              >
                <Accordion.Header>
                  What is a credit limit?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  A credit limit is the maximum amount you can borrow on
                  your credit card.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="6"
                className="bg-black border border-secondary rounded-3 mb-3"
              >
                <Accordion.Header>
                  What fees are associated?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  Fees may include annual fees, late payment fees, and
                  interest charges.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="7"
                className="bg-black border border-secondary rounded-3 mb-3"
              >
                <Accordion.Header>
                  How do I dispute fraudulent charges?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  Contact customer support immediately to report fraudulent
                  transactions.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="8"
                className="bg-black border border-secondary rounded-3 mb-3"
              >
                <Accordion.Header>
                  How can I close my account?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  Pay off your balance and contact your bank to close the
                  account.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="9"
                className="bg-black border border-secondary rounded-3"
              >
                <Accordion.Header>
                  What are the consequences of closing?
                </Accordion.Header>
                <Accordion.Body className="text-secondary">
                  Closing a card may affect your credit score.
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

export default PaymentCalculator;