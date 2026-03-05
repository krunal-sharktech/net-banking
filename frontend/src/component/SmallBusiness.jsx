import "../component/PageHeader.css"
import { Container , Row , Col , Button } from "react-bootstrap";

const SmallBusiness = () => {

     const features = [
    {
      title: "Check your customers credit",
      desc: "Enim sodales vulputate eu turpis et habitant. Non lectus feugiat sem nam eu lectus. Duis sit egestas urna morbi quis egestas scelerisque ullamcorper adipiscing.",
      img: "./images/card-img-1.jpg",
    },
    {
      title: "Debt collection for small business",
      desc: "Enim sodales vulputate eu turpis et habitant. Non lectus feugiat sem nam eu lectus. Duis sit egestas urna morbi quis egestas scelerisque ullamcorper adipiscing.",
      img: "./images/card-img-2.jpg",
    },
    {
      title: "manage your business credit",
      desc: "Enim sodales vulputate eu turpis et habitant. Non lectus feugiat sem nam eu lectus. Duis sit egestas urna morbi quis egestas scelerisque ullamcorper adipiscing.",
      img: "./images/card-img-3.jpg",
    },
  ];

    const serviceList   = [
    {
      number: "01",
      title: "Business credit and financing",
      desc: "Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.",
    },
    {
      number: "02",
      title: "Mobile banking",
      desc: "Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.",
    },
    {
      number: "03",
      title: "Online Banking",
      desc: "Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.",
    },
    {
      number: "04",
      title: "Cash management solutions",
      desc: "Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.",
    },
  ];

  const accounts = [
    {
      title: "Basic Business Checking",
      desc1:
        "A et auctor id scelerisque semper. Suspendisse ullamcorper quis sapien elementum dui mattis pellentesque laoreet.",
      desc2:
        "Lacus ultrices egestas purus eget facilisis justo dignissim. Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.",
    },
    {
      title: "Business Interest Checking",
      desc1:
        "A et auctor id scelerisque semper. Suspendisse ullamcorper quis sapien elementum dui mattis pellentesque laoreet.",
      desc2:
        "Lacus ultrices egestas purus eget facilisis justo dignissim. Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.",
    },
  ];

    const steps = [
    {
      number: "01",
      title: "Gather required documentation",
      desc: "Lacus ultrices egestas purus eget facilisis justo dignissim. Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique.",
    },
    {
      number: "02",
      title: "Visit the bank or apply online",
      desc: "Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.",
    },
    {
      number: "03",
      title: "Receive account details and access",
      desc: "Lacus ultrices egestas purus eget facilisis justo dignissim. Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique.",
    },
  ];


   const services = [
    {
      title: "Banking service evolved",
      desc: "Small business banking offers a range of services and support to help businesses manage.",
    },
    {
      title: "Funding for your business",
      desc: "Small business banking offers a range of services and support to help businesses manage.",
    },
    {
      title: "Business card rewards",
      desc: "Small business banking offers a range of services and support to help businesses manage.",
    },
    {
      title: "Payments taken ease",
      desc: "Small business banking offers a range of services and support to help businesses manage.",
    },
  ];

    return(
        <>
            {/* pageheader */}


            {/* section 1 */}
    <section className="page-header">
      <div className="page-header-container">     
        <div className="page-header-content">
          <h1>Small business </h1>
          <p>
            <br /> Home  | Small business
          </p>
        </div>
        <div className="page-header-image">
          <img 
            src="/images/br-18.jpg" 
            alt="Header Background"
          />
        </div>

      </div>
    </section>
     <section className="py-5 bg-black text-white">
      <Container>
        <Row className="align-items-start">
          <Col lg={6} className="mb-5 mb-lg-0">

            <h2
              className="fw-bold mb-4"
              style={{ fontSize: "42px", lineHeight: "1.2" }}
            >
              Smart advice for your <br />
              small business banking
            </h2>

            <p
              className="text-secondary mb-4"
              style={{ fontSize: "15px", lineHeight: "1.7" }}
            >
              Small business banking refers to financial services and products
              specifically designed for small businesses. It caters to the
              unique banking needs of entrepreneurs, startups, and
              small-scale enterprises. Small business banking offers a range of
              services and support to help businesses manage their finances,
              access credit, and streamline their banking operations.
            </p>

            <Button
              style={{
                backgroundColor: "#ff0000",
                border: "none",
                padding: "10px 25px",
                fontWeight: "500",
              }}
            >
              Open An Account
            </Button>

          </Col>

          {/* RIGHT SIDE */}
          <Col lg={6}>
            <Row>
              {services.map((item, index) => (
                <Col md={6} className="mb-4" key={index}>
                  <div
                    className="h-100"
                    style={{
                      background:
                        "linear-gradient(145deg, #053b3f, #062f32)",
                      borderRadius: "15px",
                      padding: "30px",
                      border: "1px solid #0a4f55",
                    }}
                  >
                    <h5 className="fw-semibold mb-3">
                      {item.title}
                    </h5>

                    <p
                      className="text-light"
                      style={{
                        fontSize: "14px",
                        lineHeight: "1.6",
                        opacity: 0.8,
                      }}
                    >
                      {item.desc}
                    </p>

                    <div
                      style={{
                        marginTop: "15px",
                        fontWeight: "500",
                        cursor: "pointer",
                      }}
                    >
                      Get Started →
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>

        </Row>
      </Container>
    </section>

      <section className="py-5 bg-black text-white">
      <Container>
        <Row className="align-items-center">

          {/* LEFT IMAGE */}
          <Col lg={6} className="mb-4 mb-lg-0 text-center">
            <img
              src="./images/banking-3.jpg"
              alt="business woman"
              className="img-fluid"
              style={{
                borderRadius: "18px",
                maxWidth: "90%",
              }}
            />
          </Col>

          {/* RIGHT CONTENT */}
          <Col lg={6}>

            <h2
              className="fw-bold mb-3"
              style={{
                fontSize: "42px",
                lineHeight: "1.2",
              }}
            >
              How to open a small <br />
              business account
            </h2>

            <p
              className="mb-4"
              style={{
                fontSize: "15px",
                color: "#bbb",
              }}
            >
              To open a small business account, you can follow these general steps
            </p>

            {steps.map((step, index) => (
              <div
                key={index}
                className="mb-4 pb-4"
                style={{
                  borderBottom:
                    index !== steps.length - 1
                      ? "1px solid #333"
                      : "none",
                }}
              >
                <div className="d-flex">

                  <div
                    className="me-3"
                    style={{
                      fontWeight: "600",
                      minWidth: "35px",
                      color: "#bbb",
                    }}
                  >
                    {step.number}
                  </div>

                  <div>
                    <h6 className="fw-semibold mb-2">
                      {step.title}
                    </h6>

                    <p
                      style={{
                        fontSize: "14px",
                        color: "#aaa",
                        lineHeight: "1.6",
                        marginBottom: "0",
                      }}
                    >
                      {step.desc}
                    </p>
                  </div>

                </div>
              </div>
            ))}

          </Col>

        </Row>
      </Container>
    </section>

     <section
      className="py-5 text-white"
      style={{
        background: "linear-gradient(90deg, #1f1f1f, #2c2c2c)",
      }}
    >
      <Container>

        {/* Heading */}
        <Row className="mb-5 text-center">
          <Col>
            <h2
              className="fw-bold"
              style={{ fontSize: "42px" }}
            >
              Small business checking accounts
            </h2>
          </Col>
        </Row>

        {/* Cards */}
        <Row>
          {accounts.map((item, index) => (
            <Col lg={6} className="mb-4" key={index}>
              <div
                className="h-100"
                style={{
                  backgroundColor: "#111",
                  borderRadius: "18px",
                  padding: "40px",
                  border: "1px solid #333",
                }}
              >
                <h4 className="fw-semibold mb-4">
                  {item.title}
                </h4>

                <p
                  className="fw-semibold"
                  style={{
                    fontSize: "15px",
                    lineHeight: "1.7",
                  }}
                >
                  {item.desc1}
                </p>

                <p
                  style={{
                    fontSize: "14px",
                    color: "#bbb",
                    lineHeight: "1.7",
                  }}
                >
                  {item.desc2}
                </p>

                <Button
                  style={{
                    backgroundColor: "#ff0000",
                    border: "none",
                    padding: "10px 25px",
                    fontWeight: "500",
                    marginTop: "15px",
                  }}
                >
                  Open An Account
                </Button>

              </div>
            </Col>
          ))}
        </Row>

      </Container>
    </section>

 
    <section className="py-5 bg-black text-white">
      <Container>
        <Row className="align-items-center">

          {/* LEFT SIDE */}
          <Col lg={6} className="mb-5 mb-lg-0">
            <h2
              className="fw-bold mb-4"
              style={{ fontSize: "42px", lineHeight: "1.2" }}
            >
              Additional small business <br />
              banking services
            </h2>

            {serviceList.map((item, index) => (
              <div
                key={index}
                className="mb-4"
                style={{
                  background: "linear-gradient(145deg, #063c3f, #052f32)",
                  borderRadius: "15px",
                  padding: "25px",
                  border: "1px solid #0a4f55",
                }}
              >
                <div className="d-flex align-items-start">

                  <div
                    className="me-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: "50px",
                      height: "50px",
                      borderRadius: "50%",
                      border: "2px solid red",
                      fontWeight: "600",
                    }}
                  >
                    {item.number}
                  </div>

                  <div>
                    <h6 className="fw-semibold mb-2">
                      {item.title}
                    </h6>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "#bbb",
                        lineHeight: "1.6",
                        marginBottom: "0",
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </Col>

          {/* RIGHT IMAGE */}
          <Col lg={6} className="text-center">
            <img
              src="./images/step-img.jpg"
              alt="business woman"
              className="img-fluid"
              style={{
                borderRadius: "20px",
                maxWidth: "90%",
              }}
            />
          </Col>

        </Row>
      </Container>
    </section>
    

     <section className="py-5 bg-black text-white">
      <Container>

        {/* Heading */}
        <Row className="mb-5 text-center">
          <Col>
            <h2
              className="fw-bold"
              style={{ fontSize: "42px" }}
            >
              Experience helps your small business grow
            </h2>
          </Col>
        </Row>

        {/* Cards */}
        <Row>
          {features.map((item, index) => (
            <Col lg={4} md={6} className="mb-4" key={index}>
              <div
                className="h-100"
                style={{
                  backgroundColor: "#111",
                  borderRadius: "18px",
                  border: "1px solid #333",
                  overflow: "hidden",
                }}
              >
                {/* Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="img-fluid"
                  style={{
                    width: "100%",
                    height: "220px",
                    objectFit: "cover",
                  }}
                />

                {/* Content */}
                <div style={{ padding: "25px" }}>
                  <h5 className="fw-semibold mb-3">
                    {item.title}
                  </h5>

                  <p
                    style={{
                      fontSize: "14px",
                      color: "#bbb",
                      lineHeight: "1.6",
                    }}
                  >
                    {item.desc}
                  </p>
                </div>

              </div>
            </Col>
          ))}
        </Row>

      </Container>
    </section>

            <section className="py-5 bg-black">
      <Container>

        <div
          className="p-5 text-white overflow-hidden"
          style={{
            borderRadius: "20px",
            background:
              "linear-gradient(90deg, #1f2937 0%, #1e3a8a 50%, #2b2b2b 100%)",
          }}
        >
          <Row className="align-items-center">

            {/* LEFT SIDE */}
            <Col lg={6}>
              <h2
                className="fw-bold mb-4"
                style={{
                  fontSize: "42px",
                  lineHeight: "1.2",
                }}
              >
                Do all your banking safely <br />
                and conveniently through <br />
                our mobile app
              </h2>

              <div className="d-flex align-items-center flex-wrap mt-4">
                <span
                  className="me-3"
                  style={{ fontSize: "16px", color: "#ccc" }}
                >
                  Download now:
                </span>

                <a href="#" className="me-3 mb-2">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Google Play"
                    style={{ height: "45px" }}
                  />
                </a>

                <a href="#" className="mb-2">
                  <img
                    src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                    alt="App Store"
                    style={{ height: "45px" }}
                  />
                </a>
              </div>
            </Col>

            {/* RIGHT SIDE IMAGE */}
            <Col
              lg={6}
              className="text-end mt-4 mt-lg-0"
              style={{ position: "relative" }}
            >
              <img
                src="./images/app-bg-3.jpg"
                alt="Mobile App"
                className="img-fluid"
                style={{
                  maxHeight: "420px",
                  objectFit: "contain",
                }}
              />
            </Col>

          </Row>
        </div>

      </Container>
    </section>


    
    


        </>
    )
};

export default SmallBusiness;