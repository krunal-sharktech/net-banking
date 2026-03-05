import { useEffect, useState } from "react"
import { Container, Table, Button, Form, Row, Col, Card } from "react-bootstrap"
import axios from "axios"

const API = "http://localhost:5000/api/blogs"

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([])
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    status: "published"
  })

  const [image, setImage] = useState(null)

  const fetchBlogs = async () => {
    const res = await axios.get(API)
    setBlogs(res.data)
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      content: "",
      status: "published"
    })
    setImage(null)
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const data = new FormData()
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key])
    })

    if (image) data.append("image", image)

    if (editingId) {
      await axios.put(`${API}/${editingId}`, data)
    } else {
      await axios.post(API, data)
    }

    resetForm()
    fetchBlogs()
  }

  const handleEdit = (blog) => {
    setEditingId(blog._id)
    setFormData({
      title: blog.title,
      description: blog.description,
      content: blog.content,
      status: blog.status
    })
  }

  const handleDelete = async (id) => {
    if (window.confirm("Delete this blog?")) {
      await axios.delete(`${API}/${id}`)
      fetchBlogs()
    }
  }

  return (
    <Container className="mt-4">
      <Row>
        <Col md={5}>
          <Card>
            <Card.Body>
              <h5>{editingId ? "Edit Blog" : "Create Blog"}</h5>

              <Form onSubmit={handleSubmit}>
                <Form.Control
                  className="mb-2"
                  name="title"
                  placeholder="Title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />

                <Form.Control
                  className="mb-2"
                  name="description"
                  placeholder="Description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />

                <Form.Control
                  className="mb-2"
                  as="textarea"
                  rows={4}
                  name="content"
                  placeholder="Content"
                  value={formData.content}
                  onChange={handleChange}
                  required
                />

                <Form.Select
                  className="mb-2"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </Form.Select>

                <Form.Control
                  className="mb-3"
                  type="file"
                  onChange={(e) => setImage(e.target.files[0])}
                />

                <Button type="submit" size="sm">
                  {editingId ? "Update" : "Save"}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={7}>
          <Card>
            <Card.Body>
              <Table striped bordered size="sm">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Image</th>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.map((blog, index) => (
                    <tr key={blog._id}>
                      <td>{index + 1}</td>
                      <td>
                        {blog.image && (
                          <img
                            src={`http://localhost:5000/uploads/${blog.image}`}
                            width="50"
                            alt=""
                          />
                        )}
                      </td>
                      <td>{blog.title}</td>
                      <td>{blog.status}</td>
                      <td>
                        <Button
                          size="sm"
                          variant="warning"
                          className="me-2"
                          onClick={() => handleEdit(blog)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => handleDelete(blog._id)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default AdminBlogs