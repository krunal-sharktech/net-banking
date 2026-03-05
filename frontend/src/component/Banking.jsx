import PageHeader from "./PageHeader";
import { Container , Row , Col , Button , Form , Accordion} from "react-bootstrap";
import { FaCheck } from "react-icons/fa";
import { useState , useEffect , useRef } from "react";

const BankingIra = () =>{
      const [activeIndex, setActiveIndex] = useState(0);

      
   const news = [
    {
      date: "27 Sep, 2025",
      title: "A guide to online banking for credit cards and banking",
      img: "./images/news-4.jpg",
    },
    {
      date: "25 Sep, 2025",
      title: "A comprehensive guide to credit cards & Personal loans",
      img: "./images/news-1.jpg",
    },
    {
      date: "21 Sep, 2025",
      title: "Maximizing the benefits of online banking",
      img: "./images/news-2.jpg",
    },
    {
      date: "18 Sep, 2025",
      title: "Understanding IRA savings strategies",
      img: "./images/news-3.jpg",
    },
    {
      date: "15 Sep, 2025",
      title: "How retirement accounts grow over time",
      img: "./images/news-5.jpg",
    },
  ];

   const visibleCards = 3;
  const extendedNews = [...news, ...news];
  const [index, setIndex] = useState(0);
  const sliderRef = useRef();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (index >= news.length) {
      setTimeout(() => {
        sliderRef.current.style.transition = "none";
        setIndex(0);
        sliderRef.current.style.transform = `translateX(0%)`;
      }, 500);
    }
  }, [index]);

    const interestRate = 0.05;

    const [principal , setPrincipal ] = useState(555);
    const [months , setMonths ] = useState(9);

    const years = months / 12;
    
    const totalAmount = principal * Math.pow(1 + interestRate, years);
    const interestEarned = totalAmount - principal;

    const chartData = [{year :1},{year: 2},{year:3},{year:4},{year:5}].map((item) => {
        const amount = principal * Math.pow (1 + interestRate, item.year);
        return{
            year : item.year,
            interest : amount - principal,
        };
    });

    const rightFaqs = [
    {
      question: "What is a credit limit, and how is it determined?",
      answer:
        "Your credit limit is based on income, credit score, and financial history.",
    },
    {
      question: "What fees are associated with credit cards?",
      answer:
        "Common fees include annual fees, late payment fees, and interest charges.",
    },
    {
      question: "How do I dispute fraudulent charges on my credit card?",
      answer:
        "Contact your bank immediately to report suspicious transactions.",
    },
    {
      question: "How can I close a credit card account properly?",
      answer:
        "Ensure all dues are cleared and contact customer service to close the account.",
    },
    {
      question: "How can I track and manage my credit card expenses?",
      answer:
        "Use online banking or mobile apps to monitor transactions and statements.",
    },
    {
      question: "What are the consequences of closing a credit card account?",
      answer:
        "Closing an account may temporarily impact your credit score.",
    },
  ];

     const leftFaqs = [
    {
      question: "What is the best credit card for me?",
      answer:
        "Credit cards offer a convenient and widely accepted method of payment for goods and services, both online and in physical stores. Credit cards also offer various benefits and rewards programs, such as cashback.",
    },
    {
      question: "How do I apply for a credit card?",
      answer:
        "You can apply online through your bank’s website or visit a branch with the required documents.",
    },
    {
      question: "What are the eligibility requirements for a credit card?",
      answer:
        "Eligibility depends on income, credit history, and age requirements.",
    },
    {
      question: "How does a credit card work?",
      answer:
        "A credit card allows you to borrow up to a set limit and repay later with applicable interest.",
    },
    {
      question: "How can I build or improve my credit with a credit card?",
      answer:
        "Make timely payments and maintain low credit utilization to improve your credit score.",
    },
  ];

     const items = [
    {
      number: "01",
      title: "Contributions",
      desc: "Lacus ultrices egestas purus eget facilisis justo dignissim. Eget morbi condimentum lobortis in vulputate consequat.",
    },
    {
      number: "02",
      title: "Rollovers",
      desc: "Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.",
    },
    {
      number: "03",
      title: "Transfers",
      desc: "Lacus ultrices egestas purus eget facilisis justo dignissim. Eget morbi condimentum lobortis in vulputate consequat.",
    },
  ];

      const cards = [
    {
      title: "Savings IRAs",
      boldText:
        "A et auctor id scelerisque semper. Suspendisse ullamcorper quis sapien elementum dui mattis pellentesque laoreet.",
      normalText:
        "Lacus ultrices egestas purus eget facilisis justo dignissim. Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.",
    },
    {
      title: "Investment IRAs",
      boldText:
        "A et auctor id scelerisque semper. Suspendisse ullamcorper quis sapien elementum dui mattis pellentesque laoreet.",
      normalText:
        "Lacus ultrices egestas purus eget facilisis justo dignissim. Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.",
    },
  ];

