import FeaturedCreditCards from "../component/FeaturedCreditCards";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Container , Row , Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../component/PageHeader.css";
import { Card } from "react-bootstrap"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"
import { Accordion } from "react-bootstrap";
import PageHeader  from "../component/PageHeader";


import "swiper/css"
import "swiper/css/pagination"


const CreditCardOverview = ({ title, breadcrumb }) => {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const scrollRef = useRef();



  const navigate = useNavigate();

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/credit-cards"
        );

        const cards = res.data;
        const map = {};

        cards.forEach((card) => {
          map[card.cardType] =
            (map[card.cardType] || 0) + 1;
        });

        const formatted = [
          { name: "All", count: cards.length },
          ...Object.keys(map).map((key) => ({
            name: key,
            count: map[key]
          }))
        ];

        setCategories(formatted);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    fetchCards();
  }, []);


  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -300,
        behavior: "smooth"
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 300,
        behavior: "smooth"
      });
    }
  };


  const handleClick = (category) => {
    setActiveCategory(category);

navigate(`/credit-card/view?category=${category}`);

  };

  return (
    <>    
        <PageHeader 
            title="Credit OverView" 
            breadcrumb="Credit OverView"
          />

      <section
        style={{
          background: "#000",
          padding: "100px 0"
        }}
      >
        <Container>
          <h2
            className="text-center text-white mb-5"
            style={{
              fontSize: "42px",
              fontWeight: "600"
            }}
          >
            Credit card categories
          </h2>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              position: "relative"
            }}
          >
         
            <button onClick={scrollLeft} style={arrowStyle}>
              ←
            </button>
            <div
              ref={scrollRef}
              style={{
                display: "flex",
                gap: "60px",
                overflow: "hidden",
                flex: 1
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "60px",
                  minWidth: "max-content"
                }}
              >
                {categories.map((cat, index) => (
                  <div
                    key={index}
                    onClick={() => handleClick(cat.name)}
                    style={{
                      textAlign: "center",
                      cursor: "pointer"
                    }}
                  >
                    <div
                      style={{
                        ...circleStyle,
                        background:
                          activeCategory === cat.name
                            ? "#1e40ff"
                            : "#e8e8e8"
                      }}
                    >
                      <span
                        style={{
                          fontSize: "26px",
                          color:
                            activeCategory === cat.name
                              ? "#fff"
                              : "#1e40ff"
                        }}
                      >
                        💳
                      </span>
                    </div>

                    <p
                      style={{
                        color:
                          activeCategory === cat.name
                            ? "#1e40ff"
                            : "#fff",
                        marginTop: "20px",
                        fontSize: "16px"
                      }}
                    >
                      {cat.name} ({cat.count})
                    </p>
                  </div>
                ))}
              </div>
            </div>


            <button
              onClick={scrollRight}
              style={{
                ...arrowStyle,
                background: "#1e40ff",
                border: "none"
              }}
            >
              →
            </button>
          </div>
        </Container>
      </section>

      <FeaturedCreditCards />

              {/* section - 3  */}

              <section className="bg-dark gradient py-5">
                <Container>

                  <div className="text-center mb-5">

                  <h2 className="text-white fw-semibold display-5">
                    More ways to user your credit card
                  </h2>
                  
                     <Swiper
                        modules={[Pagination]}
                        pagination={{ clickable: true }}
                        slidesPerView={3}
                        slidesPerGroup={1}
                        spaceBetween={30}
                        breakpoints={{
                          0: { slidesPerView: 1 },
                          768: { slidesPerView: 2 },
                          992: { slidesPerView: 3 }
                                }}
                          className="mt-4"
                            >

                    <SwiperSlide>
                    <Card className="bg-dark text-white shadow rounded-4 h-100 border border-secondary">

                      <Card.Img  
                       variant="top"
                       src="/images/card-img-6.jpg"
                       className="rounded-top"
                       style={{ height: "240px", objectFit: "cover" }}
                      /> 

                        <Card.Body className="p-4 pb-4">

                          <Card.Title className="fw-bold mb-3 text-white fs-4 fw-semibold mb-3">
                            Everyday purchases
                            </Card.Title> 

                            <Card.Text className="text-secondary mb-0 fs-6">     
                              Credit cards are commonly used for online purchases. They provide an added layer of security through fraud services. Ensure you shop from websites and use secure payment gateways 
                            </Card.Text> 

                        </Card.Body>

                    </Card>  

                    </SwiperSlide>

                    {/* second card  2*/}

                    <SwiperSlide>

                    <Card className="bg-dark text-white shadow rounded-4 h-100 border border-secondary">

                      <Card.Img  
                       variant="top"
                       src="/images/card-img-7.jpg"
                       className="rounded-top"
                       style={{ height: "240px", objectFit: "cover" }}
                      /> 

                        <Card.Body className="p-4 pb-4">

                          <Card.Title className="fw-bold mb-3 text-white fs-4 fw-semibold mb-3">
                            Rewards & cashback
                            </Card.Title> 

                            <Card.Text className="text-secondary mb-0 fs-6">                                                     
                            Many credit cards offer rewards programs or cashback on eligible purchases. Take advantage of these benefits by using your credit card strategically for expenses you make.
                           </Card.Text>   

                        </Card.Body>

                    </Card>   

                    </SwiperSlide>

                    {/* second - 3 */}

                    <SwiperSlide>

                    <Card className="bg-dark text-white shadow rounded-4 h-100 border border-secondary">

                      <Card.Img  
                       variant="top"
                       src="/images/card-img-8.jpg"
                       className="rounded-top"
                       style={{ height: "240px", objectFit: "cover" }}
                      /> 

                        <Card.Body className="p-4 pb-4">

                          <Card.Title className="fw-bold mb-3 text-white fs-4 fw-semibold mb-3">
                           Online Shopping
                            </Card.Title> 

                            <Card.Text className="text-secondary mb-0 fs-6">            
                              Use your credit card for everyday expenses like groceries, gas, or utility bills. It offers a convenient and secure payment method, and if paid in full each month, you can avoid interest charges.
                            </Card.Text>  

                        </Card.Body>

                    </Card>  

                    </SwiperSlide>

                    {/* card 4  */}

                      <SwiperSlide>

                    <Card className="bg-dark text-white shadow rounded-4 h-100 border border-secondary">

                      <Card.Img  
                       variant="top"
                       src="/images/card-img-3.jpg"
                       className="rounded-top"
                       style={{ height: "240px", objectFit: "cover" }}
                      /> 

                        <Card.Body className="p-4 pb-4">

                          <Card.Title className="fw-bold mb-3 text-white fs-4 fw-semibold mb-3">
                           Debt collection
                            </Card.Title> 

                            <Card.Text className="text-secondary mb-0 fs-6">                                                     
                              Use your credit card for everyday expenses like groceries, gas, or utility bills. It offers a convenient and secure payment method, and if paid in full each month, you can avoid interest charges.
                           </Card.Text>   
                        </Card.Body>
                    </Card>   
                  </SwiperSlide>

                      {/* card 5 */}
                  <SwiperSlide>

                    <Card className="bg-dark text-white shadow rounded-4 h-100 border border-secondary">

                      <Card.Img  
                       variant="top"
                       src="/images/card-img-2.jpg"
                       className="rounded-top"
                       style={{ height: "240px", objectFit: "cover" }}
                      /> 

                        <Card.Body className="p-4 pb-4">

                          <Card.Title className="fw-bold mb-3 text-white fs-5 fw-semibold mb-3">
                            manage your business credit
                            </Card.Title> 

                            <Card.Text className="text-secondary mb-0 fs-6">                                                     
                            Many credit cards offer rewards programs or cashback on eligible purchases. Take advantage of these benefits by using your credit card strategically for expenses you make.
                           </Card.Text>   

                        </Card.Body>

                    </Card>   

                    </SwiperSlide>

                        
                   </Swiper>
                  
                  </div>
                </Container>
              </section>

                  {/* section 4 */}
                
                <section className="bg-black py-6">
                  <Container>
                             <Row className="align-items-center">
                              {/* left side  */}
                              <Col lg={6} >
                                  <h1 className="display-5 fw-semibold text-white mb-3 mt-5">
                                    Get credit card from 3 simple process
                                  </h1>

                                  <p className="text-secondary">
                                   Getting a credit card typically involves a straightforward process that can be summarized in three simple steps:
                                  </p>

                                    <div className="d-flex align-items-start mb-4">

                                        <div className="display-6 fw-bold text-white opacity-50">
                                          01
                                          </div>

                                        <div className="ms-4">

                                          <h5 className="text-white fw-semibold mb-2">
                                            Research and compare
                                          </h5>

                                          <p className="text-secondary mb-0">
                                            Start by researching and comparing different credit card options available to find the one that suits your needs.
                                          </p>

                                        </div>

                                      </div>

                                      <hr className="border-secondary my-4" />

                                  
                                  <div className="d-flex align-items-start mb-4">

                                        <div className="display-6 fw-bold text-white opacity-50">
                                          02
                                          </div>

                                        <div className="ms-4">

                                          <h5 className="text-white fw-semibold mb-2">
                                            Submit an application
                                          </h5>

                                          <p className="text-secondary mb-0">
                                            Once you have identified the credit card that aligns with your preferences, you can proceed to the application process.
                                          </p>

                                        </div>

                                      </div>

                                      <hr className="border-secondary my-4" />


                                    <div className="d-flex align-items-start mb-4">

                                        <div className="display-6 fw-bold text-white opacity-50">
                                          03
                                          </div>

                                        <div className="ms-4">

                                          <h5 className="text-white fw-semibold mb-2">
                                            Approval and activation

                                          </h5>

                                          <p className="text-secondary mb-0">
                                            After submitting your application, the credit card issuer will review your application and assess your creditworthiness. 
                                          </p>

                                        </div>

                                      </div>

                                      <hr className="border-secondary my-4" />
                              </Col>

                              {/* right side */}
<Col lg={6}>
  <div className="position-relative text-center">

    <img
      src="/images/process-img-1.jpg"
      alt="Credit Card"
      className="img-fluid"
      style={{ maxWidth: "90%" }}
    />

    <div
      className="position-absolute bg-dark shadow rounded-4 p-3"
      style={{
        top: "10%",
        right: "5%",
        width: "220px"
      }}
    >
      <img
        src="/images/shape-1.jpg"
        alt="No overdraft fees"
        className="img-fluid rounded-3"
      />
    </div>

  </div>
</Col>

                      </Row> 
                  </Container>
                </section>


{/* section 5 */}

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

           {/* section - 6 */}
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


    </>
  );
};

const circleStyle = {
  width: "130px",
  height: "130px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.3s ease"
};

const arrowStyle = {
  background: "transparent",
  border: "1px solid #fff",
  color: "#fff",
  width: "50px",
  height: "50px",
  borderRadius: "50%",
  fontSize: "20px",
  cursor: "pointer",
  margin: "0 15px"
};

export default CreditCardOverview;
