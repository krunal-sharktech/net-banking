import { useState } from "react";
import PageHeader  from "../component/PageHeader";
import { Container , Row , Col , Button , Accordion } from "react-bootstrap";

const Faq =  () => {

    const categories = [
  "All Questions",
  "Card Replacement",
  "Account Services",
  "Credit Report",
  "Security",
  "Profile Setting",
  "Card payment",
];

const faqData = [
  {
    category: "Card Replacement",
    question: "What is the best credit card for me?",
    answer: "The best credit card depends on your spending habits and financial goals.",
  },
  {
    category: "Card Replacement",
    question: "How do I apply for a credit card?",
    answer: "You can apply online through our website or visit a branch.",
  },
  {
    category: "Account Services",
    question: "What is a credit limit, and how is it determined?",
    answer: "Your credit limit is determined based on income and credit score.",
  },
  {
    category: "Credit Report",
    question: "What fees are associated with credit cards?",
    answer: "Fees may include annual fee, late payment fee, and interest charges.",
  },
  {
    category: "Security",
    question: "How do I dispute fraudulent charges?",
    answer: "Contact customer support immediately to report fraud.",
  },
  {
    category: "Profile Setting",
    question: "How can I update my profile information?",
    answer: "Login to your account and update your settings.",
  },
  {
    category: "Card payment",
    question: "How do I pay my credit card bill?",
    answer: "You can pay via online banking or auto debit.",
  },
];

  const [activeCategory, setActiveCategory] = useState("All Questions");

  const filteredFaqs =
    activeCategory === "All Questions"
      ? faqData
      : faqData.filter((faq) => faq.category === activeCategory);


    return(
        <>
            <PageHeader title="Frequently asked questions" breadcrumb="Frequently asked questions" />

            {/* section 1 */}
             <section style={{ backgroundColor: "#000", padding: "80px 0" }}>
      <Container>
        <h2 className="text-center text-white mb-5">
          Frequently asked questions
        </h2>

        {/* Category Buttons */}
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
          {categories.map((cat, index) => (
            <Button
              key={index}
              onClick={() => setActiveCategory(cat)}
              style={{
                backgroundColor:
                  activeCategory === cat ? "#ff0000" : "transparent",
                border:
                  activeCategory === cat
                    ? "1px solid #ff0000"
                    : "1px solid #444",
                color: "#fff",
                padding: "10px 20px",
              }}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <Row>
          <Col md={6}>
            <Accordion flush>
              {filteredFaqs
                .filter((_, i) => i % 2 === 0)
                .map((faq, index) => (
                  <Accordion.Item
                    eventKey={index.toString()}
                    key={index}
                    className="mb-3 bg-dark text-white border-0"
                  >
                    <Accordion.Header>
                      {faq.question}
                    </Accordion.Header>
                    <Accordion.Body style={{ backgroundColor: "#111" }}>
                      {faq.answer}
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
            </Accordion>
          </Col>

          <Col md={6}>
            <Accordion flush>
              {filteredFaqs
                .filter((_, i) => i % 2 !== 0)
                .map((faq, index) => (
                  <Accordion.Item
                    eventKey={index.toString()}
                    key={index}
                    className="mb-3 bg-dark text-white border-0"
                  >
                    <Accordion.Header>
                      {faq.question}
                    </Accordion.Header>
                    <Accordion.Body style={{ backgroundColor: "#111" }}>
                      {faq.answer}
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
            </Accordion>
          </Col>
        </Row>
      </Container>
    </section>

    {/* section 2 */}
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
    );
}

export default Faq;