import PageHeader from "../component/PageHeader";
import { Container , Row , Col , Button , Form } from "react-bootstrap";
import { FaEnvelope } from "react-icons/fa";
import { useState , useEffect } from "react";

const About = () => {

    const blogs = [
        { 
          title: "A guide to online banking for credit cards and banking",
          image: "/images/news-1.jpg",
          date : "27 Sep, 2025"
        },
        { 
          title: "A comprehensive guide to credit cards & Personal loans",
          image: "/images/news-2.jpg",
          date : "27 Sep, 2025"
        },
        { 
          title: "Maximizing the benefits of online banking for credit cards",
          image: "/images/news-3.jpg",
          date : "27 Sep, 2025"
        },
        { 
          title: "The power of online banking for credit & Personal loans",
          image: "/images/news-4.jpg",
          date : "27 Sep, 2025"
        },
        { 
          title: "How online banking changes credit cards & mortgage",
          image: "/images/news-5.jpg",
          date : "27 Sep, 2025"
        },
    ]

    const teamMembers =[ 
        {
            name : "Robert Hartsfield",
            role : "Chairman",
            image: "/images/team-1.jpg"
        },
        {
            name : "Evita Vernon",
            role : "Director",
            image: "/images/team-2.jpg"
        },
        {
            name : "Willium Alfanso",
            role : "Director",
            image: "/images/team-3.jpg"
        },
  
        {
            name : "Michael Ovellete",
            role : "CEO",
            image: "/images/team-4.jpg"
        },   

    ]

     const testimonials = [
  {
    name: "William Kim",
    role: "Happy Client",
    text: "Auctor duis ipsum non nibh aenean dui. Pharetra at quis et consectetur in dignissim ornare.",
    image: "/images/client-.jpg"
  },
  {
    name: "Tresa Petway",
    role: "Happy Client",
    text: "Nulla vehicula sed tortor sed volutpat. Ultrices faucibus aliquam at imperdiet gravida.",
    image: "/images/client-2.jpg"
  },
  {
    name: "John Carter",
    role: "Happy Client",
    text: "Pharetra at quis et consectetur in dignissim ornare et.",
    image: "/images/client-3.jpg"
  },
  {
    name: "Maria Stone",
    role: "Happy Client",
    text: "Ultrices faucibus aliquam at imperdiet gravida tincidunt.",
    image: "/images/client-4.jpg"
  },
  {
    name: "David Brown",
    role: "Happy Client",
    text: "Auctor duis ipsum non nibh aenean dui.",
    image: "/images/client-5.jpg"
  }
];



const [activeIndex, setActiveIndex] = useState(0);
const [customers, setCustomers] = useState(0);
const [years, setYears] = useState(0);
const [branches, setBranches] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCustomers(prev => prev < 800 ? prev + 10 : 800);
    setYears(prev => prev < 25 ? prev + 1 : 25);
    setBranches(prev => prev < 150 ? prev + 3 : 150);
  }, 30);

  return () => clearInterval(interval);
}, []);

