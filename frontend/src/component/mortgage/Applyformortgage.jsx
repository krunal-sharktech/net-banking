import PageHeader from "../PageHeader";
import { useState } from "react";
import { Container , Row , Col ,Form , Button} from "react-bootstrap"; 

const ApplyForMortgage = () => {

    const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    ssn: "",
    maritalStatus: "",
    homeAddress: "",
    unit: "",
    city: "",
    province: "",
    postalCode: "",
    phone: "",
    email: "",
    annualIncome: "",
    downPayment: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/mortgage-applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    alert("Application submitted successfully");
    setFormData({
      fullName: "",
      dob: "",
      ssn: "",
      maritalStatus: "",
      homeAddress: "",
      unit: "",
      city: "",
      province: "",
      postalCode: "",
      phone: "",
      email: "",
      annualIncome: "",
      downPayment: ""
    });
  };


    return(

        <>
            <PageHeader title = "Apply For Mortgage" breadcrumb="Apply For Mortgage" />

            {/* section 1 */}
                <section className="bg-black text-white py-5">
      <Container>

        {/* Section Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ fontSize: "48px" }}>
            Online mortgage application
          </h2>
          <p className="text-secondary mt-3" style={{ maxWidth: "700px", margin: "0 auto" }}>
            When applying for a mortgage, the following information is commonly required.
            Here’s a sample list of the information needed to complete a mortgage application form.
          </p>
        </div>

        <Row className="mt-4">

          {/* LEFT SIDE */}
          <Col lg={6}>
            <h3 className="mb-4" style={{ fontSize: "42px" }}>
              Request Type
            </h3>

            <Form.Check
              type="checkbox"
              label="Mortgage application"
              checked={formData.requestType}
              onChange={(e) =>
                setFormData({ ...formData, requestType: e.target.checked })
              }
              className="mb-3"
              style={{ fontSize: "18px" }}
            />
          </Col>

          {/* RIGHT SIDE */}
          <Col lg={6}>
            <h4 className="fw-semibold mb-4">
              I’m interested in
            </h4>

            <Form.Check
              type="checkbox"
              label="Purchasing a new home"
              className="mb-3"
              onChange={() => handleInterestedChange("new-home")}
            />

            <Form.Check
              type="checkbox"
              label="Moving my mortgage to Torado"
              className="mb-3"
              onChange={() => handleInterestedChange("move")}
            />

            <Form.Check
              type="checkbox"
              label="Refinancing my existing mortgage"
              className="mb-4"
              onChange={() => handleInterestedChange("refinance")}
            />

            <Form.Label className="mt-3">
              Down payment: (Minimum of 5%)
            </Form.Label>

            <Form.Control
              type="number"
              placeholder="Enter amount"
              value={formData.downPayment}
              onChange={(e) =>
                setFormData({ ...formData, downPayment: e.target.value })
              }
              className="bg-transparent text-white mt-2"
              style={{
                border: "1px solid #2a2a2a",
                padding: "12px"
              }}
            />
          </Col>

        </Row>

      </Container>
    </section>

    {/* section 2 */}
      <section className="bg-black text-white py-5">
      <Container>
        <h2 className="mb-5">Personal information</h2>

        <Form onSubmit={handleSubmit}>
          <Row className="g-4">

            <Col md={6}>
              <Form.Label>Full name</Form.Label>
              <Form.Control name="fullName" value={formData.fullName} onChange={handleChange} required />
            </Col>

            <Col md={6}>
              <Form.Label>Date of Birth</Form.Label>
              <Form.Control type="date" name="dob" value={formData.dob} onChange={handleChange} required />
            </Col>

            <Col md={6}>
              <Form.Label>Social Security Number</Form.Label>
              <Form.Control name="ssn" value={formData.ssn} onChange={handleChange} required />
            </Col>

            <Col md={6}>
              <Form.Label>Marital Status</Form.Label>
              <Form.Select name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} required>
                <option value="">Select</option>
                <option>Single</option>
                <option>Married</option>
              </Form.Select>
            </Col>

            <Col md={6}>
              <Form.Label>Home address</Form.Label>
              <Form.Control name="homeAddress" value={formData.homeAddress} onChange={handleChange} required />
            </Col>

            <Col md={6}>
              <Form.Label>Unit (optional)</Form.Label>
              <Form.Control name="unit" value={formData.unit} onChange={handleChange} />
            </Col>

            <Col md={6}>
              <Form.Label>City</Form.Label>
              <Form.Control name="city" value={formData.city} onChange={handleChange} required />
            </Col>

            <Col md={6}>
              <Form.Label>Province</Form.Label>
              <Form.Control name="province" value={formData.province} onChange={handleChange} required />
            </Col>

            <Col md={6}>
              <Form.Label>Postal Code</Form.Label>
              <Form.Control name="postalCode" value={formData.postalCode} onChange={handleChange} required />
            </Col>

            <Col md={6}>
              <Form.Label>Telephone Number</Form.Label>
              <Form.Control name="phone" value={formData.phone} onChange={handleChange} required />
            </Col>

            <Col md={6}>
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required />
            </Col>

            <Col md={6}>
              <Form.Label>Gross annual household income</Form.Label>
              <Form.Control name="annualIncome" value={formData.annualIncome} onChange={handleChange} required />
            </Col>

            <Col md={6}>
              <Form.Label>Down payment amount</Form.Label>
              <Form.Control name="downPayment" value={formData.downPayment} onChange={handleChange} required />
            </Col>

            <Col md={12}>
              <Button type="submit" variant="danger" className="mt-3">
                Submit Now
              </Button>
            </Col>

          </Row>
        </Form>
      </Container>
    </section>

        </>

    )

}

export default ApplyForMortgage;
