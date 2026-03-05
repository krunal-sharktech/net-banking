import React from "react";  
import "../component/PageHeader.css"; 
import { Container , Row , Col, Card , Button } from "react-bootstrap";

const BankingOverview = () => {

    return (
        <>

{/* section - 1 header */}
         
<section className="page-header">
      <div className="page-header-container">  
        <div className="page-header-content">
          <h1>Banking Overview</h1>
          <p>
            Home  |  Banking Overview
          </p>
        </div>
        <div className="page-header-image">
          <img src="/images/br-13.jpg" alt="Header Background"/>
    </div>
      </div>
    </section>

{/* section - 2 */}

<section className="banking-overview-section bg-black py-5 text-white">
  <Container>


    <Row className="align-items-start mb-5">

      <Col lg={6}>
        <h2 className="display-5 fw-semibold">
          Learn about banking <br /> activities
        </h2>
      </Col>

      <Col lg={6}>
        <p className="lh-lg" style={{ opacity: 0.8 }}>
          Banking is a crucial component of the global financial system,
          providing a wide range of financial services to individuals,
          businesses, and governments.
        </p>
      </Col>

    </Row>


    <div className="rounded-4 border border-secondary p-5">

      <Row className="text-center g-4">

    <Col lg={3} md={6}>
        <div className="d-flex flex-column align-items-center">
            <div
            className="rounded-circle border d-flex align-items-center justify-content-center mb-3"
            style={{ width: "100px",height: "100px",borderColor: "rgba(255,255,255,0.2)" }}>
             🔐
             </div>
         <h6>Checking Account</h6>
        </div>
        </Col>

        <Col lg={3} md={6}>
          <div className="d-flex flex-column align-items-center">
            <div
                className="rounded-circle border d-flex align-items-center justify-content-center mb-3"
                style={{width: "100px",height: "100px",borderColor: "rgba(255,255,255,0.2)"}}>
                🔐
            </div>
            <h6>Saving Account</h6>
            </div>
        </Col>

        <Col lg={3} md={6}>
          <div className="d-flex flex-column align-items-center">
            <div
            className="rounded-circle border d-flex align-items-center justify-content-center mb-3"
            style={{width: "100px",height: "100px",borderColor: "rgba(255,255,255,0.2)"}}>
            🔐
            </div>
            <h6>Certificate Of Deposits</h6>
            </div>
        </Col>

        <Col lg={3} md={6}>
        <div className="d-flex flex-column align-items-center">
            <div
                className="rounded-circle border d-flex align-items-center justify-content-center mb-3"
               style={{width: "100px",height: "100px",borderColor: "rgba(255,255,255,0.2)"}}>
                🔐
            </div>
            <h6>Banking IRAs</h6>
            </div>
        </Col>
      </Row>
    </div>
  </Container>
</section>

{/* section 3 */}
        <section className="bg-black py-5 text-white" >
            <Container>
                <Row className="mb-5">                   
                        <Col>
                        <h2 className="text-center text-white display-5 fw-semibold">Online banking is very easy with <br/> Torado</h2>
                        </Col>
                    </Row>
                    <Row className="g-4">

                    <Col lg={4} md={6}>
                        <Card
                        className="h-100 border-0 text-white rounded-4 shadow-lg"
                        style={{
                            background: "#1a1a1a",
                            border: "1px solid rgba(255,255,255,0.05)"
                        }}
                        >
                        
                        <Card.Img
                            variant="top"
                            src="/images/card-img-01.jpg"
                            style={{
                            height: "220px",
                            objectFit: "cover",
                            borderTopLeftRadius: "1rem",
                            borderTopRightRadius: "1rem"
                            }}
                        />
                    <Card.Body className="p-4">

                     <Card.Title className="fw-semibold mb-3">
                     Fixed-rate mortgage
                    </Card.Title>
                    <Card.Text style={{ opacity: 0.8 }}>
                     Enim sodales vulputate eu turpis et habitant.
                     Non lectus feugiat sem nam eu lectus.
                    </Card.Text>
                    </Card.Body>
                    </Card>
                    </Col>

                    <Col lg={4} md={6}>
                        <Card
                        className="h-100 border-0 text-white rounded-4 shadow-lg"
                        style={{
                            background: "#1a1a1a",
                            border: "1px solid rgba(255,255,255,0.05)"
                        }}
                        >
                        
                        <Card.Img
                            variant="top"
                            src="/images/card-img-4.jpg"
                            style={{
                            height: "220px",
                            objectFit: "cover",
                            borderTopLeftRadius: "1rem",
                            borderTopRightRadius: "1rem"
                            }}
                        />
                    <Card.Body className="p-4">

                     <Card.Title className="fw-semibold mb-3">
                     Variable rate mortgage
                    </Card.Title>
                    <Card.Text style={{ opacity: 0.8 }}>
                     Enim sodales vulputate eu turpis et habitant. Non lectus feugiat sem nam eu lectus. Dui sit egestas urna morbi quis egestas scelerisque ullamcorper adipiscing.
                    </Card.Text>
                    </Card.Body>
                    </Card>
                    </Col>

                    <Col lg={4} md={6}>
                        <Card
                        className="h-100 border-0 text-white rounded-4 shadow-lg"
                        style={{
                            background: "#1a1a1a",
                            border: "1px solid rgba(255,255,255,0.05)"
                        }}
                        >
                        
                        <Card.Img
                            variant="top"
                            src="/images/card-img-5.jpg"
                            style={{
                            height: "220px",
                            objectFit: "cover",
                            borderTopLeftRadius: "1rem",
                            borderTopRightRadius: "1rem"
                            }}
                        />
                    <Card.Body className="p-4">

                     <Card.Title className="fw-semibold mb-3">
                     Home power plan
                    </Card.Title>
                    <Card.Text style={{ opacity: 0.8 }}>
                     Enim sodales vulputate eu turpis et habitant. Non lectus feugiat sem nam eu lectus. Dui sit egestas urna morbi quis egestas scelerisque ullamcorper adipiscing.
                    </Card.Text>
                    </Card.Body>
                    </Card>
                    </Col>
                </Row>
                <h3 className="text-white text-center mt-5">Open online banking account very easily. <a href="#">Open An Account</a></h3>
            </Container>
        </section>

        {/* section 4 */}
        <section className="py-5 text-white" style={{background:"linear-gradient(135deg, #2d2f33, #1c1e22)"}}>
        <Container>
            <Row className="align-items-center g-5">
                {/* left side */}
                <Col lg= {6} >
                    <img src="/images/process-1.jpg"
                    alt="Banking"
                    className="img-fluid rounded-4 shadow-lg"
                      style={{ objectFit : "cover" }}          
                    /> 
                </Col>
                {/* right side */}
                <Col lg = {6} >
                            <h2 className="display-5 fw-semibold mb-3">
                                Ready to get started <br/> banking quickly.
                            </h2>

                            <p className="text-light mb-5" style={{ opacity : 0.8 }}>
                                Determine the type of account you need based on your banking requirements.
                            </p>

                        <div className="d-flex mb-4 pb-4 border-bottom border-secondary">
                        <h3 className="me-4 fw-light" style={{ fontSize: "40px", opacity: 0.7 }}>
                            01
                        </h3>
                        <div>
                            <h5 className="fw-semibold">Open an account</h5>
                            <p className="mb-0 text-light" style={{ opacity: 0.8 }}>
                            Start by researching and comparing different credit card
                            options available to find the one that suits your needs.
                            </p>
                        </div>
                        </div>

                        {/* step 2 */}
                        <div className="d-flex mb-4 pb-4 border-bottom border-secondary">
                        <h3 className="me-4 fw-light" style={{ fontSize: "40px", opacity: 0.7 }}>
                            02
                        </h3>
                        <div>
                            <h5 className="fw-semibold">
                            Register your online savings account
                            </h5>
                            <p className="mb-0 text-light" style={{ opacity: 0.8 }}>
                            Once you have identified the credit card that aligns with
                            your preferences, you can proceed to the application.
                            </p>
                        </div>
                        </div>

                        {/* step 3 */}
                        <div className="d-flex mb-5">
                        <h3 className="me-4 fw-light" style={{ fontSize: "40px", opacity: 0.7 }}>
                            03
                        </h3>
                        <div>
                            <h5 className="fw-semibold">Sign in</h5>
                            <p className="mb-0 text-light" style={{ opacity: 0.8 }}>
                            After submitting your application, the credit card issuer
                            will review your application assess your creditworthiness.
                            </p>
                        </div>
                        </div>

                        {/* BUTTON */}
                        <Button
                        variant="danger"
                        size="lg"
                        className="px-4 py-2 fw-semibold"
                        >
                        Get Started →
                        </Button> 
                            
                </Col>
            </Row>
        </Container>
        </section>

        {/* section 6 */}
        <section className="py-5 bg-black text-while">
            <Container>

                {/* head */}
                <Row className="mb-5">
                    <Col>
                            <h2 className="text-center text-white display-5 fw-semibold"> 
                                    It has all important banking facilities
                            </h2>
                    </Col>
                </Row>

                {/* cards */}
                <Row className="g-4">
                    {/* 1 */}
                <Col lg={4} md={6} >
                    <div className="p-4 rounded-4 h-100" style={{border: "1px solid rgba(255,255,255,0.15)"}}>
                    <h1 className="fw-bold mb-3 text-white">1% cash back</h1>
                    <p className="text-light mb-4">
                         checking accounts for day-to-day transactions and savings
                         accounts for storing funds and earning interest.
                    </p> 
                            <span className="fw-semibold text-white">
                                Checking Account 
                            </span>
                    </div> 
                    </Col>
                            {/* 2 */}
                <Col lg={4} md={6} >
                    <div className="p-4 rounded-4 h-100" style={{border: "1px solid rgba(255,255,255,0.15)"}}>
                    <h1 className="fw-bold mb-3 text-white">4.0% APY</h1>
                    <p className="text-light mb-4">
                         checking accounts for day-to-day transactions and savings accounts for storing funds and earning interest.
                    </p> 
                            <span className="fw-semibold text-white">
                                Saving Account 
                            </span>
                    </div> 
                    </Col>
                            {/* 3 */}
                <Col lg={4} md={6} >
                    <div className="p-4 rounded-4 h-100" style={{border: "1px solid rgba(255,255,255,0.15)"}}>
                    <h1 className="fw-bold mb-3 text-white">4.0% APY{" "}
                        <small className="text-white fs-6 fw-normal ms-2">
                            1-Year Fixed
                        </small>
                    </h1>
                    <p className="text-light mb-4">
                         checking accounts for day-to-day transactions and savings accounts for storing funds and earning interest.
                    </p> 
                            <span className="fw-semibold text-white">
                                Certificate of deposits 
                            </span>
                    </div> 
                    </Col>
                </Row>
                <h3 className="text-white text-center mt-5">Open online banking account very easily. <a href="#">Open An Account</a></h3>
            </Container>
        </section>

        {/* section 7 */}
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

export default BankingOverview;