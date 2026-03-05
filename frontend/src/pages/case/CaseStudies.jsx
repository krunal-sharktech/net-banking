import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Pagination, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import PageHeader from "../../component/PageHeader";

const API = "http://localhost:5000/api/case-studies/public";
const BASE_URL = "http://localhost:5000";

function CaseStudies() {
  const [caseStudies, setCaseStudies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchData(page);
  }, [page]);

  const fetchData = async (pageNumber) => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}?page=${pageNumber}&limit=6`);
      setCaseStudies(res.data.data || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/400x220?text=No+Image";


    if (imagePath.includes(':')) {
      const filename = imagePath.split('\\').pop();
      return `${BASE_URL}/uploads/${filename}`;
    }


    const normalizedPath = imagePath.replace(/\\/g, '/');


    if (normalizedPath.startsWith('uploads/')) {
      return `${BASE_URL}/${normalizedPath}`;
    }

    return `${BASE_URL}/uploads/${normalizedPath}`;
  };

  return (
    <>
      <PageHeader title="Case Study" breadcrumb="Case Study" />

      <section style={{ backgroundColor: "#000", minHeight: "100vh" }}>
        <Container className="py-5 text-white">
          <h2 className="mb-4">Case Studies</h2>

          {loading ? (
            <div className="text-center">
              <Spinner animation="border" variant="light" />
            </div>
          ) : (
            <>
              <Row>
                {caseStudies.map((item) => (
                  <Col md={4} className="mb-4" key={item._id}>
                    <Card className="bg-dark text-white border-0 shadow h-100">
                      {item.image && (
                        <Card.Img
                          variant="top"

                          src={getImageUrl(item.image)}
                          style={{
                            height: "220px",
                            objectFit: "cover",
                          }}
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/400x220?text=Image+Not+Found";
                          }}
                        />
                      )}

                      <Card.Body>
                        <Card.Title>{item.title}</Card.Title>

                        <Card.Text className="small text-muted">
                          {item.shortDescription}
                        </Card.Text>
                        <Link
                          to={`/case-study/${item.slug}`}
                          className="text-decoration-none text-info"
                        >
                          Learn More →
                        </Link>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>

              {totalPages > 1 && (
                <Pagination className="justify-content-center mt-4">
                  {[...Array(totalPages)].map((_, index) => (
                    <Pagination.Item
                      key={index}
                      active={index + 1 === page}
                      onClick={() => setPage(index + 1)}
                    >
                      {index + 1}
                    </Pagination.Item>
                  ))}
                </Pagination>
              )}
            </>
          )}
        </Container>
      </section>
    </>
  );
}

export default CaseStudies;