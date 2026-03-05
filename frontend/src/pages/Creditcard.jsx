import PageHeader from "../component/PageHeader";
import FeaturedCreditCards from "../component/FeaturedCreditCards";
import CreditCardsSection from "../component/CreditCardsSection";
import { Container , Row , Col } from "react-bootstrap";

const  CreditCard = () => {
  return (
    <>
      <PageHeader 
        title="Credit Cards" 
        breadcrumb="Credit Cards"
      />
      
        <FeaturedCreditCards/>

        <CreditCardsSection/>

          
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

export default CreditCard;
