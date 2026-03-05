import { useEffect, useState } from "react"
import { Container, Row, Col, Card, Button, Pagination } from "react-bootstrap"
import axios from "axios"
import { Link } from "react-router-dom"
import PageHeader from "../component/PageHeader"

const API = "http://localhost:5000/api/blogs"

const News = () => {
  const [blogs, setBlogs] = useState([])
  const [currentPage, setCurrentPage] = useState(1)

  const blogsPerPage = 6

  const fetchBlogs = async () => {
    const res = await axios.get(API)
    setBlogs(res.data)
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

  const indexOfLast = currentPage * blogsPerPage
  const indexOfFirst = indexOfLast - blogsPerPage
  const currentBlogs = blogs.slice(indexOfFirst, indexOfLast)

  const totalPages = Math.ceil(blogs.length / blogsPerPage)

  return (
    <>
    <PageHeader title="News" breadcrumb="News" />
    <section className="py-5 bg-dark text-white">
      <Container>
        <h2 className="mb-4">News</h2>

<Row>
  {currentBlogs.map((blog) => (
    <Col md={4} className="mb-4" key={blog._id}>
      <Card
        className="h-100 shadow"
        style={{
          borderRadius: "18px",
          overflow: "hidden",
          border: "none",
          transition: "transform 0.3s ease"
        }}
      >
        <div style={{ position: "relative" }}>
          <Card.Img
            variant="top"
            src={`http://localhost:5000/uploads/${blog.image}`}
            style={{ height: "220px", objectFit: "cover" }}
          />

          {/* 🔴 Red Date Badge */}
          <div
            style={{
              position: "absolute",
              top: "15px",
              left: "15px",
              background: "#ff1e1e",
              color: "white",
              padding: "6px 14px",
              fontSize: "13px",
              fontWeight: "600",
              borderRadius: "6px"
            }}
          >
            {new Date(blog.createdAt).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric"
            })}
          </div>
        </div>

        <Card.Body
          style={{
            backgroundColor: "#062f2f",
            color: "white",
            padding: "25px"
          }}
        >
          <div style={{ fontSize: "14px", opacity: 0.8 }}>
            By: Admin | (0) Comment
          </div>

          <Card.Title className="mt-3" style={{ fontWeight: "600" }}>
            {blog.title}
          </Card.Title>

          <div className="mt-3">
            <Link
              to={`/news/${blog.slug}`}
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "500"
              }}
            >
              Read More →
            </Link>
          </div>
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
                active={index + 1 === currentPage}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </Pagination.Item>
            ))}
          </Pagination>
        )}
      </Container>
    </section>
    </>
)
}

export default News;