const visibleTestimonials = [
  testimonials[activeIndex],
  testimonials[(activeIndex + 1) % testimonials.length]
];

    const cardWidth = 33.333;
        
        

    return(
        <>
        <PageHeader title="About Us" breadcrumb="About Us"/>

            {/* section 1 */}
            <section className="py-5 bg-black">
                <Container>
                    <div className="who-wrapper overflow-hidden rounded-4">
                        <Row className="g-0">
                            {/* left image */}
                            <Col lg={6}>
                                <div className="who-img h-100">
                                    <img src="/images/about.jpg" alt="Couple" className="img-fluid w-100 h-100 object-fit-cover"/>
                                </div>
                            </Col>

                            {/* right side */}
                            <Col lg={6}>
                            <div 
                              className="who-content text-white p-5 h-100 d-flex flex-column justify-content-center">
                                <h2 className="mb-4 fw-bold display-6">
                                    Who We Are
                                </h2>

                                <p className="mb-4 text-light">
                                    Welcome to “Torado” secure and user-friendly online banking platform, designed to provide convenient access to your financial accounts, including Credit Cards, Banking, Mortgage, and Personal loans. Manage your finances with ease and enjoy a seamless banking experience from the comfort of your home or on the go.
                                </p>

                                {/* profile  */}
                                <div className="d-flex align-items-center mt-4">
                                    <img 
                                    src="/images/ceo.jpg" 
                                    alt="ceo" 
                                    className="rounded-circle me-3" 
                                    width="70" 
                                    height="70" 
                                    />

                                    <div>
                                        <h6 className="mb-0 fw-bold">Christopher Propst</h6>
                                        <small className="text-secondary">Chief Executive Officer</small>
                                    </div>
                                    <div className="ms-auto text-end">
                                        <small className="text-light">Call our consultant</small>
                                        <div className="fw-bold text-danger fs-5">+1 (878)-735-9922</div> 
                                    </div>
                                </div>
                            </div>
                            </Col>
                        </Row>
                    </div>
                </Container>
            </section>

            {/* section 2 */}
            <section className="py-5  text-white" style={{backgroundColor:"#000" , padding:"100px 0"}}> 
                <Container>
                    <Row className="g-4">
                        <Col lg={6}> 
                        <div className="mission-card p-5 h-100 rounded-4 text-white" 
                        style={{
                            background:"linear-gradient(135deg, #42f2e, #064e3b)",
                            borderRadius:"20px",
                            padding:"50px",
                            color:"#fff",
                            height:"100%",
                            boxShadow:"0 20px 60px rgba(0,0,0,0.6)",
                            transition:"0.3s ease"
                        }}>
                            <h2 className="display-5 fw-bold mb-4" style={{
                                fontSize:"42px",
                                fontWeight:"700",
                                marginBottom:"25px"
                            }}>Our Mission</h2>
                            
                            <p className="fw-semibold mb-4" style={{
                                fontWeight:"600",
                                marginBottom:"20px",
                                color:"#f1f1f1"
                            }}>A et auctor id scelerisque semper. Suspendisse ullamcorper quis sapien elementum dui mattis pellentesque laoreet.</p>

                            <p className="text-light mb-0" style={{
                                color:"#dcdcdc",
                                lineHeight:"1.8"
                            }}>
                                Laculis ultrices egestas purus eget facilisis justo dignissim. Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.
                            </p>
                        </div>
                        </Col>

                        <Col>
                         <div className="mission-card p-5 h-100 rounded-4 text-white" style={{
                            background:"linear-gradient(135deg, #42f2e, #064e3b)",
                            borderRadius:"20px",
                            padding:"50px",
                            color:"#fff",
                            height:"100%",
                            boxShadow:"0 20px 60px rgba(0,0,0,0.6)",
                            transition:"0.3s ease"
                        }}>
                            <h2 className="display-5 fw-bold mb-4" style={{
                                fontSize:"42px",
                                fontWeight:"700",
                                marginBottom:"25px"}}>Our vission</h2>
                            
                            <p className="fw-semibold mb-4" style={{
                                fontWeight:"600",
                                marginBottom:"20px",
                                color:"#f1f1f1"
                            }}>
                                A et auctor id scelerisque semper. Suspendisse ullamcorper quis sapien elementum dui mattis pellentesque laoreet.
                            </p>

                            <p className="text-light mb-0" style={{
                                color:"#dcdcdc",
                                lineHeight:"1.8"
                            }}>
                                Laculis ultrices egestas purus eget facilisis justo dignissim. Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.
                            </p>
                        </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* section 3 */}
            <section className="bg-black text-white py-5" style={{paddingTop:"120px" , paddingBottom:"120px"}}>
               <Container>
                    <Row className="align-items-center g-5">

                        {/* left side */}
                        <Col lg={6}>
                            <h2 className="fw-bold mb-5" style={{fontSize:"48px" , lineHeight:"1.3"}}>
                            Easy online banking
                            </h2>
                              {/* 01 */}
                            <div className="mb-4 pb-4 border-bottom border-secondary">
                                 <h5 className="fw-semibold">
                                    <span className="me-3 text-secondary">01</span>
                                     User-friendly interface
                                 </h5>
                                    <p className="text-secondary mt-2 mb-0">
                                        Start by getting pre-approved for a mortgage, which involves providing the necessary financial information to a lender
                                    </p>
                            </div>
                    
                            {/* 02 */}
                            <div className="mb-4 pb-4 border-bottom border-secondary">
                                 <h5 className="fw-semibold">
                                    <span className="me-3 text-secondary">02</span>
                                    Account management
                                 </h5>
                                    <p className="text-secondary mt-2 mb-0">
                                        Once you find a suitable lender, you'll complete a mortgage application and provide documents such as proof of income
                                    </p>
                            </div>

                            {/* 03 */}
                            <div className="mb-4 pb-4 border-bottom border-secondary">
                                 <h5 className="fw-semibold">
                                    <span className="me-3 text-secondary">03</span>                  Mobile banking Apps
                                 </h5>
                                    <p className="text-secondary mt-2 mb-0">
                                        The lender will review your application, verify the provided information, and assess your creditworthiness and the property's value.
                                    </p>
                            </div>

                            {/* 04 */}
                            <div className="mb-4 pb-4 border-bottom border-secondary">
                                 <h5 className="fw-semibold">
                                    <span className="me-3 text-secondary">04</span>
                                     Enhanced security features
                                 </h5>
                                    <p className="text-secondary mt-2 mb-0">
                                        If approved, the lender will provide a mortgage offer outlining the terms, interest rate, loan amount, and any conditions.
                                    </p>
                            </div>
                            
                            <Button style={{backgroundColor:"#ff1e1e",
                                border:"none",
                                padding:"12px 13px",
                                fontWeight:"600",
                                borderRadius:"8px"
                            }}>
                                Apply Now
                            </Button>
                        </Col>

                        {/* right side */}
                        <Col lg={6}>
                        <div style={{position:"relative"}}>
                            {/* img */}
                            
                            <img src="/images/img-1.jpg" alt="Loan" className="img-fluid" 
                            style={{
                                borderRadius:"20px", 
                                width:"100%"}}/>

                            <img src="/images/img-2.jpg" alt="Loan" className="img-fluid shadow-lg" 
                            style={{borderRadius:"20px",
                                width:"75%",
                                position:"absolute",
                                bottom:"-150px",
                                right:"-10px"
                            }}/>
                        </div>
     
                        </Col>
                    </Row>
               </Container>
               </section>  

               {/* section small */}
               <section className="py-5" style={{
                background:"#02092b",
                padding:"120px 0",
                position:"relative",
                overflow:"hidden"
               }}>
                <Container>
                    <Row className="justify-content-center text-center">
                        <Col lg={6}>
                            <p style={{color:"#b5b5b5",
                                marginBottom:"15px"
                            }}>
                                We Welcome you to join us
                            </p>

                            <h2 style={{
                                fontSize:"56px",
                                fontWeight:"600",
                                color:"#fff",
                                marginBottom:"40px"
                            }}>
                                Start Your journey
                            </h2>

                            <div className="d-flex justify-content-center" style={{gap:"15px",
                                flexWrap:"warp"
                            }}>
                                 <div style={{ position: "relative", width: "400px" }}>
                                <FaEnvelope style={{
                                    position:"absolute",
                                    top:"41%",
                                    left:"25px",
                                    transform:"translate(-50%)",
                                    color:"#888"
                                }}/>

                                <Form.Control type="Email"
                                placeholder="Enter Your Email Address" style={{
                                    paddingLeft:"40px",
                                    height:"55px",
                                    borderRadius:"8px",
                                    backgroundColor:"transparent",
                                    border:"1px solid #333",
                                    color:"#fff"
                                }}/>
                            </div>
                            
                            <Button style={{backgroundColor:"#ff1e2d",
                                border:"none",
                                height:"55px",
                                padding:"0 35px",
                                borderRadius:"8px",
                                fontWeight:"600"
                            }}>
                                Subscribe Now
                            </Button>
                            </div>
                        </Col>
                    </Row>
                </Container>
               </section>

