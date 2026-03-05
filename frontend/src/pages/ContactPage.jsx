import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import PageHeader from "../component/PageHeader";

const ContactPage = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
       <PageHeader title="Contact us" breadcrumb="Contact us" /> 
      {/* ================= CONTACT INFO ================= */}
      <section className="bg-black text-white py-5 text-center">
        <Container>
          <h2 className="mb-5">Contact us</h2>

          <Row className="gy-4">

            <Col md={3}>
              <div>
                <h5 className="text-danger mb-3">Address</h5>
                <p className="text-secondary">
                  782 North Kierland Blvd.<br />
                  Suite 100. Scottsdale, USA
                </p>
              </div>
            </Col>

            <Col md={3}>
              <div>
                <h5 className="text-danger mb-3">Phone</h5>
                <p className="text-secondary">
                  +1 (878)-753-9922 <br />
                  +1 (878)-753-9933
                </p>
              </div>
            </Col>

            <Col md={3}>
              <div>
                <h5 className="text-danger mb-3">Email</h5>
                <p className="text-secondary">
                  hello@torado.com <br />
                  support@torado.com
                </p>
              </div>
            </Col>

            <Col md={3}>
              <div>
                <h5 className="text-danger mb-3">Customer service hours</h5>
                <p className="text-secondary">
                  Monday – Friday <br />
                  9:00am – 6:00pm
                </p>
              </div>
            </Col>

          </Row>
        </Container>
      </section>

      {/* ================= DEPARTMENT CARDS ================= */}
      <section className="bg-black text-white pb-5">
        <Container>
          <Row className="gy-4">

            {[
              { title: "Banking", phone: "+1 (878)-753-9933" },
              { title: "Mortgages", phone: "+1 (878)-753-9944" },
              { title: "Credit card", phone: "+1 (878)-753-9955" },
              { title: "Personal loan", phone: "+1 (878)-753-9966" },
            ].map((item, index) => (
              <Col md={3} key={index}>
                <Card
                  className="p-4 text-white"
                  style={{
                    backgroundColor: "#111",
                    border: "1px solid #222",
                    borderRadius: "15px",
                  }}
                >
                  <h5 className="mb-3">{item.title}</h5>
                  <p className="text-secondary mb-1">Phone</p>
                  <p>{item.phone}</p>
                </Card>
              </Col>
            ))}

          </Row>
        </Container>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="bg-black text-white py-5">
        <Container style={{ maxWidth: "900px" }}>
          <h2 className="text-center mb-5">Send a message!</h2>

          <Form>

            <Row className="mb-4">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    className="bg-dark text-white border-secondary"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    className="bg-dark text-white border-secondary"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-4">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="text"
                    className="bg-dark text-white border-secondary"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Subject</Form.Label>
                  <Form.Control
                    type="text"
                    className="bg-dark text-white border-secondary"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-4">
              <Form.Label>Your Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={5}
                className="bg-dark text-white border-secondary"
              />
            </Form.Group>

            <Form.Check
              type="checkbox"
              label={
                <>
                  I agree to the{" "}
                  <span className="text-danger">Terms & Conditions</span> and{" "}
                  <span className="text-danger">Privacy policy</span>
                </>
              }
              className="mb-4"
            />

            <Button
              style={{
                backgroundColor: "#ff0000",
                border: "none",
                padding: "10px 30px",
              }}
            >
              Send Message
            </Button>

          </Form>
        </Container>
      </section>
    </>
  );
};

export default ContactPage;