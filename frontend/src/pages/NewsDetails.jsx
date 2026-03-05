import { useEffect, useState } from "react"
import { Container, Row, Col, Card, Form } from "react-bootstrap"
import { useParams, Link } from "react-router-dom"
import axios from "axios"
import PageHeader from "../component/PageHeader"

const API = "http://localhost:5000/api/blogs"

const NewsDetails = () => {
  const { slug } = useParams()

  const [blog, setBlog] = useState(null)
  const [allBlogs, setAllBlogs] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetchSingle()
    fetchAll()
  }, [slug])

  const fetchSingle = async () => {
    const res = await axios.get(`${API}/${slug}`)
    setBlog(res.data)
  }

  const fetchAll = async () => {
    const res = await axios.get(API)
    setAllBlogs(res.data)
  }

  if (!blog) return null

  const relatedBlogs = allBlogs
    .filter(b => b._id !== blog._id)
    .slice(0, 4)

  const filteredBlogs = allBlogs.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
    <PageHeader/>
      {/* HERO SECTION */}
      <section style={{ background: "#0b0f19", padding: "60px 0", color: "white" }}>
        <Container>
          <h2>News Details</h2>
          <div style={{ opacity: 0.7 }}>
            Home / News / {blog.title}
          </div>
        </Container>
      </section>

      {/* CONTENT */}
      <section style={{ background: "#000", padding: "60px 0", color: "white" }}>
        <Container>
          <Row>
            {/* LEFT SIDEBAR */}
            <Col md={4}>
              <Card className="mb-4" style={{ background: "#111", color: "white" }}>
                <Card.Body>
                  <h5>Search</h5>
                  <Form.Control
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </Card.Body>
              </Card>

              <Card className="mb-4" style={{ background: "#111", color: "white" }}>
                <Card.Body>
                  <h5>Related News</h5>

                  {filteredBlogs.slice(0, 4).map(item => (
                    <div key={item._id} className="mb-3">
                      <Link
                        to={`/news/${item.slug}`}
                        style={{ color: "white", textDecoration: "none" }}
                      >
                        {item.title}
                      </Link>
                    </div>
                  ))}
                </Card.Body>
              </Card>
            </Col>

            {/* RIGHT CONTENT */}
            <Col md={8}>
              <Card style={{ background: "#111", color: "white", border: "none" }}>
                <div style={{ position: "relative" }}>
                  <img
                    src={`http://localhost:5000/uploads/${blog.image}`}
                    alt=""
                    style={{
                      width: "100%",
                      height: "350px",
                      objectFit: "cover"
                    }}
                  />

                  <div
                    style={{
                      position: "absolute",
                      top: "20px",
                      left: "20px",
                      background: "#ff1e1e",
                      padding: "6px 15px",
                      borderRadius: "6px",
                      fontSize: "13px"
                    }}
                  >
                    {new Date(blog.createdAt).toDateString()}
                  </div>
                </div>

                <Card.Body>
                  <h3 className="mt-3">{blog.title}</h3>

                  <p style={{ opacity: 0.7 }}>
                    By: Admin | (0) Comment
                  </p>

                  <div style={{ marginTop: "20px" }}>
                    {blog.content}
                  </div>

                  <hr style={{ borderColor: "#333" }} />

                  <h5>Related Posts</h5>

                  <Row>
                    {relatedBlogs.map(item => (
                      <Col md={6} key={item._id} className="mb-3">
                        <Card
                          style={{
                            background: "#1a1a1a",
                            border: "none"
                          }}
                        >
                          <Card.Body>
                            <Link
                              to={`/news/${item.slug}`}
                              style={{ color: "white", textDecoration: "none" }}
                            >
                              {item.title}
                            </Link>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default NewsDetails