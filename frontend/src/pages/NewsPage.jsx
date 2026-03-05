import { useState, useMemo } from "react";
import { Container, Row, Col, Card, Form, Button, Badge } from "react-bootstrap";
import PageHeader from "../component/PageHeader";

const NewsPage = () => {

  const postsData = [
    { id: 1, title: "Guide to online banking", category: "Banking", tags: ["Banking"], date: "27 Sep, 2025", image: "/images/card-img-6.jpg" },
    { id: 2, title: "Credit cards & Personal loans", category: "Credit Card", tags: ["Credit Card"], date: "25 Sep, 2025", image: "/images/card-img-7.jpg" },
    { id: 3, title: "Mortgage solutions", category: "Mortgage", tags: ["Mortgage"], date: "22 Sep, 2025", image: "/images/card-img-8.jpg" },
    { id: 4, title: "Personal loan guide", category: "Personal loan", tags: ["Personal loan"], date: "20 Sep, 2025", image: "/images/card-img-9.jpg" },
    { id: 5, title: "Security in online banking", category: "Security", tags: ["Security"], date: "18 Sep, 2025", image: "/images/card-img-10.jpg" },
  ];

  const categories = ["Banking", "Credit Card", "Mortgage", "Personal loan", "Security"];
  const tags = ["Banking", "Mortgage", "Security", "Personal loan", "Credit Card"];

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 4;

  // ================= FILTER LOGIC =================
  const filteredPosts = useMemo(() => {
    return postsData.filter((post) => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory ? post.category === selectedCategory : true;
      const matchesTag = selectedTag ? post.tags.includes(selectedTag) : true;

      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [searchTerm, selectedCategory, selectedTag]);

  // ================= PAGINATION =================
  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
   <>
   <PageHeader title="News" breadcrumb="News" />
   <section className="bg-black text-white py-5">
      <Container>
        <Row>

          {/* ================= SIDEBAR ================= */}
          <Col md={4}>

            {/* Search */}
            <div className="mb-4">
              <h5>Search</h5>
              <Form.Control
                type="text"
                placeholder="Search"
                className="bg-dark text-white border-secondary"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            {/* Categories */}
            <div className="mb-4">
              <h5>Post Categories</h5>
              <ul className="list-unstyled">
                {categories.map((cat, i) => (
                  <li
                    key={i}
                    style={{
                      cursor: "pointer",
                      color: selectedCategory === cat ? "#ff0000" : "#aaa",
                      marginBottom: "6px"
                    }}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSelectedTag("");
                      setCurrentPage(1);
                    }}
                  >
                    • {cat}
                  </li>
                ))}
                <li
                  style={{ cursor: "pointer", color: "#ccc" }}
                  onClick={() => {
                    setSelectedCategory("");
                    setCurrentPage(1);
                  }}
                >
                  Clear Category
                </li>
              </ul>
            </div>

            {/* Tags */}
            <div>
              <h5>Tags</h5>
              {tags.map((tag, i) => (
                <Badge
                  key={i}
                  bg={selectedTag === tag ? "danger" : "secondary"}
                  className="me-2 mb-2"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setSelectedTag(tag);
                    setSelectedCategory("");
                    setCurrentPage(1);
                  }}
                >
                  {tag}
                </Badge>
              ))}
              <div
                style={{ cursor: "pointer", marginTop: "10px", color: "#ccc" }}
                onClick={() => {
                  setSelectedTag("");
                  setCurrentPage(1);
                }}
              >
                Clear Tag
              </div>
            </div>

          </Col>

          {/* ================= BLOG GRID ================= */}
          <Col md={8}>
            <Row className="gy-4">
              {currentPosts.length > 0 ? (
                currentPosts.map((post) => (
                  <Col md={6} key={post.id}>
                    <Card className="text-white bg-dark border-secondary">
                      <div style={{ position: "relative" }}>
                        <Card.Img src={post.image} />
                        <Badge
                          bg="danger"
                          style={{ position: "absolute", top: 10, left: 10 }}
                        >
                          {post.date}
                        </Badge>
                      </div>
                      <Card.Body>
                        <p className="text-secondary small">By Admin | (0) Comment</p>
                        <Card.Title>{post.title}</Card.Title>
                        <Button variant="link" className="text-white p-0">
                          Read More →
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))
              ) : (
                <p>No posts found.</p>
              )}
            </Row>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="text-center mt-4">
                {[...Array(totalPages)].map((_, index) => (
                  <Button
                    key={index}
                    variant={currentPage === index + 1 ? "danger" : "secondary"}
                    className="me-2"
                    onClick={() => setCurrentPage(index + 1)}
                  >
                    {index + 1}
                  </Button>
                ))}
              </div>
            )}

          </Col>

        </Row>
      </Container>
    </section>
    </>
  );
};

export default NewsPage;