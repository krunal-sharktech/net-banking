import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const categories = [
  "All",
  "Travel",
  "Rewards",
  "Cash Back",
  "Low Interest",
  "Business",
  "Student",
  "No Annual Fee"
];

const CreditCardsSection = ({ defaultCategory = "All" }) => {
  const [cards, setCards] = useState([]);
  const [active, setActive] = useState(defaultCategory);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/credit-cards"
      );
      setCards(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const filteredCards =
    active === "All"
      ? cards
      : cards.filter((card) => card.cardType === active);

  return (
    <section className="bg-black text-white py-5">
      <Container>

        <h2 className="text-center fw-bold mb-4">
          Browse our card categories
        </h2>

        <div className="text-center mb-5">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={active === cat ? "danger" : "outline-light"}
              className="me-2 mb-2"
              onClick={() => setActive(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        {filteredCards.map((card) => (
          <Card
            key={card._id}
            bg="dark"
            text="white"
            className="mb-4 p-3 border-secondary"
          >
            <Row className="align-items-center">

              <Col md={3} className="text-center">
                {card.image && (
                  <img
                    src={`http://localhost:5000${card.image}`}
                    alt={card.name}
                    className="img-fluid rounded"
                  />
                )}
              </Col>

              <Col md={6}>
                <h5 className="fw-bold">{card.name}</h5>
                <p className="small text-secondary">
                  {card.description}
                </p>

                <p><strong>Annual Fee:</strong> {card.annualFee}</p>
                <p><strong>Interest Rate:</strong> {card.interestRate}</p>
              </Col>

              <Col md={3} className="text-center">
                <Button
                  variant="outline-danger"
                  className="mb-2 w-100"
                  onClick={() => navigate("/apply-card")}
                >
                  Apply Now →
                </Button>

                <Button
                  variant="outline-light"
                  className="w-100"
                  onClick={() => navigate("/credit-card-details")}
                >
                  Learn More →
                </Button>
              </Col>

            </Row>
          </Card>
        ))}

      </Container>
    </section>
  );
};

export default CreditCardsSection;
