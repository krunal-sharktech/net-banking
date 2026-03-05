import PageHeader from "../component/PageHeader";
import { Container, Row , Col , Button , Form } from "react-bootstrap"
import { useState } from "react";

const CreditCardApplyForm = () => {

    const [formData, setFormData] = useState({
  firstName: "",
  middleName: "",
  lastName: "",
  dateOfBirth: "",
  taxId: "",
  isCitizen: "",
  address1: "",
  address2: "",
  zipCode: "",
  city: "",
  province: "",
  email: "",
  phone: "",
  employmentStatus: "",
  annualIncome: "",
  monthlyPayment: "",
  bankAccount: "",
  agreeTerms: false,
  agreePolicy: false
});

const handleChange = (e) => {
  const { name, value, type, checked } = e.target;

  setFormData({
    ...formData,
    [name]: type === "checkbox" ? checked : value
  });
};
const handleSubmit = async (e) => {
  e.preventDefault();

  const response = await fetch(
    "http://localhost:5000/api/card-applications",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    }
  );

  if (response.ok) {
    alert("Application submitted successfully");
  } else {
    alert("Something went wrong");
  }
};



    return(
            <>
                <PageHeader title="Apply for credit card"
                            breadcrumb="Apply for credit card" />

{/* section 1 */}
<section className="container-fluid bg-black text-white py-5">
      <Container className="py-5">
        <Row className="align-items-center g-5">

          <Col lg={5} md={12}>
            <h6 className="fw-semibold mb-3">Cash back card</h6>

              <div className="mb-3">
              <img
                src="/images/card-6.jpg"
                alt="Credit Card"
                className="img-fluid rounded-4 shadow-lg"
              />
            </div>
  

            <div className="d-flex align-items-center mt-3">
              <span className="text-warning me-2">★★★★★</span>
              <small className="text-muted">(4.9) 258 Reviews</small>
            </div>
          </Col>

          <Col lg={7} md={12}>
            <h1 className="display-4 fw-bold mb-4">
              Earn up to 5% cash back
            </h1>

            <p className="text-white lh-lg mb-4">
              As you make purchases using your cash back credit card, the cash
              back rewards accumulate based on the percentage offered. For
              example, if you spend $100 on eligible purchases and the cash
              back rate is 1%, you would earn $1 in cash back rewards.
            </p>

            <div className="d-flex align-items-center gap-4 flex-wrap mb-4">
              <Button variant="danger" className="px-4 py-2">
                Apply Now →
              </Button>

              <div className="d-flex flex-column">
                <small className="text-white">Call our consultant</small>
                <span className="fw-bold fs-5">+1 (878)-753-9922</span>
              </div>
            </div>

            <div className="d-flex justify-content-between flex-wrap mt-4 pt-3 border-top border-secondary">
              <div className="mb-2 me-4">
                <span className="fw-semibold">Annual Fee:</span> $100
              </div>
              <div className="mb-2 me-4">
                <span className="fw-semibold">Purchase Rate:</span> 9.99%
              </div>
              <div className="mb-2">
                Get a decision in as little as 60 seconds.
              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </section>

        {/* section 2 form */}

<section className="container-fluid bg-black text-white py-5">
  <Container className="py-5">

<Form onSubmit={handleSubmit}>

  {/* Personal Information */}
  <h2 className="mb-4">Personal information</h2>

  <Row className="g-4 mb-4">
    <Col md={4}>
      <Form.Control
        name="firstName"
        value={formData.firstName}
        onChange={handleChange}
        type="text"
        placeholder="First name"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
    <Col md={4}>
      <Form.Control
        name="middleName"
        value={formData.middleName}
        onChange={handleChange}
        type="text"
        placeholder="Middle name"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
    <Col md={4}>
      <Form.Control
        name="lastName"
        value={formData.lastName}
        onChange={handleChange}
        type="text"
        placeholder="Last name"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
  </Row>

  <Row className="g-4 mb-4">
    <Col md={6}>
      <Form.Control
        name="dateOfBirth"
        value={formData.dateOfBirth}
        onChange={handleChange}
        type="text"
        placeholder="Date of birth (DD/MM/YYYY)"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
    <Col md={6}>
      <Form.Control
        name="taxId"
        value={formData.taxId}
        onChange={handleChange}
        type="text"
        placeholder="SSN or individual TAX ID"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
  </Row>

  <div className="mb-5">
    <p>Are you a USA Citizen?</p>
    <Form.Check
      inline
      label="Yes"
      type="radio"
      name="isCitizen"
      value="Yes"
      onChange={handleChange}
    />
    <Form.Check
      inline
      label="No"
      type="radio"
      name="isCitizen"
      value="No"
      onChange={handleChange}
    />
  </div>

  {/* Contact */}
  <h2 className="mb-4">Contact information</h2>

  <Row className="g-4 mb-4">
    <Col md={6}>
      <Form.Control
        name="address1"
        value={formData.address1}
        onChange={handleChange}
        type="text"
        placeholder="Residential Address 1"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
    <Col md={6}>
      <Form.Control
        name="address2"
        value={formData.address2}
        onChange={handleChange}
        type="text"
        placeholder="Residential Address 2"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
  </Row>

  <Row className="g-4 mb-4">
    <Col md={4}>
      <Form.Control
        name="zipCode"
        value={formData.zipCode}
        onChange={handleChange}
        type="text"
        placeholder="ZIP code"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
    <Col md={4}>
      <Form.Control
        name="city"
        value={formData.city}
        onChange={handleChange}
        type="text"
        placeholder="City"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
    <Col md={4}>
      <Form.Control
        name="province"
        value={formData.province}
        onChange={handleChange}
        type="text"
        placeholder="Province"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
  </Row>

  <Row className="g-4 mb-5">
    <Col md={6}>
      <Form.Control
        name="email"
        value={formData.email}
        onChange={handleChange}
        type="email"
        placeholder="Email address"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
    <Col md={6}>
      <Form.Control
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        type="text"
        placeholder="Telephone number"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
  </Row>

  {/* Financial */}
  <h2 className="mb-4">Financial information</h2>

  <Row className="g-4 mb-4">
    <Col md={6}>
      <Form.Select
        name="employmentStatus"
        value={formData.employmentStatus}
        onChange={handleChange}
        className="bg-black text-white border-secondary"
      >
        <option value="">Employment Status</option>
        <option>Employed</option>
        <option>Self-employed</option>
      </Form.Select>
    </Col>
    <Col md={6}>
      <Form.Control
        name="annualIncome"
        value={formData.annualIncome}
        onChange={handleChange}
        type="text"
        placeholder="Total annual income"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
  </Row>

  <Row className="g-4 mb-5">
    <Col md={6}>
      <Form.Control
        name="monthlyPayment"
        value={formData.monthlyPayment}
        onChange={handleChange}
        type="text"
        placeholder="Monthly payment"
        className="bg-transparent text-white border-secondary"
      />
    </Col>
    <Col md={6}>
      <Form.Select
        name="bankAccount"
        value={formData.bankAccount}
        onChange={handleChange}
        className="bg-black text-white border-secondary"
      >
        <option value="">Do you have bank account?</option>
        <option>Yes</option>
        <option>No</option>
      </Form.Select>
    </Col>
  </Row>

  <Form.Check
    name="agreeTerms"
    checked={formData.agreeTerms}
    onChange={handleChange}
    type="checkbox"
    className="mb-3"
    label="Agree to terms"
  />

  <Form.Check
    name="agreePolicy"
    checked={formData.agreePolicy}
    onChange={handleChange}
    type="checkbox"
    className="mb-4"
    label="Agree to policy"
  />

  <Button type="submit" variant="danger" className="px-5 py-2">
    Agree & Submit →
  </Button>

</Form>


  </Container>
</section>

</>
    )
};

export default CreditCardApplyForm;