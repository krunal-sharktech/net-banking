// import { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Container,
//   Row,
//   Col,
//   Button,
//   Table,
//   Modal,
//   Form,
//   Spinner,
//   Image,
// } from "react-bootstrap";

// const API = "http://localhost:5000/api/case-studies";
// const BASE_URL = "http://localhost:5000";

// function AdminCaseStudies() {
//   const [caseStudies, setCaseStudies] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [show, setShow] = useState(false);
//   const [editId, setEditId] = useState(null);

//   const [formData, setFormData] = useState({
//     title: "",
//     slug: "",
//     shortDescription: "",
//     fullDescription: "",
//     category: "",
//     status: "active",
//     order: 1,
//     image: null,
//   });

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get(API);
//       setCaseStudies(response.data.data || []);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const generateSlug = (text) => {
//     return text
//       .toLowerCase()
//       .replace(/ /g, "-")
//       .replace(/[^\w-]+/g, "");
//   };

//   const handleShow = () => {
//     setEditId(null);
//     setFormData({
//       title: "",
//       slug: "",
//       shortDescription: "",
//       fullDescription: "",
//       category: "",
//       status: "active",
//       order: 1,
//       image: null,
//     });
//     setShow(true);
//   };

//   const handleClose = () => setShow(false);

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;

//     if (name === "image") {
//       setFormData({ ...formData, image: files[0] });
//     } else if (name === "title") {
//       setFormData({
//         ...formData,
//         title: value,
//         slug: generateSlug(value),
//       });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const handleSubmit = async () => {
//     try {
//       const data = new FormData();

//       Object.keys(formData).forEach((key) => {
//         if (formData[key] !== null) {
//           data.append(key, formData[key]);
//         }
//       });

//       if (editId) {
//         await axios.put(`${API}/${editId}`, data);
//       } else {
//         await axios.post(API, data);
//       }

