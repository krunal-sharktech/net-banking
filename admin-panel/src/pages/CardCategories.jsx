import { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Table,
  Modal,
  Card,
  Spinner
} from "react-bootstrap";

const AdminCreditCards = () => {
  const [cards, setCards] = useState([]);
  const [filteredCards, setFilteredCards] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    cardType: "",
    annualFee: "",
    interestRate: "",
    creditLimit: "",
    rewards: "",
    description: "",
    isFeatured: false
  });

  const categoryOptions = [
    "Travel",
    "Rewards",
    "Cash Back",
    "Low Interest",
    "Business",
    "Student",
    "Premium",
    "Fuel",
    "Shopping",
    "No Annual Fee",
    "Secured"
  ];

  // ================= FETCH =================
  const fetchCards = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/credit-cards"
      );

      setCards(res.data);
      setFilteredCards(res.data);

      const unique = [
        "All",
        ...new Set(res.data.map(card => card.cardType))
      ];
      setCategories(unique);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  // ================= FILTER =================
  const handleFilter = (category) => {
    setActiveCategory(category);

    if (category === "All") {
      setFilteredCards(cards);
    } else {
      const filtered = cards.filter(
        (card) => card.cardType === category
      );
      setFilteredCards(filtered);
    }
  };

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  // ================= OPEN ADD MODAL =================
  const handleAddNew = () => {
    setEditingId(null);
    setImageFile(null);
    setFormData({
      name: "",
      slug: "",
      cardType: "",
      annualFee: "",
      interestRate: "",
      creditLimit: "",
      rewards: "",
      description: "",
      isFeatured: false
    });
    setShowModal(true);
  };

  // ================= EDIT =================
  const handleEdit = (card) => {
    setEditingId(card._id);
    setImageFile(null);

    setFormData({
      name: card.name || "",
      slug: card.slug || "",
      cardType: card.cardType || "",
      annualFee: card.annualFee || "",
      interestRate: card.interestRate || "",
      creditLimit: card.creditLimit || "",
      rewards: card.rewards || "",
      description: card.description || "",
      isFeatured: card.isFeatured || false
    });

    setShowModal(true);
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const form = new FormData();

      Object.keys(formData).forEach((key) => {
        form.append(key, formData[key]);
      });

      if (imageFile) {
        form.append("image", imageFile);
      }

      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/credit-cards/${editingId}`,
          form,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      } else {
        await axios.post(
          "http://localhost:5000/api/credit-cards",
          form,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      }

      fetchCards();
      setShowModal(false);
    } catch (error) {
      console.error(
        "Submit error:",
        error.response?.data || error.message
      );
    }

    setLoading(false);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!id) return;

    if (window.confirm("Delete this card?")) {
      try {
        setLoading(true);

        await axios.delete(
          `http://localhost:5000/api/credit-cards/${id}`
        );

        fetchCards();
      } catch (error) {
        console.error(
          "Delete error:",
          error.response?.data || error.message
        );
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <>
    <Container fluid className="p-4">

      <Row className="mb-4">
        <Col>
          <h3 className="fw-bold">Manage Credit Cards</h3>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={handleAddNew}>
            + Add New Card
          </Button>
        </Col>
      </Row>

      <div className="mb-4">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "dark" : "outline-dark"}
            className="me-2 mb-2"
            onClick={() => handleFilter(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      <Card className="shadow-sm border-0">
        <Card.Body>
          <Table responsive hover>
            <thead className="table-dark">
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Annual Fee</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCards.map((card) => (
                <tr key={card._id}>
                  <td>
                    {card.image && (
                      <img
                        src={`http://localhost:5000${card.image}`}
                        alt={card.name}
                        width="70"
                        className="rounded"
                      />
                    )}
                  </td>
                  <td>{card.name}</td>
                  <td>{card.cardType}</td>
                  <td>₹ {card.annualFee}</td>
                  <td>
                    <Button
                      size="sm"
                      variant="warning"
                      className="me-2"
                      onClick={() => handleEdit(card)}
                    >
                      Edit
                    </Button>

                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(card._id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {loading && (
            <div className="text-center mt-3">
              <Spinner animation="border" />
            </div>
          )}
        </Card.Body>
      </Card>

      {/* ================= MODAL ================= */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingId ? "Edit Card" : "Add Card"}
          </Modal.Title>
        </Modal.Header>

        <Form onSubmit={handleSubmit}>
         <Modal.Body>
  <Row>
    {/* Card Name */}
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

    {/* Slug */}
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

    {/* Category */}
    <Col md={6}>
      <Form.Select
        name="cardType"
        value={formData.cardType}
        onChange={handleChange}
        className="mb-3"
        required
      >
        <option value="">Select Category</option>
        {categoryOptions.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </Form.Select>
    </Col>

    {/* Image */}
    <Col md={6}>
      <Form.Control
        type="file"
        onChange={(e) =>
          setImageFile(e.target.files[0])
        }
        className="mb-3"
      />
    </Col>

    {/* Annual Fee */}
    <Col md={4}>
      <Form.Control
        name="annualFee"
        placeholder="Annual Fee"
        value={formData.annualFee}
        onChange={handleChange}
        className="mb-3"
      />
    </Col>

    {/* Interest Rate */}
    <Col md={4}>
      <Form.Control
        name="interestRate"
        placeholder="Interest Rate"
        value={formData.interestRate}
        onChange={handleChange}
        className="mb-3"
      />
    </Col>

    {/* Credit Limit */}
    <Col md={4}>
      <Form.Control
        name="creditLimit"
        placeholder="Credit Limit"
        value={formData.creditLimit}
        onChange={handleChange}
        className="mb-3"
      />
    </Col>

    {/* Rewards */}
    <Col md={12}>
      <Form.Control
        name="rewards"
        placeholder="Rewards"
        value={formData.rewards}
        onChange={handleChange}
        className="mb-3"
      />
    </Col>

    {/* Description */}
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

    {/* Featured Checkbox */}
    <Col md={12}>
      <Form.Check
        type="checkbox"
        label="Show in Featured Section"
        name="isFeatured"
        checked={formData.isFeatured}
        onChange={handleChange}
      />
    </Col>
  </Row>
</Modal.Body>


          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </Button>

            <Button type="submit" variant="primary">
              {editingId ? "Update Card" : "Create Card"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

    </Container>

  

    </>
  );
};

export default AdminCreditCards;
