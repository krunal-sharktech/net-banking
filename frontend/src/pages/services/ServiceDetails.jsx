import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col } from "react-bootstrap";
import PageHeader from "../../component/PageHeader";

const ServiceDetails = () => {

  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchService();
      fetchCategories();
    }
  }, [slug]);

  const fetchService = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/services/slug/${slug}`
      );
      setService(res.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/services/active"
      );
      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) return <div className="text-center p-5">Loading...</div>;

  if (!service) return <div className="text-center p-5">Service Not Found</div>;

  return (
    <>
      <PageHeader title={service.title} breadcrumb={service.title} />

      <section style={{ background: "#000", padding: "80px 0" }}>
        <Container>
          <Row>

            {/* LEFT SIDEBAR */}
            <Col lg={3}>
              <div
                style={{
                  background: "#0c1a2b",
                  padding: "25px",
                  borderRadius: "15px",
                  color: "#fff"
                }}
              >
                <h5>Categories</h5>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {categories.map((cat) => (
                    <li key={cat._id} style={{ marginBottom: "10px" }}>
                      <Link
                        to={`/services/${cat.slug}`}
                        style={{
                          color:
                            cat.slug === slug ? "red" : "#ccc",
                          textDecoration: "none"
                        }}
                      >
                        {cat.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Col>

            {/* RIGHT CONTENT */}
            <Col lg={9}>

              <h2 style={{ color: "#fff", marginBottom: "30px" }}>
                {service.shortDescription}
              </h2>

              {service.image && (
                <img
                  src={`http://localhost:5000/${service.image}`}
                  alt={service.title}
                  style={{
                    width: "100%",
                    borderRadius: "20px",
                    marginBottom: "30px"
                  }}
                />
              )}

              <div style={{ color: "#ccc", lineHeight: "1.8" }}>
                {service.description}
              </div>

              {service.features && service.features.length > 0 && (
                <div
                  style={{
                    background: "#0c1a2b",
                    padding: "30px",
                    borderRadius: "15px",
                    marginTop: "40px",
                    color: "#fff"
                  }}
                >
                  <h4>Key Components</h4>
                  <ul>
                    {service.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}

            </Col>

          </Row>
        </Container>
      </section>
    </>
  );
};

export default ServiceDetails;
