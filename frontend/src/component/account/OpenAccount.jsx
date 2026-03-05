import { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import PageHeader from "../PageHeader";


export default function OpenAccount() {
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    taxType: "",
    taxId: "",
    idType: "",
    idNumber: "",
    stateIssue: "",
    expirationDate: "",
    dateOfBirth: "",
    citizenship: "",
    email: "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zipCode: "",
    profession: "",
    agreeTerms: false
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName) newErrors.firstName = "Required";
    if (!formData.lastName) newErrors.lastName = "Required";
    if (!formData.email) newErrors.email = "Required";
    if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Invalid Email";
    if (!formData.agreeTerms) newErrors.agreeTerms = "You must agree";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    await fetch("http://localhost:5000/api/open-account", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    alert("Submitted successfully");
  };

  return (
    <>
    <PageHeader title="Open Account" breadcrumb="Open Account"/>
    <section className="bg-black text-white py-5">
      <Container>
        <h2 className="text-center mb-5">Open a Torado account</h2>

        <Form onSubmit={handleSubmit}>
          <Row className="g-4">

            <Col md={4}>
              <Form.Label>First name *</Form.Label>
              <Form.Control
                name="firstName"
                onChange={handleChange}
                isInvalid={errors.firstName}
              />
            </Col>

            <Col md={4}>
              <Form.Label>Middle name</Form.Label>
              <Form.Control name="middleName" onChange={handleChange} />
            </Col>

            <Col md={4}>
              <Form.Label>Last name *</Form.Label>
              <Form.Control
                name="lastName"
                onChange={handleChange}
                isInvalid={errors.lastName}
              />
            </Col>

            <Col md={6}>
              <Form.Label>Tax Type</Form.Label>
              <Form.Select name="taxType" onChange={handleChange}>
                <option value="">Select</option>
                <option>Social security number</option>
                <option>Individual tax identification number</option>
              </Form.Select>
            </Col>

            <Col md={6}>
              <Form.Label>Tax ID</Form.Label>
              <Form.Control name="taxId" onChange={handleChange} />
            </Col>

            <Col md={6}>
              <Form.Label>ID Type</Form.Label>
              <Form.Control name="idType" onChange={handleChange} />
            </Col>

            <Col md={6}>
              <Form.Label>ID Number</Form.Label>
              <Form.Control name="idNumber" onChange={handleChange} />
            </Col>

            <Col md={6}>
              <Form.Label>State Issue</Form.Label>
              <Form.Control name="stateIssue" onChange={handleChange} />
            </Col>

            <Col md={6}>
              <Form.Label>Expiration Date</Form.Label>
              <Form.Control type="date" name="expirationDate" onChange={handleChange} />
            </Col>

            <Col md={6}>
              <Form.Label>Date of Birth</Form.Label>
              <Form.Control type="date" name="dateOfBirth" onChange={handleChange} />
            </Col>

            <Col md={6}>
              <Form.Label>Citizenship</Form.Label>
              <Form.Control name="citizenship" onChange={handleChange} />
            </Col>

            <Col md={6}>
              <Form.Label>Email *</Form.Label>
              <Form.Control
                name="email"
                onChange={handleChange}
                isInvalid={errors.email}
              />
            </Col>

            <Col md={6}>
              <Form.Label>Phone</Form.Label>
              <Form.Control name="phone" onChange={handleChange} />
            </Col>

            <Col md={6}>
              <Form.Label>Address 1</Form.Label>
              <Form.Control name="address1" onChange={handleChange} />
            </Col>

            <Col md={6}>
              <Form.Label>Address 2</Form.Label>
              <Form.Control name="address2" onChange={handleChange} />
            </Col>

            <Col md={4}>
              <Form.Label>City</Form.Label>
              <Form.Control name="city" onChange={handleChange} />
            </Col>

            <Col md={4}>
              <Form.Label>State</Form.Label>
              <Form.Control name="state" onChange={handleChange} />
            </Col>

            <Col md={4}>
              <Form.Label>Zip Code</Form.Label>
              <Form.Control name="zipCode" onChange={handleChange} />
            </Col>

            <Col md={6}>
              <Form.Label>Profession</Form.Label>
              <Form.Control name="profession" onChange={handleChange} />
            </Col>

            <Col md={12}>
              <Form.Check
                type="checkbox"
                label="I agree to all terms and conditions"
                name="agreeTerms"
                onChange={handleChange}
              />
            </Col>

            <Col md={12}>
              <Button type="submit" variant="danger">
                Open Account
              </Button>
            </Col>

          </Row>
        </Form>
      </Container>
    </section>
    </>
  );
}