{/* section 4 */}

   <section style={{ background: "#000", padding: "120px 0" }}>
      <Container>
        <Row>

          {/* LEFT SIDE */}
          <Col lg={7}>
            <h2 style={{
              color: "#fff",
              fontSize: "48px",
              marginBottom: "30px"
            }}>
              What our customers say About us
            </h2>

            {/* DOTS */}
            <div style={{ marginBottom: "30px" }}>
              {testimonials.map((_, index) => (
                <span
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  style={{
                    height: "10px",
                    width: "10px",
                    background: activeIndex === index ? "#ff0000" : "#444",
                    display: "inline-block",
                    borderRadius: "50%",
                    marginRight: "10px",
                    cursor: "pointer",
                    transition: "0.3s"
                  }}
                />
              ))}
            </div>

            {/* SLIDER CARDS */}
            <Row>
              {visibleTestimonials.map((item, i) => (
                <Col lg={6} key={i}>
                  <div
                    style={{
                      background: "#111",
                      padding: "35px",
                      borderRadius: "20px",
                      color: "#fff",
                      marginBottom: "20px",
                      minHeight: "260px",
                      transition: "all 0.4s ease"
                    }}
                  >
                    <div className="d-flex align-items-center mb-3">
                      <img
                        src={item.image}
                        alt=""
                        style={{
                          width: "60px",
                          height: "60px",
                          borderRadius: "50%",
                          marginRight: "15px",
                          objectFit: "cover"
                        }}
                      />
                      <div>
                        <h5>{item.name}</h5>
                        <small style={{ color: "#aaa" }}>{item.role}</small>
                      </div>
                    </div>

                    <p style={{ color: "#ccc" }}>{item.text}</p>

                    <div style={{ color: "#ffc107" }}>
                      ★★★★★
                    </div>
                  </div>
                </Col>
              ))}
            </Row>

          </Col>

          {/* RIGHT SIDE COUNTERS */}
          <Col lg={5}>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

              <div style={{
                background: "#a5a8ff",
                padding: "30px",
                borderRadius: "20px",
                textAlign: "center"
              }}>
                <h2 style={{ fontSize: "40px", marginBottom: "10px" }}>
                  {customers}K+
                </h2>
                <p>Happy Customers</p>
              </div>

              <div style={{
                background: "#d2b59a",
                padding: "30px",
                borderRadius: "20px",
                textAlign: "center"
              }}>
                <h2 style={{ fontSize: "40px", marginBottom: "10px" }}>
                  {years}+
                </h2>
                <p>Years in banking</p>
              </div>

              <div style={{
                background: "#8ec6c5",
                padding: "30px",
                borderRadius: "20px",
                textAlign: "center"
              }}>
                <h2 style={{ fontSize: "40px", marginBottom: "10px" }}>
                  {branches}+
                </h2>
                <p>Branches</p>
              </div>

            </div>
          </Col>

        </Row>
      </Container>
    </section>

