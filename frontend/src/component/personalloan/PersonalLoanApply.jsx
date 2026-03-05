import PageHeader from "../PageHeader";
import { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

const PersonalLoanApply = () => {

     const [formData, setFormData] = useState({
    firstName: "",
    dateOfBirth: "",
    phone: "",
    email: "",
    maritalStatus: "",
    homeAddress: "",
    city: "",
    postalCode: "",
    profession: "",
    organizationName: "",
    monthlyIncome: "",
    desiredAmount: "",
    loanTenure: "",
    existingEmi: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/loan/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      alert("Application Submitted Successfully");
      setFormData({
        firstName: "",
        dateOfBirth: "",
        phone: "",
        email: "",
        maritalStatus: "",
        homeAddress: "",
        city: "",
        postalCode: "",
        profession: "",
        organizationName: "",
        monthlyIncome: "",
        desiredAmount: "",
        loanTenure: "",
        existingEmi: ""
      });
    } else {
      alert("Something went wrong");
    }
  };



    return(
        <>
            <PageHeader title="Personal Loan Apply" breadcrumb="Personal Loan Apply" />

            {/* section 1 */}
            <section className="bg-black text-white py-5">
      <Container>
        <h2 className="text-center mb-5">Personal Loan Application Form</h2>

        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>First Name</Form.Label>
                <Form.Control
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>Date of Birth</Form.Label>
                <Form.Control
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>Telephone Number</Form.Label>
                <Form.Control
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>Marital Status</Form.Label>
                <Form.Select
                  name="maritalStatus"
                  value={formData.maritalStatus}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option>Single</option>
                  <option>Married</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>Home Address</Form.Label>
                <Form.Control
                  type="text"
                  name="homeAddress"
                  value={formData.homeAddress}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>City</Form.Label>
                <Form.Control
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>Postal Code</Form.Label>
                <Form.Control
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>Profession</Form.Label>
                <Form.Control
                  type="text"
                  name="profession"
                  value={formData.profession}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>Name of Organization</Form.Label>
                <Form.Control
                  type="text"
                  name="organizationName"
                  value={formData.organizationName}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>Monthly Income</Form.Label>
                <Form.Control
                  type="number"
                  name="monthlyIncome"
                  value={formData.monthlyIncome}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>Select Desired Amount</Form.Label>
                <Form.Control
                  type="number"
                  name="desiredAmount"
                  value={formData.desiredAmount}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>Loan Tenure (Months)</Form.Label>
                <Form.Select
                  name="loanTenure"
                  value={formData.loanTenure}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="12">12 Months</option>
                  <option value="24">24 Months</option>
                  <option value="36">36 Months</option>
                  <option value="60">60 Months</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-4">
                <Form.Label>Existing EMI (Monthly)</Form.Label>
                <Form.Control
                  type="number"
                  name="existingEmi"
                  value={formData.existingEmi}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <div className="text-center mt-4">
            <Button variant="danger" type="submit">
              Submit Now
            </Button>
          </div>
        </Form>
      </Container>
    </section>
            

        </>
    )
};

export default PersonalLoanApply;
