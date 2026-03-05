import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const FeaturedCreditCards = () => {
  const [cards, setCards] = useState([]);
  const navigate = useNavigate();

  const fetchFeaturedCards = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/credit-cards?featured=true"
      );

      setCards(res.data);
    } catch (error) {
      console.error("Error fetching featured cards:", error);
    }
  };

  useEffect(() => {
    fetchFeaturedCards();
  }, []);

  return (
    <>
    <section className="bg-black text-white py-5">
      <Container>
        <h2 className="text-center fw-bold mb-5">
          Featured Credit Cards
        </h2>

        <Row className="g-4 justify-content-center">
          {cards.length === 0 && (
            <p className="text-center text-secondary">
              No featured cards available.
            </p>
          )}

          {cards.map((card) => (
            <Col lg={4} md={6} key={card._id}>
              <Card
                bg="dark"
                text="white"
                className="h-100 shadow"
                style={{ border: "1px solid #222" }}
              >
                <Card.Body>

                  {card.image && (
                    <div className="text-center mb-3">
                      <img
                        src={`http://localhost:5000${card.image}`}
                        alt={card.name}
                        className="img-fluid rounded"
                        style={{ maxHeight: "160px" }}
                      />
                    </div>
                  )}

                  <Card.Title className="text-center fw-bold mb-3">
                    {card.name}
                  </Card.Title>

                  <p className="text-warning text-center small">
                    {card.cardType}
                  </p>

                  <hr />

                  <p><strong>Annual Fee:</strong> ₹ {card.annualFee}</p>
                  <p><strong>Interest Rate:</strong> {card.interestRate}</p>
                  <p><strong>Credit Limit:</strong> ₹ {card.creditLimit}</p>
                  <p><strong>Rewards:</strong> {card.rewards}</p>

                  <p className="small text-secondary">
                    {card.description}
                  </p>

                </Card.Body>

                <Card.Footer className="bg-dark border-0 d-flex justify-content-between">
                  <Button variant="outline-danger" onClick={() => navigate("/apply-card")}>
                    Apply Now →
                  </Button>

                 <Button
                  variant="outline-light"
                  className="w-50"
                  onClick={() => navigate("/credit-card-details")}    
                >
                  Learn More →
                </Button>
                </Card.Footer>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>


          
          </>
  );
};

export default FeaturedCreditCards;