//       fetchData();
//       handleClose();
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const handleEdit = (item) => {
//     setEditId(item._id);
//     setFormData({
//       title: item.title,
//       slug: item.slug,
//       shortDescription: item.shortDescription,
//       fullDescription: item.fullDescription,
//       category: item.category,
//       status: item.status,
//       order: item.order,
//       image: null,
//     });
//     setShow(true);
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure?")) return;

//     try {
//       await axios.delete(`${API}/${id}`);
//       fetchData();
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   return (
//     <Container fluid className="p-4">
//       <Row className="mb-3 align-items-center">
//         <Col>
//           <h4>Case Study Management</h4>
//         </Col>
//         <Col className="text-end">
//           <Button onClick={handleShow}>+ Add Case Study</Button>
//         </Col>
//       </Row>

//       {loading ? (
//         <div className="text-center">
//           <Spinner animation="border" />
//         </div>
//       ) : (
//         <Table bordered hover responsive>
//           <thead>
//             <tr>
//               <th>Image</th>
//               <th>Title</th>
//               <th>Slug</th>
//               <th>Category</th>
//               <th>Status</th>
//               <th>Order</th>
//               <th width="180">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {caseStudies.length > 0 ? (
//               caseStudies.map((item) => (
//                 <tr key={item._id}>
//                   <td>
//                     {item.image && (
//                       <Image
//                         src={`${BASE_URL}/${item.image}`}
//                         width={80}
//                         height={60}
//                         style={{ objectFit: "cover" }}
//                         rounded
//                       />
//                     )}
//                   </td>
//                   <td>{item.title}</td>
//                   <td>{item.slug}</td>
//                   <td>{item.category}</td>
//                   <td>{item.status}</td>
//                   <td>{item.order}</td>
//                   <td>
//                     <Button
//                       size="sm"
//                       variant="warning"
//                       className="me-2"
//                       onClick={() => handleEdit(item)}
//                     >
//                       Edit
//                     </Button>
//                     <Button
//                       size="sm"
//                       variant="danger"
//                       onClick={() => handleDelete(item._id)}
//                     >
//                       Delete
//                     </Button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="7" className="text-center">
//                   No case studies found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </Table>
//       )}

//       <Modal show={show} onHide={handleClose} size="lg">
//         <Modal.Header closeButton>
//           <Modal.Title>
//             {editId ? "Edit Case Study" : "Add Case Study"}
//           </Modal.Title>
//         </Modal.Header>

//         <Modal.Body>
//           <Form>
//             <Form.Group className="mb-3">
//               <Form.Label>Title</Form.Label>
//               <Form.Control
//                 name="title"
//                 value={formData.title}
//                 onChange={handleChange}
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Slug (Auto Generated)</Form.Label>
//               <Form.Control
//                 name="slug"
//                 value={formData.slug}
//                 readOnly
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Short Description</Form.Label>
//               <Form.Control
//                 name="shortDescription"
//                 value={formData.shortDescription}
//                 onChange={handleChange}
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Full Description</Form.Label>
//               <Form.Control
//                 as="textarea"
//                 rows={4}
//                 name="fullDescription"
//                 value={formData.fullDescription}
//                 onChange={handleChange}
//               />
//             </Form.Group>

//             <Row>
//               <Col>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Category</Form.Label>
//                   <Form.Control
//                     name="category"
//                     value={formData.category}
//                     onChange={handleChange}
//                   />
//                 </Form.Group>
//               </Col>

//               <Col>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Status</Form.Label>
//                   <Form.Select
//                     name="status"
//                     value={formData.status}
//                     onChange={handleChange}
//                   >
//                     <option value="active">Active</option>
//                     <option value="inactive">Inactive</option>
//                   </Form.Select>
//                 </Form.Group>
//               </Col>

//               <Col>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Order</Form.Label>
//                   <Form.Control
//                     type="number"
//                     name="order"
//                     value={formData.order}
//                     onChange={handleChange}
//                   />
//                 </Form.Group>
//               </Col>
//             </Row>

//             <Form.Group>
//               <Form.Label>Image</Form.Label>
//               <Form.Control
//                 type="file"
//                 name="image"
//                 onChange={handleChange}
//               />
//             </Form.Group>
//           </Form>
//         </Modal.Body>

//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose}>
//             Cancel
//           </Button>
//           <Button onClick={handleSubmit}>
//             {editId ? "Update" : "Create"}
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </Container>
//   );
// }

// export default AdminCaseStudies;


import { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Button,
  Table,
  Modal,
  Form,
  Spinner,
  Image,
} from "react-bootstrap";

const API = "http://localhost:5000/api/case-studies";
const BASE_URL = "http://localhost:5000";

function AdminCaseStudies() {
  const [caseStudies, setCaseStudies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);
  const [preview, setPreview] = useState(null); // New state for image preview

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    shortDescription: "",
    fullDescription: "",
    category: "",
    status: "active",
    order: 1,
    image: null,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API);
      setCaseStudies(response.data.data || []);
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .replace(/ /g, "-")
      .replace(/[^\w-]+/g, "");
  };

  const handleShow = () => {
    setEditId(null);
    setPreview(null);
    setFormData({
      title: "",
      slug: "",
      shortDescription: "",
      fullDescription: "",
      category: "",
      status: "active",
      order: 1,
      image: null,
    });
    setShow(true);
  };

  const handleClose = () => setShow(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files[0];
      setFormData({ ...formData, image: file });
      // Generate preview for the modal
      if (file) {
        setPreview(URL.createObjectURL(file));
      }
    } else if (name === "title") {
      setFormData({
        ...formData,
        title: value,
        slug: generateSlug(value),
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async () => {
    try {
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null) {
          data.append(key, formData[key]);
        }
      });

      if (editId) {
        await axios.put(`${API}/${editId}`, data);
      } else {
        await axios.post(API, data);
      }

      fetchData();
      handleClose();
    } catch (error) {
      console.error("Submit Error:", error);
    }
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setPreview(null); // Reset preview
    setFormData({
      title: item.title,
      slug: item.slug,
      shortDescription: item.shortDescription,
      fullDescription: item.fullDescription,
      category: item.category,
      status: item.status,
      order: item.order,
      image: null,
    });
    setShow(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      fetchData();
    } catch (error) {
      console.error("Delete Error:", error);
    }
  };

  // Helper function to clean image paths (Fixes the F:\ and \ bugs)
  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/80x60?text=No+Image";
    
    // 1. If it's a full disk path from your screenshot (F:\...), extract just filename
    if (imagePath.includes(':')) {
        const filename = imagePath.split('\\').pop();
        return `${BASE_URL}/uploads/${filename}`;
    }

    // 2. Clean backslashes and ensure it starts with BASE_URL/uploads
    const cleanPath = imagePath.replace(/\\/g, '/');
    if (cleanPath.startsWith('uploads/')) {
        return `${BASE_URL}/${cleanPath}`;
    }
    return `${BASE_URL}/uploads/${cleanPath}`;
  };

  return (
    <Container fluid className="p-4">
      <Row className="mb-3 align-items-center">
        <Col>
          <h4>Case Study Management</h4>
        </Col>
        <Col className="text-end">
          <Button onClick={handleShow}>+ Add Case Study</Button>
        </Col>
      </Row>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : (
        <Table bordered hover responsive>
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Slug</th>
              <th>Category</th>
              <th>Status</th>
              <th>Order</th>
              <th width="180">Action</th>
            </tr>
          </thead>
          <tbody>
            {caseStudies.length > 0 ? (
              caseStudies.map((item) => (
                <tr key={item._id}>
                  <td>
                    <Image
                      src={getImageUrl(item.image)}
                      width={80}
                      height={60}
                      style={{ objectFit: "cover" }}
                      rounded
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/80x60?text=Error";
                      }}
                    />
                  </td>
                  <td>{item.title}</td>
                  <td>{item.slug}</td>
                  <td>{item.category}</td>
                  <td>{item.status}</td>
                  <td>{item.order}</td>
                  <td>
                    <Button
                      size="sm"
                      variant="warning"
                      className="me-2"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center">
                  No case studies found
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}

      <Modal show={show} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editId ? "Edit Case Study" : "Add Case Study"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                name="title"
                value={formData.title}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Slug (Auto Generated)</Form.Label>
              <Form.Control
                name="slug"
                value={formData.slug}
                readOnly
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Short Description</Form.Label>
              <Form.Control
                name="shortDescription"
                value={formData.shortDescription}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Full Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="fullDescription"
                value={formData.fullDescription}
                onChange={handleChange}
              />
            </Form.Group>

            <Row>
              <Col>
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Control
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col>
                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col>
                <Form.Group className="mb-3">
                  <Form.Label>Order</Form.Label>
                  <Form.Control
                    type="number"
                    name="order"
                    value={formData.order}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group>
              <Form.Label>Image</Form.Label>
              <Form.Control
                type="file"
                name="image"
                onChange={handleChange}
              />
              {/* Image Preview logic */}
              {preview && (
                <div className="mt-2">
                  <p className="small mb-1 text-muted">New Image Preview:</p>
                  <Image src={preview} width={100} rounded />
                </div>
              )}
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            {editId ? "Update" : "Create"}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default AdminCaseStudies;