const leftPoints = [
    "Retirement savings",
    "Traditional IRAs",
    "Roth IRAs",
    "FDIC insured",
  ];

  const rightPoints = [
    "Investment options",
    "Contribution limits",
    "Required minimum distributions",
  ];

    return(
        <>
      <PageHeader title="Banking IRA" breadcrumb="Banking IRA" />
        
    <section className="py-5 bg-black text-white">
      <Container>
        <Row className="align-items-center">

          <Col lg={6} className="mb-4 mb-lg-0 text-center">
            <img
              src="./images/banking-ira.jpg"
              alt="IRA discussion"
              className="img-fluid"
              style={{
                borderRadius: "20px",
                maxWidth: "90%",
              }}
            />
          </Col>

          <Col lg={6}>

            <h2
              className="fw-bold mb-3"
              style={{ fontSize: "42px", lineHeight: "1.2" }}
            >
              What is an IRA?
            </h2>

            <p
              style={{
                fontSize: "15px",
                color: "#bbb",
                lineHeight: "1.7",
              }}
            >
              Banking IRAs (Individual Retirement Accounts) refer to retirement
              savings accounts that are offered by banks. These accounts are
              designed to help individuals save for their retirement while
              benefiting from the security and convenience of a bank.
            </p>

            <p className="fw-semibold mt-3">
              Here are some key points about Banking IRAs:
            </p>

           <Row className="mt-3">
              <Col sm={6}>
                {leftPoints.map((item, index) => (
                  <div key={index} className="d-flex align-items-center mb-3">
                    <FaCheck className="me-2" style={{ color: "red" }} />
                    <span style={{ fontSize: "14px" }}>{item}</span>
                  </div>
                ))}
              </Col>

              <Col sm={6}>
                {rightPoints.map((item, index) => (
                  <div key={index} className="d-flex align-items-center mb-3">
                    <FaCheck className="me-2" style={{ color: "red" }} />
                    <span style={{ fontSize: "14px" }}>{item}</span>
                  </div>
                ))}
              </Col>
            </Row>

            <Button
              className="mt-4"
              style={{
                backgroundColor: "#ff0000",
                border: "none",
                padding: "10px 25px",
                fontWeight: "500",
              }}
            >
              Open An Account
            </Button>

          </Col>

        </Row>
      </Container>
    </section>

     <section className="py-5 bg-black text-white">
      <Container>

        <Row className="mb-5 text-center">
          <Col>
            <h2
              className="fw-bold"
              style={{ fontSize: "42px", lineHeight: "1.2" }}
            >
              A beautiful solution to your <br />
              future leisure time
            </h2>
          </Col>
        </Row>

        <Row>
          {cards.map((item, index) => (
            <Col lg={6} className="mb-4" key={index}>
              <div
                className="h-100"
                style={{
                  background:
                    "linear-gradient(145deg, #063c3f, #052f32)",
                  borderRadius: "18px",
                  padding: "35px",
                  border: "1px solid #0a4f55",
                }}
              >
                <h3
                  className="fw-bold mb-4"
                  style={{ fontSize: "32px" }}
                >
                  {item.title}
                </h3>

                <p
                  className="fw-semibold"
                  style={{
                    fontSize: "15px",
                    lineHeight: "1.7",
                  }}
                >
                  {item.boldText}
                </p>

                <p
                  style={{
                    fontSize: "14px",
                    color: "#bbb",
                    lineHeight: "1.7",
                  }}
                >
                  {item.normalText}
                </p>

              </div>
            </Col>
          ))}
        </Row>

      </Container>
    </section>

     
    <section
      className="py-5 text-white"
      style={{
        background: "linear-gradient(90deg, #1f1f1f, #2c2c2c)",
      }}
    >
      <Container>
        <Row className="align-items-center">

          <Col lg={6} className="mb-5 mb-lg-0">

            <h2
              className="fw-bold mb-3"
              style={{ fontSize: "42px", lineHeight: "1.2" }}
            >
              Save for your tomorrow <br />
              with ease
            </h2>

            <p
              className="mb-4"
              style={{ fontSize: "15px", color: "#bbb" }}
            >
              Determine the type of account you need based on your banking
              requirements.
            </p>

            {items.map((item, index) => (
              <div
                key={index}
                className="mb-4 pb-4"
                style={{
                  borderBottom:
                    index !== items.length - 1
                      ? "1px solid #444"
                      : "none",
                }}
              >
                <div className="d-flex">

                  <div
                    className="me-3"
                    style={{
                      minWidth: "35px",
                      fontWeight: "600",
                      color: "#bbb",
                    }}
                  >
                    {item.number}
                  </div>

                  <div>
                    <h6 className="fw-semibold mb-2">
                      {item.title}
                    </h6>

                    <p
                      style={{
                        fontSize: "14px",
                        color: "#aaa",
                        lineHeight: "1.6",
                        marginBottom: "0",
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>

                </div>
              </div>
            ))}

          </Col>

          <Col lg={6} className="text-center">
            <img
              src="./images/banking-2.jpg"
              alt="retirement savings"
              className="img-fluid"
              style={{
                borderRadius: "20px",
                maxWidth: "90%",
              }}
            />
          </Col>

        </Row>
      </Container>
    </section>

     <section className="py-5 bg-black text-white">
      <Container>
        <Row className="mb-5 text-center">
          <Col>
            <h2 className="fw-bold" style={{ fontSize: "42px" }}>
              Account interest rate
            </h2>
          </Col>
        </Row>

        <Row>

          <Col lg={7} className="mb-5 mb-lg-0">

            <h5 className="text-center mb-4">
              Total interest earned
            </h5>

            <div
              className="d-flex align-items-end justify-content-around"
              style={{ height: "300px" }}
            >
              {chartData.map((item, index) => (
                <div key={index} className="text-center">

                  <div
                    style={{
                      height: `${item.interest * 0.3}px`,
                      width: "60px",
                      backgroundColor:
                        index === chartData.length - 1
                          ? "red"
                          : "#ccc",
                      borderRadius: "6px",
                      transition: "0.4s",
                    }}
                  ></div>

                  <small className="d-block mt-2">
                    {item.year} yr
                  </small>

                  <small className="text-secondary">
                    ${item.interest.toFixed(0)}
                  </small>

                </div>
              ))}
            </div>

          </Col>

          <Col lg={5}>
            <div
              style={{
                background:
                  "linear-gradient(145deg, #063c3f, #052f32)",
                borderRadius: "18px",
                padding: "30px",
                border: "1px solid #0a4f55",
              }}
            >
              <h5 className="mb-4">Interest rate calculator</h5>

              <Form.Group className="mb-3">
                <Form.Label>Start With</Form.Label>
                <Form.Control
                  type="number"
                  value={principal}
                  onChange={(e) =>
                    setPrincipal(Number(e.target.value))
                  }
                  style={{ backgroundColor: "#111", color: "#fff" }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Save for</Form.Label>
                <Form.Select
                  value={months}
                  onChange={(e) =>
                    setMonths(Number(e.target.value))
                  }
                  style={{ backgroundColor: "#111", color: "#fff" }}
                >
                  <option value={6}>6 months</option>
                  <option value={9}>9 months</option>
                  <option value={12}>12 months</option>
                  <option value={24}>24 months</option>
                  <option value={36}>36 months</option>
                </Form.Select>
              </Form.Group>

              <p className="mt-3 text-secondary">
                Total interest you'll earn with our IRA savings account
              </p>

              <h2 className="fw-bold">
                ${interestEarned.toFixed(2)}
              </h2>

              <h5 className="mt-3">
                ${totalAmount.toFixed(2)} Total savings
              </h5>

              <Button
                className="mt-4 w-100"
                style={{
                  backgroundColor: "red",
                  border: "none",
                  padding: "12px",
                }}
              >
                Open An Account
              </Button>

            </div>
          </Col>

        </Row>
      </Container>
    </section>

    <section className="py-5 bg-black">
      <Container>

        <div
          className="text-white position-relative overflow-hidden"
          style={{
            borderRadius: "20px",
            padding: "60px",
            background:
              "linear-gradient(90deg, #1f2937 0%, #1e3a8a 50%, #2b2b2b 100%)",
          }}
        >
          <Row className="align-items-center">

            <Col lg={6}>
              <h2
                className="fw-bold"
                style={{
                  fontSize: "44px",
                  lineHeight: "1.2",
                }}
              >
                Do all your banking safely <br />
                and conveniently through <br />
                our mobile app
              </h2>

              <div className="d-flex align-items-center flex-wrap mt-4">
                <span
                  className="me-3"
                  style={{ fontSize: "16px", color: "#ccc" }}
                >
                  Download now:
                </span>

                <a href="#" className="me-3 mb-2">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Google Play"
                    style={{ height: "48px" }}
                  />
                </a>
                
                <a href="#" className="mb-2">
                  <img
                    src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                    alt="App Store"
                    style={{ height: "48px" }}
                  />
                </a>
              </div>
            </Col>

            <Col
              lg={6}
              className="text-end mt-4 mt-lg-0"
            >
              <img
                src="./images/app-bg-3.jpg"
                alt="Mobile App"
                className="img-fluid"
                style={{
                  maxHeight: "450px",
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

      <Row className="mb-5 text-center">
          <Col>
            <h2 className="fw-bold" style={{ fontSize: "42px" }}>
              Banking IRA FAQs
            </h2>
          </Col>
        </Row>

        <Row>

          <Col lg={6} className="mb-4 mb-lg-0">
            <Accordion defaultActiveKey="0">
              {leftFaqs.map((item, index) => (
                <Accordion.Item
                  key={index}
                  eventKey={index.toString()}
                  style={{
                    backgroundColor: "transparent",
                    border: "1px solid #333",
                    marginBottom: "15px",
                    borderRadius: "8px",
                  }}
                >
                  <Accordion.Header>
                    {item.question}
                  </Accordion.Header>
                  <Accordion.Body
                    style={{
                      backgroundColor: "#111",
                      color: "#bbb",
                    }}
                  >
                    {item.answer}
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </Col>
          <Col lg={6}>
            <Accordion>
              {rightFaqs.map((item, index) => (
                <Accordion.Item
                  key={index}
                  eventKey={index.toString()}
                  style={{
                    backgroundColor: "transparent",
                    border: "1px solid #333",
                    marginBottom: "15px",
                    borderRadius: "8px",
                  }}
                >
                  <Accordion.Header>
                    {item.question}
                  </Accordion.Header>
                  <Accordion.Body
                    style={{
                      backgroundColor: "#111",
                      color: "#bbb",
                    }}
                  >
                    {item.answer}
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </Col>
        </Row>
      </Container>
    </section>

  <section className="py-5 bg-black text-white">
      <Container fluid>
        <Row>

          {/* LEFT STATIC CONTENT */}
          <Col lg={4} className="position-relative">

            <div
              style={{
                position: "absolute",
                left: "-150px",
                top: "0",
                width: "350px",
                height: "350px",
                background:
                  "linear-gradient(145deg, #1e293b, #0f172a)",
                transform: "rotate(45deg)",
              }}
            ></div>

            <div style={{ position: "relative", zIndex: 2 }}>
              <h2 className="fw-bold" style={{ fontSize: "42px" }}>
                Latest IRA <br /> banking news
              </h2>

              <p style={{ color: "#bbb", maxWidth: "300px" }}>
                Pharetra at quis et consectetur in dignissim ornare et.
                Ultrices faucibus aliquam at imperdiet gravida tincidunt
                pulvinar pretium.
              </p>

              <div className="d-flex mt-4">
                {news.map((_, dotIndex) => (
                  <div
                    key={dotIndex}
                    onClick={() => setIndex(dotIndex)}
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      backgroundColor:
                        index % news.length === dotIndex
                          ? "#fff"
                          : "#555",
                      marginRight: "10px",
                      cursor: "pointer",
                    }}
                  ></div>
                ))}
              </div>
            </div>
          </Col>

          {/* RIGHT SLIDER AREA */}
          <Col lg={8}>
            <div style={{ overflow: "hidden" }}>
              <div
                ref={sliderRef}
                style={{
                  display: "flex",
                  transition: "0.5s ease",
                  transform: `translateX(-${
                    (index * 100) / visibleCards
                  }%)`,
                }}
              >
                {extendedNews.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      flex: `0 0 ${100 / visibleCards}%`,
                      padding: "0 12px",
                    }}
                  >
                    <div
                      style={{
                        background:
                          "linear-gradient(145deg, #063c3f, #052f32)",
                        borderRadius: "18px",
                        overflow: "hidden",
                        border: "1px solid #0a4f55",
                      }}
                    >
                      <div style={{ position: "relative" }}>
                        <img
                          src={item.img}
                          alt=""
                          style={{
                            width: "100%",
                            height: "200px",
                            objectFit: "cover",
                          }}
                        />
                        <span
                          style={{
                            position: "absolute",
                            top: "15px",
                            left: "15px",
                            backgroundColor: "red",
                            padding: "5px 12px",
                            fontSize: "12px",
                            borderRadius: "4px",
                          }}
                        >
                          {item.date}
                        </span>
                      </div>

                      <div style={{ padding: "20px" }}>
                        <small style={{ color: "#bbb" }}>
                          By: Admin | (0) Comment
                        </small>

                        <h6 className="fw-semibold mt-2">
                          {item.title}
                        </h6>

                        <div style={{ marginTop: "10px" }}>
                          Read More →
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </section>




        </>
    )
};

export default BankingIra;