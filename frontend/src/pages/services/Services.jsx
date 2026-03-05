import PageHeader from "../../component/PageHeader";
import { useState , useEffect } from "react";
import axios from "axios";
import { Container , Row , Col , Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const Services = () => {

  const [services, setServices] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const servicesPerPage = 3;

  const fetchServices = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/services/active"
      );
      setServices(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Pagination
  const indexOfLast = currentPage * servicesPerPage;
  const indexOfFirst = indexOfLast - servicesPerPage;
  const currentServices = services.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(services.length / servicesPerPage);

  return(
    <>
      <PageHeader title="Services" breadcrumb="Services" />   

      <section style={{ background: "#000", padding: "100px 0" }}>
        <Container>

          <h2 className="text-white text-center mb-5">
            Our Banking Services
          </h2>

          <h5 className="mt-3 mb-5 text-white text-center">
            Sustainable and Green Finance providers offer a range of services designed to align financial activities with environmental sustainability goals.
          </h5>

          <Row>
            {currentServices.map((service) => (
              <Col lg={4} md={6} className="mb-4" key={service._id}>
                <div
                  style={{
                    background: "#0b3d3f",
                    borderRadius: "20px",
                    overflow: "hidden",
                    color: "#fff",
                    height: "100%",
                    transition: "0.3s"
                  }}
                >
                  {service.image && (
                    <img
                      src={`http://localhost:5000/${service.image}`}
                      alt={service.title}
                      style={{
                        width: "100%",
                        height: "220px",
                        objectFit: "cover"
                      }}
                    />
                  )}

                  <div style={{ padding: "25px" }}>
                    <h5>{service.title}</h5>

                    <p style={{ color: "#ccc" }}>
                      {service.shortDescription}
                    </p>

                    <Link to={`/services/${service.slug}`}>
                      <Button
                        variant="outline-light"
                        size="sm"
                      >
                        Learn More →
                      </Button>
                    </Link>

                  </div>
                </div>
              </Col>
            ))}
          </Row>

          {/* Pagination */}
          <div className="text-center mt-4">
            {[...Array(totalPages)].map((_, index) => (
              <Button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                variant={
                  currentPage === index + 1
                    ? "light"
                    : "outline-light"
                }
                className="mx-1"
              >
                {index + 1}
              </Button>
            ))}
          </div>

        </Container>
      </section>
    </>
  )
};

export default Services;
