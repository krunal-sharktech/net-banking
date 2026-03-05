import { Container, Row, Col, Button } from "react-bootstrap";
import PageHeader from "../component/PageHeader";

const TermsSections = () => {
  return (
    <>
    <PageHeader title="Terms & conditions" breadcrumb="Terms & conditions"/>


      {/* ================= LEGAL CONTENT ================= */}
      <section className="bg-black text-white py-5">
        <Container style={{ maxWidth: "900px" }}>
          
          <h3 className="fw-bold mb-4">Legal Disclaimer:</h3>
          <p className="text-secondary">
            We may collect personal identification information from Users in a variety
            of ways, including when Users visit our site, subscribe to the newsletter,
            fill out a form, and in connection with other activities, services,
            features or resources we make available on our Site.
          </p>

          <h3 className="fw-bold mt-5">Credit Reporting Terms of Service</h3>
          <p className="text-secondary">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Accusamus, laborum.
          </p>

          <ol className="mt-3 text-secondary">
            <li className="mb-2">
              Mauris ut in vestibulum hasellus ultrices fusce nibh justo.
            </li>
            <li className="mb-2">
              Consectetur phasellus ultrices fusce nibh justo.
            </li>
            <li className="mb-2">
              Lectus quam there are two thing is very important.
            </li>
            <li className="mb-2">
              Web Development very creative to do something.
            </li>
          </ol>

          <h3 className="fw-bold mt-5">
            Ownership of Site Agreement to Terms of Use
          </h3>
          <p className="text-secondary">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Nihil eveniet quas dignissimos.
          </p>

          <h3 className="fw-bold mt-5">Provision of Services</h3>
          <ul className="mt-3 text-secondary">
            <li className="mb-2">Lorem ipsum dolor sit amet</li>
            <li className="mb-2">Amet consectetur adipisicing elit</li>
            <li className="mb-2">Highly professional administration</li>
            <li className="mb-2">Consectetur adipisicing elit</li>
          </ul>

          <h3 className="fw-bold mt-5">Limitation of Liability</h3>
          <p className="text-secondary">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

          <h3 className="fw-bold mt-5">
            Accounts, Passwords and Security
          </h3>
          <p className="text-secondary">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

        </Container>
      </section>

      {/* ================= MOBILE APP CTA ================= */}
      <section
        className="py-5 text-white"
        style={{
          background: "linear-gradient(90deg, #1f1f1f, #2b2b2b)",
        }}
      >
        <Container>
          <Row className="align-items-center">
            
            <Col md={6}>
              <h2 className="fw-bold mb-4">
                Do all your banking safely and conveniently through our mobile app
              </h2>

              <div>
                <Button variant="light" className="me-3">
                  Google Play
                </Button>

                <Button variant="light">
                  App Store
                </Button>
              </div>
            </Col>

            <Col md={6} className="text-center mt-4 mt-md-0">
              <img
                src="/images/app-bg-3.jpg"
                alt="mobile app"
                className="img-fluid"
              />
            </Col>

          </Row>
        </Container>
      </section>
    </>
  );
};

export default TermsSections;