{/* section 5 */}
    <section className="py-5 bg-black text-white">
              <h1 className="text-center display-4">Management team</h1>
              <Container>
                <Row className="g-4 justify-content-center mt-5">
                    {teamMembers.map((memeber, index) => (
                        <Col  lg={4}
                              md={6}
                              key={index}
                              className={index === 3 ? "d-flex justify-content-center" : ""} >

                            <div style={{background: "#2d2d2d",
                                borderRadius:"20px",
                                overflow:"hidden",
                                boxShadow:"0 15px 40px rgba(0,0,0,0.6)",
                                transition:"0.3s ease"  
                            }}>
                                    {/* image */}
                                    <div style={{overflow:"hidden"}}>
                                        <img src={memeber.image}
                                             alt={memeber.name}
                                             style={{width:"100%",
                                                height:"320px",
                                                objectFit:"cover"
                                             }}
                                             />
                                    </div>

                                    <div style={{padding:"30px"}}>
                                        <h5 style={{color:"#ffffff", marginBottom:"5px" ,            fontSize:"30px"}}>
                                            {memeber.name}
                                        </h5>
                                        <h6 style={{color:"#fffffff" , fontSize:"20px",                   marginBottom:"0px"}}>
                                            {memeber.role}
                                            </h6>
                                    </div>

                            </div>
                        </Col>
                    ))} 

                </Row>  
              </Container>
    </section>

    {/* section 6 */}
    <section style={{ background: "#000", padding: "80px 0" }}>
          <Container>
            <div
              style={{
                background: "linear-gradient(135deg, #1a1a1a, #2b2b2b)",
                borderRadius: "20px",
                padding: "60px",
                overflow: "hidden"
              }}
            >
              <Row className="align-items-center">
    
    
                <Col lg={6} className="text-white">
                  <h1
                    style={{
                      fontSize: "42px",
                      fontWeight: "600",
                      lineHeight: "1.3"
                    }}
                  >
                    Do all your banking safely <br />
                    and conveniently <br />
                    through our mobile app
                  </h1>
    
                  <div
                    style={{
                      marginTop: "30px",
                      fontSize: "18px",
                      color: "#ddd"
                    }}
                  >
                    Download now:
                  </div>
    
                  <div
                    style={{
                      marginTop: "20px",
                      display: "flex",
                      gap: "20px",
                      flexWrap: "wrap"
                    }}
                  >
                    <img
                      src="/images/play-store.jpg"
                      alt="Google Play"
                      style={{ height: "55px", cursor: "pointer" }}
                    />
                    <img
                      src="/images/app-store.jpg"
                      alt="App Store"
                      style={{ height: "55px", cursor: "pointer" }}
                    />
                  </div>
                </Col>
    
                <Col lg={6} className="text-center mt-5 mt-lg-0">
                  <img
                    src="/images/app-bg-3.jpg"
                    alt="Mobile App"
                    style={{
                      maxWidth: "420px",
                      width: "100%"
                    }}
                  />
                </Col>
              </Row>
            </div>
          </Container>
        </section>

        {/* section 7 */}
  <section style={{ background: "#000", padding: "120px 0" }}>
      <Container fluid>

        <Row>

          {/* LEFT CONTENT */}
          <Col lg={4}>
            <h2 style={{ color: "#fff", fontSize: "48px" }}>
              Latest IRA banking news
            </h2>
            <p style={{ color: "#aaa" }}>
              Pharetra at quis et consectetur in dignissim ornare et.
            </p>

            {/* DOTS */}
            <div style={{ marginTop: "30px" }}>
              {blogs.map((_, index) => (
                <span
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  style={{
                    height: "10px",
                    width: "10px",
                    background: activeIndex === index ? "#fff" : "#444",
                    display: "inline-block",
                    borderRadius: "50%",
                    marginRight: "10px",
                    cursor: "pointer"
                  }}
                />
              ))}
            </div>
          </Col>

          {/* RIGHT SLIDER */}
          <Col lg={8}>

            <div style={{ overflow: "hidden" }}>
              <div
                style={{
                  display: "flex",
                  transition: "transform 0.8s ease",
                  transform: `translateX(-${activeIndex * cardWidth}%)`
                }}
              >
                {blogs.map((blog, index) => (
                  <div
                    key={index}
                    style={{
                      minWidth: `${cardWidth}%`,
                      padding: "15px"
                    }}
                  >
                    <div
                      style={{
                        background: "#072b2f",
                        borderRadius: "20px",
                        overflow: "hidden"
                      }}
                    >
                      <div style={{ position: "relative" }}>
                        <img
                          src={blog.image}
                          alt=""
                          style={{
                            width: "100%",
                            height: "220px",
                            objectFit: "cover"
                          }}
                        />

                        <div
                          style={{
                            position: "absolute",
                            top: "15px",
                            left: "15px",
                            background: "red",
                            color: "#fff",
                            padding: "5px 12px",
                            fontSize: "12px",
                            borderRadius: "4px"
                          }}
                        >
                          {blog.date}
                        </div>
                      </div>

                      <div style={{ padding: "20px", color: "#fff" }}>
                        <p style={{ fontSize: "14px", color: "#aaa" }}>
                          By: Admin | 0 Comment
                        </p>

                        <h5>{blog.title}</h5>

                        <div style={{ marginTop: "15px" }}>
                          Read More →
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </Col>

        </Row>

      </Container>
    </section>
        </>
    )

};

export default About;