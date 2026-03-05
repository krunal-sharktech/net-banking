import PageHeader from "../PageHeader";
import { Container  , Row , Col, Table , Accordion , Nav , Navbar} from "react-bootstrap";


const MortgageRate = () => {  
    
    const leftFaqs = [

    {
      question: "What is the best credit card for me?",
      answer:
        "The best credit card depends on your spending habits, income level, and financial goals."
    },
    {
      question: "How do I apply for a credit card?",
      answer:
        "You can apply online, through a bank branch, or via a financial institution's website."
    },
    {
      question: "What are the eligibility requirements for a credit card?",
      answer:
        "Eligibility usually depends on age, income, credit score, and employment status."
    },
    {
      question: "How does a credit card work?",
      answer:
        "A credit card allows you to borrow funds up to a set limit to pay for purchases."
    },
    {
      question: "How can I build or improve my credit with a credit card?",
      answer:
        "Make payments on time and keep your credit utilization low."
    }
  ];

  const rightFaqs = [
    {
      question: "What is a credit limit, and how is it determined?",
      answer:
        "Your credit limit is determined by your income, credit score, and repayment history."
    },
    {
      question: "What fees are associated with credit cards?",
      answer:
        "Common fees include annual fees, late payment fees, and interest charges."
    },
    {
      question: "How do I dispute fraudulent charges on my credit card?",
      answer:
        "Contact your bank immediately and file a dispute claim."
    },
    {
      question: "How can I close a credit card account properly?",
      answer:
        "Pay off the balance and contact your bank to request closure."
    },
    {
      question: "How can I track and manage my credit card expenses?",
      answer:
        "Use online banking apps and set up alerts to monitor spending."
    },
    {
      question: "What are the consequences of closing a credit card account?",
      answer:
        "It may affect your credit score by increasing utilization ratio."
    }
  ];


    return(
        <>
            <PageHeader title="Mortgage rate" breadcrumb="Mortgage rate"/>

{/* section - 1  */}
 <section
  className="text-white bg-black"
  style={{ padding: "100px 0" }}
>
  <Container>
    <Row className="align-items-center g-4">

      {/* left side */}
      <Col lg={6}>

        <h2
          className="fw-bold mb-4"
          style={{ fontSize: "42px" }}
        >
          Mortgage rates
        </h2>

        <p
          className="text-secondary mb-4"
          style={{ maxWidth: "500px" }}
        >
          A mortgage rate is the interest rate charged by a lender on a
          mortgage loan. It represents the cost of borrowing money to
          finance a home purchase or refinance an existing mortgage.
        </p>

        <div className="mt-5">
          <p className="text-secondary mb-2">
            Call our consultant
          </p>

          <h5
            className="fw-semibold"
            style={{ color: "#e50914" }}
          >
            +1 (878)-753-9922
          </h5>
        </div>

      </Col>

      {/* right side */}
      <Col lg={6}>
       <div className="p-5" style={{background:"#111" , border: "1px solid #2a2a2a" , borderRadius: "20px"}}>
        <h3 className="fw-bold text-center mb-3" style={{fontSize:"28px"}}>Check today rate</h3>
        <p className="text-secondary text-center mb-4">
        Select purchase or refinance rates to get started 
        </p>
        
        <div className="d-flex justify-content-center gap-3">
            <button className="btn" style={{
          background: "#e50914",
          color: "#fff",
          padding: "10px 25px",
          borderRadius: "8px",
          fontWeight: "600",
          border: "none"
        }}>
            Purchase
        </button>

        <button   className="btn"
        style={{
          background: "#0d6efd",
          color: "#fff",
          padding: "10px 25px",
          borderRadius: "8px",
          fontWeight: "600",
          border: "none"
        }}
      >
        Refinance

        </button>

        </div>
       
       </div>
      </Col>

    </Row>
  </Container>
</section>

{/* section 2 */}
<section className="bg-black text-white py-5">
  <Container>

    <div
      className="rounded-3 overflow-hidden"
      style={{
        background: "#2c2c2c",
        border: "1px solid #3a3a3a"
      }}
    >
      <Table responsive className="mb-0 text-white align-middle">

        {/* Header */}
        <thead
          style={{
            background: "#003c3c"
          }}
        >
          <tr>
            <th className="fw-semibold py-3 px-4">Mortgage Type</th>
            <th className="fw-semibold py-3 px-4">Rate</th>
            <th className="fw-semibold py-3 px-4">APR</th>
            <th className="fw-semibold py-3 px-4">Point</th>
            <th className="fw-semibold py-3 px-4">Monthly payment</th>
          </tr>
        </thead>

        {/* Body */}
        <tbody>

          <tr style={{ borderBottom: "1px solid #3a3a3a" }}>
            <td className="py-3 px-4">30-Year Fixed</td>
            <td className="py-3 px-4">2.50%</td>
            <td className="py-3 px-4">2.692%</td>
            <td className="py-3 px-4">0.301</td>
            <td className="py-3 px-4">$500.00</td>
          </tr>

          <tr style={{ borderBottom: "1px solid #3a3a3a" }}>
            <td className="py-3 px-4">15-Year Fixed</td>
            <td className="py-3 px-4">3.00%</td>
            <td className="py-3 px-4">3.452%</td>
            <td className="py-3 px-4">0.321</td>
            <td className="py-3 px-4">$600.00</td>
          </tr>

          <tr style={{ borderBottom: "1px solid #3a3a3a" }}>
            <td className="py-3 px-4">15-Year Fixed</td>
            <td className="py-3 px-4">3.00%</td>
            <td className="py-3 px-4">3.452%</td>
            <td className="py-3 px-4">0.321</td>
            <td className="py-3 px-4">$600.00</td>
          </tr>

          <tr style={{ borderBottom: "1px solid #3a3a3a" }}>
            <td className="py-3 px-4">15-Year Fixed</td>
            <td className="py-3 px-4">3.00%</td>
            <td className="py-3 px-4">3.452%</td>
            <td className="py-3 px-4">0.321</td>
            <td className="py-3 px-4">$600.00</td>
          </tr>

          <tr style={{ borderBottom: "1px solid #3a3a3a" }}>
            <td className="py-3 px-4">15-Year Fixed</td>
            <td className="py-3 px-4">3.00%</td>
            <td className="py-3 px-4">3.452%</td>
            <td className="py-3 px-4">0.321</td>
            <td className="py-3 px-4">$600.00</td>
          </tr>

          <tr style={{ borderBottom: "1px solid #3a3a3a" }}>
            <td className="py-3 px-4">15-Year Fixed</td>
            <td className="py-3 px-4">3.00%</td>
            <td className="py-3 px-4">3.452%</td>
            <td className="py-3 px-4">0.321</td>
            <td className="py-3 px-4">$600.00</td>
          </tr>

          <tr style={{ borderBottom: "1px solid #3a3a3a" }}>
            <td className="py-3 px-4">15-Year Fixed</td>
            <td className="py-3 px-4">3.00%</td>
            <td className="py-3 px-4">6.02%</td>
            <td className="py-3 px-4">6.102%</td>
            <td className="py-3 px-4">$1100.00</td>
          </tr>

          <tr>
            <td className="py-3 px-4">15-Year Fixed</td>
            <td className="py-3 px-4">3.00%</td>
            <td className="py-3 px-4">6.50%</td>
            <td className="py-3 px-4">0.951</td>
            <td className="py-3 px-4">$1175.00</td>
          </tr>

        </tbody>

      </Table>
    </div>

  </Container>
</section>

<section className="text-white">
  <Container fluid className="p-0">
    <Row className="g-0 align-items-stretch">

      {/* LEFT SIDE */}
      <Col lg={6}
        className="d-flex align-items-center"
        style={{ background: "#3a3a3a", padding: "100px 80px" }}
      >
        <div>

          <h2 className="fw-bold mb-4" style={{ fontSize: "42px" }}>
            Enjoy a mortgage rewards
          </h2>

          <p className="text-light mb-4" style={{ maxWidth: "500px" }}>
            A savings account is a type of bank account that is designed to help
            individuals save money while earning interest on their deposits.
          </p>

          {/* List */}
          <ul className="list-unstyled mb-4">

            <li className="mb-3 d-flex align-items-center">
              <span
                className="me-3"
                style={{
                  width: "18px",
                  height: "18px",
                  background: "#0d6efd",
                  borderRadius: "50%",
                  display: "inline-block"
                }}
              ></span>
              $0 lender fee
            </li>

            <li className="mb-3 d-flex align-items-center">
              <span
                className="me-3"
                style={{
                  width: "18px",
                  height: "18px",
                  background: "#0d6efd",
                  borderRadius: "50%",
                  display: "inline-block"
                }}
              ></span>
              24/7 superior customer service
            </li>

            <li className="mb-3 d-flex align-items-center">
              <span
                className="me-3"
                style={{
                  width: "18px",
                  height: "18px",
                  background: "#0d6efd",
                  borderRadius: "50%",
                  display: "inline-block"
                }}
              ></span>
              Low mortgage interest rate
            </li>

            <li className="mb-3 d-flex align-items-center">
              <span
                className="me-3"
                style={{
                  width: "18px",
                  height: "18px",
                  background: "#0d6efd",
                  borderRadius: "50%",
                  display: "inline-block"
                }}
              ></span>
              upto 5% cash back
            </li>

            <li className="mb-3 d-flex align-items-center">
              <span
                className="me-3"
                style={{
                  width: "18px",
                  height: "18px",
                  background: "#0d6efd",
                  borderRadius: "50%",
                  display: "inline-block"
                }}
              ></span>
              Low down payment
            </li>

          </ul>

          <button
            className="btn"
            style={{
              background: "#e50914",
              color: "#fff",
              padding: "12px 30px",
              borderRadius: "8px",
              fontWeight: "600",
              border: "none"
            }}
          >
            Open An Account
          </button>

        </div>
      </Col>

      {/* RIGHT SIDE */}
      <Col lg={6}>
        <img
          src="/images/reward-bg.jpg"
          alt=""
          className="img-fluid w-100 h-100"
          style={{ objectFit: "cover" }}
        />
      </Col>

    </Row>
  </Container>
</section>

<section className="bg-black text-white py-5">
  <Container>

    {/* Section Title */}
    <h2 className="fw-bold mb-5" style={{ fontSize: "42px", maxWidth: "600px" }}>
      What our customers say about <br /> Personal loan
    </h2>

    <Row className="g-4">

      {/* Card 1 */}
      <Col lg={4}>
        <div
          className="p-4 h-100"
          style={{
            background: "linear-gradient(145deg, #1f1f1f, #2a2a2a)",
            borderRadius: "18px",
            border: "1px solid #2f2f2f"
          }}
        >
          <div className="d-flex align-items-center mb-3">
            <img
              src="/images/client-14.jpg"
              alt=""
              className="rounded-circle me-3"
              width="60"
              height="60"
            />
            <div>
              <h6 className="mb-1 fw-semibold">William Kimbrough</h6>
              <small className="text-secondary">Happy Client</small>
            </div>
          </div>

          <p className="text-secondary mb-4">
            “Auctor duis ipsum non nibh aenean dui. Pharetra at quis et
            consectetur in dignissim ornare et. Nulla vehicula sed tortor
            sed volutpat. Ultrices faucibus aliquam at imperdiet gravida
            tincidunt pulvinar pretium.”
          </p>

          <div className="text-warning text-end">
            ★★★★★
          </div>
        </div>
      </Col>

      {/* Card 2 */}
      <Col lg={4}>
        <div
          className="p-4 h-100"
          style={{
            background: "linear-gradient(145deg, #1f1f1f, #2a2a2a)",
            borderRadius: "18px",
            border: "1px solid #2f2f2f"
          }}
        >
          <div className="d-flex align-items-center mb-3">
            <img
              src="/images/client-2.jpg"
              alt=""
              className="rounded-circle me-3"
              width="60"
              height="60"
            />
            <div>
              <h6 className="mb-1 fw-semibold">Tresa Petway</h6>
              <small className="text-secondary">Happy Client</small>
            </div>
          </div>

          <p className="text-secondary mb-4">
            “Auctor duis ipsum non nibh aenean dui. Pharetra at quis et
            consectetur in dignissim ornare et. Nulla vehicula sed tortor
            sed volutpat. Ultrices faucibus aliquam at imperdiet gravida
            tincidunt pulvinar pretium.”
          </p>

          <div className="text-warning text-end">
            ★★★★★
          </div>
        </div>
      </Col>

      {/* Card 3 */}
      <Col lg={4}>
        <div
          className="p-4 h-100"
          style={{
            background: "linear-gradient(145deg, #1f1f1f, #2a2a2a)",
            borderRadius: "18px",
            border: "1px solid #2f2f2f"
          }}
        >
          <div className="d-flex align-items-center mb-3">
            <img
              src="/images/client-3.jpg"
              alt=""
              className="rounded-circle me-3"
              width="60"
              height="60"
            />
            <div>
              <h6 className="mb-1 fw-semibold">Leslie Cruny</h6>
              <small className="text-secondary">Happy Client</small>
            </div>
          </div>

          <p className="text-secondary mb-4">
            “Auctor duis ipsum non nibh aenean dui. Pharetra at quis et
            consectetur in dignissim ornare et. Nulla vehicula sed tortor
            sed volutpat. Ultrices faucibus aliquam at imperdiet gravida
            tincidunt pulvinar pretium.”
          </p>

          <div className="text-warning text-end">
            ★★★★★
          </div>
        </div>
      </Col>
    </Row>
  </Container>
</section>

          {/* section 4 */}
        <section className="bg-black text-white py-5">
            <Container>
                <h2 className="text-center mb-5">Mortgage FAQs</h2>

                <Row>
                <Col lg={6}>
                    <Accordion flush>
                    {leftFaqs.map((item, index) => (
                        <Accordion.Item
                        eventKey={index.toString()}
                        key={index}
                        className="mb-3 bg-dark text-white border"
                        >
                        <Accordion.Header>{item.question}</Accordion.Header>
                        <Accordion.Body>{item.answer}</Accordion.Body>
                        </Accordion.Item>
                    ))}
                    </Accordion>
                </Col>

                <Col lg={6}>
                    <Accordion flush>
                    {rightFaqs.map((item, index) => (
                        <Accordion.Item
                        eventKey={index.toString()}
                        key={index}
                        className="mb-3 bg-dark text-white border"
                        >
                        <Accordion.Header>{item.question}</Accordion.Header>
                        <Accordion.Body>{item.answer}</Accordion.Body>
                        </Accordion.Item>
                    ))}
                    </Accordion>
                </Col>
                </Row>
            </Container>
            </section>


            {/* section 5 */}
 <section
  className="text-white position-relative"
  style={{
    background: "#05052d",
    padding: "100px 0",
    overflow: "hidden"
  }}
>
  <Container className="text-center position-relative">

    {/* Floating Card Left */}
    <img
      src="/images/card1.png"
      alt=""
      className="position-absolute"
      style={{
        top: "-40px",
        left: "-60px",
        width: "180px",
        opacity: "0.15",
        transform: "rotate(-25deg)"
      }}
    />

    {/* Floating Card Right */}
    <img
      src="/images/card2.png"
      alt=""
      className="position-absolute"
      style={{
        bottom: "-40px",
        right: "-60px",
        width: "180px",
        opacity: "0.15",
        transform: "rotate(25deg)"
      }}
    />

    {/* Small Text */}
    <p className="text-secondary mb-2">
      We welcome you to join us
    </p>

    {/* Main Heading */}
    <h2 className="fw-bold mb-4" style={{ fontSize: "44px" }}>
      Start your journey
    </h2>

    {/* Input + Button */}
    <div className="d-flex justify-content-center align-items-center gap-3 flex-column flex-md-row">

      <div className="position-relative" style={{ maxWidth: "450px", width: "100%" }}>
        <input
          type="email"
          placeholder="Enter email address"
          className="form-control bg-transparent text-white"
          style={{
            height: "50px",
            paddingLeft: "45px",
            border: "1px solid #2a2a4a"
          }}
        />

        <span
          className="position-absolute"
          style={{
            left: "15px",
            top: "50%",
            transform: "translateY(-50%)",
            color: "#888"
          }}
        >
          ✉
        </span>
      </div>

      <button
        className="btn"
        style={{
          background: "#e50914",
          color: "#fff",
          height: "50px",
          padding: "0 30px",
          fontWeight: "600",
          borderRadius: "6px",
          border: "none"
        }}
      >
        Subscribe Now →
      </button>

    </div>

  </Container>
</section>

                    

        </>
    )
};

export default MortgageRate;