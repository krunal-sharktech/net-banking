import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Form, Button, Table } from "react-bootstrap";

const CreditCards = () => {
  const [cards, setCards] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    cardType: "",
    annualFee: "",
    interestRate: "",
    creditLimit: "",
    rewards: "",
    description: ""
  });

  // ✅ Fetch all cards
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

  useEffect(() => {
    fetchCards();
  }, []);

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ✅ Submit form (with image upload)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData();

    Object.keys(formData).forEach((key) => {
      form.append(key, formData[key]);
    });

    if (imageFile) {
      form.append("image", imageFile);
    }

    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/credit-cards/${editingId}`,
          form
        );
      } else {
        await axios.post(
          "http://localhost:5000/api/credit-cards",
          form
        );
      }

      // Reset form
      setFormData({
        name: "",
        slug: "",
        cardType: "",
        annualFee: "",
        interestRate: "",
        creditLimit: "",
        rewards: "",
        description: ""
      });

      setImageFile(null);
      setEditingId(null);
      fetchCards();
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ Edit
  const handleEdit = (card) => {
    setEditingId(card._id);
    setFormData({
      name: card.name || "",
      slug: card.slug || "",
      cardType: card.cardType || "",
      annualFee: card.annualFee || "",
      interestRate: card.interestRate || "",
      creditLimit: card.creditLimit || "",
      rewards: card.rewards || "",
      description: card.description || ""
    });
  };

  // ✅ Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(
        `http://localhost:5000/api/credit-cards/${id}`
      );
      fetchCards();
    }
  };

  return (
    <Container className="mt-5">
      <h2 className="mb-4 text-center fw-bold">
        Manage Credit Cards
      </h2>

      {/* ===== FORM ===== */}
      <Form
        onSubmit={handleSubmit}
        className="p-4 shadow rounded bg-white"
      >
        <Row>
          <Col md={6}>
            <Form.Control
              name="name"
              placeholder="Card Name"
              value={formData.name}
              onChange={handleChange}
              className="mb-3"
              required
            />
          </Col>

          <Col md={6}>
            <Form.Control
              name="slug"
              placeholder="Slug"
              value={formData.slug}
              onChange={handleChange}
              className="mb-3"
              required
            />
          </Col>

          <Col md={6}>
            <Form.Control
              name="cardType"
              placeholder="Card Type"
              value={formData.cardType}
              onChange={handleChange}
              className="mb-3"
            />
          </Col>

          {/* ✅ IMAGE UPLOAD */}
          <Col md={6}>
            <Form.Control
              type="file"
              onChange={(e) =>
                setImageFile(e.target.files[0])
              }
              className="mb-3"
            />
          </Col>

          <Col md={4}>
            <Form.Control
              name="annualFee"
              placeholder="Annual Fee"
              value={formData.annualFee}
              onChange={handleChange}
              className="mb-3"
            />
          </Col>

          <Col md={4}>
            <Form.Control
              name="interestRate"
              placeholder="Interest Rate"
              value={formData.interestRate}
              onChange={handleChange}
              className="mb-3"
            />
          </Col>

          <Col md={4}>
            <Form.Control
              name="creditLimit"
              placeholder="Credit Limit"
              value={formData.creditLimit}
              onChange={handleChange}
              className="mb-3"
            />
          </Col>

          <Col md={12}>
            <Form.Control
              name="rewards"
              placeholder="Rewards"
              value={formData.rewards}
              onChange={handleChange}
              className="mb-3"
            />
          </Col>

          <Col md={12}>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              className="mb-3"
            />
          </Col>
        </Row>

        <Button type="submit" variant="primary">
          {editingId ? "Update Card" : "Add Card"}
        </Button>
      </Form>

      {/* ===== TABLE ===== */}
      <Table
        striped
        bordered
        hover
        responsive
        className="mt-5"
      >
        <thead className="table-dark">
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Type</th>
            <th>Annual Fee</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cards.map((card) => (
            <tr key={card._id}>
              <td>
                {card.image && (
                  <img
                    src={`http://localhost:5000${card.image}`}
                    alt={card.name}
                    width="80"
                    style={{ borderRadius: "8px" }}
                  />
                )}
              </td>
              <td>{card.name}</td>
              <td>{card.cardType}</td>
              <td>{card.annualFee}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => handleEdit(card)}
                  className="me-2"
                >
                  Edit
                </Button>

                <Button
                  variant="danger"
                  size="sm"
                  onClick={() =>
                    handleDelete(card._id)
                  }
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default CreditCards;
