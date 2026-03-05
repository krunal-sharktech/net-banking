import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { useState } from "react";
import "leaflet/dist/leaflet.css";
import PageHeader from "./PageHeader";

const position = [-37.817209, 144.955925]; // Saravanaa Bhavan Melbourne

const ATMSection = () => {
  const [address, setAddress] = useState("");

  return (
        <>

        <PageHeader title="ATM Locator" breadcrumb ="ATM Locator" />

<section className="bg-black text-white py-5">
      <Container>
        <Row className="align-items-center g-5">

          <Col lg={6}>
            <h2 className="display-5 fw-semibold mb-4">
              Enter your address to <br /> find an ATM near you
            </h2>

            <p className="text-light mb-4">
              Search from our network of over 300 ATMs
            </p>

            <div className="d-flex mb-4">
              <Form.Control
                type="text"
                placeholder="Write your address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="bg-transparent text-white border-secondary"
              />
              <Button variant="primary" className="ms-2">
                🔍
              </Button>
            </div>

            <h5 className="fw-semibold mb-3">
              Information to keep in mind
            </h5>

            <p style={{ opacity: 0.8 }}>
              We do not charge ATM fees. Our ATM network is secure,
              fast, and available 24/7 across major cities.
            </p>
          </Col>

          <Col lg={6}>
            <div className="rounded-4 overflow-hidden" style={{ height: "500px" }}>
              <MapContainer
                center={position}
                zoom={15}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer
                  attribution='© OpenStreetMap contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <Marker position={position}>
                  <Popup>
                    Saravanaa Bhavan <br />
                    131 King St, Melbourne
                  </Popup>
                </Marker>

              </MapContainer>
            </div>
          </Col>

        </Row>
      </Container>
    </section>

    {/* section 2 */}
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
  );
};

export default ATMSection;
