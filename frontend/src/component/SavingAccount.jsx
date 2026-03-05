import React  from "react";
import "../component/PageHeader.css"; 
import { useState } from "react";
import { Container, Row, Col, Button, Form } from "react-bootstrap";

const SavingAccount = () => {

    const APY = 0.04;

     const [initial, setInitial] = useState(1000);
  const [monthly, setMonthly] = useState(100);
  const [months, setMonths] = useState(12);
  const [result, setResult] = useState(null);

  const calculateSavings = () => {
    const r = APY / 12;
    const n = months;

    const futureValue =
      initial * Math.pow(1 + r, n) +
      monthly * ((Math.pow(1 + r, n) - 1) / r);

    setResult(futureValue.toFixed(2));
  };

    return(
        <>
            <section className="page-header">
      <div className="page-header-container">  
        <div className="page-header-content">
          <h1>Saving Account</h1>
          <p>
            Home  |  Saving Account
          </p>
        </div>
        <div className="page-header-image">
          <img src="/images/br-14.jpg" alt="Header Background"/>
    </div>
      </div>
    </section>

    {/* section 1  */}
         <section className="py-5 bg-black text-white">
      <Container>

        {/* TOP HEADER */}
        <Row className="align-items-center mb-5">
          <Col lg={8}>
            <h2 className="display-5 fw-semibold">
              Grow your savings, earn interest <br />
              and invest in tomorrow.
            </h2>
          </Col>

          <Col lg={4} className="text-lg-end">
            <div
              className="py-3 px-4 rounded-3 d-inline-block"
              style={{
                border: "1px solid rgba(255,255,255,0.3)"
              }}
            >
              <h3 className="mb-0">4.00% APY</h3>
            </div>
          </Col>
        </Row>

        {/* MAIN BOX */}
        <Row className="p-5 rounded-4"
          style={{
            border: "1px solid rgba(255,255,255,0.2)"
          }}
        >

          {/* LEFT FEATURES */}
          <Col lg={6} className="mb-4 mb-lg-0">

            <h3 className="mb-4">Features</h3>

            <ul className="list-unstyled mb-4">
              <li className="mb-3">✔ No monthly fees, no minimums</li>
              <li className="mb-3">✔ 24/7 superior customer service</li>
              <li className="mb-3">✔ Easy access to your money</li>
              <li className="mb-3">✔ Free ATM card upon request</li>
              <li className="mb-3">✔ $100 minimum balance to open account</li>
            </ul>

            <Button variant="danger">Open An Account</Button>

          </Col>

          {/* RIGHT CALCULATOR */}
          <Col lg={6}>
            <h3 className="mb-4">Saving calculator</h3>

            <Form>

              <Form.Group className="mb-3">
                <Form.Label>Initial deposit</Form.Label>
                <Form.Control
                  type="number"
                  value={initial}
                  onChange={(e) => setInitial(Number(e.target.value))}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Recurring monthly deposit</Form.Label>
                <Form.Control
                  type="number"
                  value={monthly}
                  onChange={(e) => setMonthly(Number(e.target.value))}
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Save for</Form.Label>
                <Form.Select
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                >
                  <option value={12}>12 months</option>
                  <option value={24}>24 months</option>
                  <option value={36}>36 months</option>
                  <option value={60}>60 months</option>
                </Form.Select>
              </Form.Group>

              <div className="d-flex gap-3">
                <Button variant="primary" onClick={calculateSavings}>
                  Calculate
                </Button>

                {result && (
                  <div
                    className="px-4 py-2 rounded-3"
                    style={{
                      border: "1px solid rgba(255,255,255,0.3)"
                    }}
                  >
                    ${result}
                  </div>
                )}
              </div>

            </Form>
          </Col>

        </Row>

      </Container>
    </section>


    </>
    )
};

export default SavingAccount;