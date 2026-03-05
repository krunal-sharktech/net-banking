import { useParams, useNavigate } from "react-router-dom";
import { useState, useMemo } from "react";
import { Container, Row, Col, Card, Badge, Form, Button } from "react-bootstrap";
import PageHeader from "../component/PageHeader";

const NewsDetailsPage = () => {

  const navigate = useNavigate();
  const { id } = useParams();

  // ================= SAMPLE POSTS =================
  const posts = [
    {
      id: "1",
      title: "A guide to online banking for credit cards and banking",
      category: "Banking",
      tags: ["Banking", "Credit Card"],
      date: "27 Sep, 2025",
      image: "/images/card-img-6.jpg",
      content: "Online banking has become an essential part of managing finances."
    },
    {
      id: "2",
      title: "Online banking strategies for mortgage",
      category: "Mortgage",
      tags: ["Mortgage"],
      date: "22 Sep, 2025",
      image: "/images/card-img-7.jpg",
      content: "Mortgage services are now easier with digital banking."
    }
  ];

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const [comments, setComments] = useState([
    { name: "Olivia", text: "Very helpful article!" },
    { name: "Everly", text: "Great explanation." }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    comment: ""
  });

  const currentPost = posts.find(post => post.id === id) || posts[0];

  // ================= RELATED POSTS FILTER =================
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory ? post.category === selectedCategory : true;
      const matchesTag = selectedTag ? post.tags.includes(selectedTag) : true;
      return matchesSearch && matchesCategory && matchesTag && post.id !== currentPost.id;
    });
  }, [search, selectedCategory, selectedTag, currentPost.id]);

  // ================= ADD COMMENT =================
  const handleCommentSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.comment) return;

    setComments([...comments, {
      name: formData.name,
      text: formData.comment
    }]);

    setFormData({
      name: "",
      email: "",
      phone: "",
      website: "",
      comment: ""
    });
  };

  return (
    <>
            <PageHeader title="News details" breadcrumb="News details" />
     

      {/* MAIN CONTENT */}
      <section className="bg-black text-white py-5">
        <Container>
          <Row>

            {/* LEFT CONTENT */}
            <Col md={8}>
              <Card className="bg-dark border-secondary text-white">
                <div style={{ position: "relative" }}>
                  <Card.Img src={currentPost.image} />
                  <Badge bg="danger"
                    style={{ position: "absolute", top: 15, left: 15 }}>
                    {currentPost.date}
                  </Badge>
                </div>

                <Card.Body>
                  <p className="text-secondary small">
                    By Admin | ({comments.length}) Comment
                  </p>

                  <h3>{currentPost.title}</h3>
                  <p className="text-secondary mt-3">{currentPost.content}</p>

                  <h5 className="mt-4">Conclusion</h5>
                  <p className="text-secondary">
                    Online banking continues to grow with digital innovations.
                  </p>

                  {/* TAGS */}
                  <div className="mt-4">
                    {currentPost.tags.map((tag, i) => (
                      <Badge
                        key={i}
                        bg="secondary"
                        className="me-2"
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          setSelectedTag(tag);
                        }}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Card.Body>
              </Card>

              {/* COMMENTS */}
              <div className="mt-5">
                <h4>{comments.length} Comments</h4>

                {comments.map((c, i) => (
                  <div key={i} className="border-bottom py-3">
                    <strong>{c.name}</strong>
                    <p className="text-secondary">{c.text}</p>
                  </div>
                ))}
              </div>

              {/* ADD COMMENT */}
              <div className="mt-5">
                <h4>Leave A Comment</h4>

                <Form onSubmit={handleCommentSubmit} className="mt-3">

                  <Row>
                    <Col md={6}>
                      <Form.Control
                        placeholder="Name"
                        className="bg-dark text-white border-secondary mb-3"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </Col>

                    <Col md={6}>
                      <Form.Control
                        placeholder="Email"
                        className="bg-dark text-white border-secondary mb-3"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                    </Col>
                  </Row>

                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Your Comment"
                    className="bg-dark text-white border-secondary mb-3"
                    value={formData.comment}
                    onChange={(e) =>
                      setFormData({ ...formData, comment: e.target.value })
                    }
                  />

                  <Button variant="danger">Post A Comment</Button>
                </Form>
              </div>

            </Col>

            {/* RIGHT SIDEBAR */}
            <Col md={4}>
              {/* SEARCH */}
              <div className="mb-4">
                <h5>Search</h5>
                <Form.Control
                  placeholder="Search"
                  className="bg-dark text-white border-secondary"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* CATEGORIES */}
              <div className="mb-4">
                <h5>Categories</h5>
                {["Banking", "Mortgage"].map((cat, i) => (
                  <div
                    key={i}
                    style={{
                      cursor: "pointer",
                      color: selectedCategory === cat ? "#ff0000" : "#aaa"
                    }}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    • {cat}
                  </div>
                ))}
              </div>

              {/* RELATED POSTS */}
              <div>
                <h5>Related News</h5>
                {filteredPosts.map(post => (
                  <div
                    key={post.id}
                    className="mb-3"
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate(`/news/${post.id}`)}
                  >
                    <strong>{post.title}</strong>
                    <p className="text-secondary small">{post.date}</p>
                  </div>
                ))}
              </div>

            </Col>

          </Row>
        </Container>
      </section>
    </>
  );
};

export default NewsDetailsPage;