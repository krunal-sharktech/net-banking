import { Link } from "react-router-dom";
import { Container , Row , Col , Button } from "react-bootstrap";
import { FaHome , 
    FaShieldAlt, 
    FaFileAlt, 
    FaMoneyBill,
    FaCar, 
    FaPlane, 
    FaGraduationCap, 
    FaHeart, 
    FaMedkit,
    FaUmbrellaBeach
} from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";


const PersonalLoan = () => {

     const cardStyle = {
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "15px",
    padding: "35px",
    height: "100%",
  };

  const bulletStyle = {
    width: "8px",
    height: "8px",
    backgroundColor: "#ff1e1e",
    borderRadius: "50%",
    display: "inline-block",
    marginRight: "12px",
    marginTop: "8px",
  };


    const loanUses = [
        { letter:"A" , title:"Home Improvement" , icon:<FaHome/> },
        { letter:"B" , title:"Debt consolidation", icon:< FaMoneyBill/>},
        { letter:"C" , title:"Car" , icon:<FaCar/>},
        { letter:"D" , title:"Travel", icon:<FaPlane/>},
        { letter:"E" , title:"Education", icon:<FaGraduationCap/>},
        { letter:"F" , title:"Wedding", icon:<FaHeart/>},
        { letter:"G" , title:"Medical", icon:<FaMedkit/>},
        { letter:"H" , title:"Take a vacation", icon:<FaUmbrellaBeach/>},
    ]


    return(
        <>
            {/* section 0 */}
<section
      style={{
        background: "linear-gradient(90deg, #2b2f36 0%, #1f2430 60%, #000 100%)",
        position: "relative",
        overflow: "hidden",
        padding: "100px 0"
      }}
    >
      <Container>
        <Row className="align-items-center">

          {/* LEFT SIDE */}
          <Col lg={6}>
            <h1
              style={{
                fontSize: "48px",
                fontWeight: "700",
                color: "#fff",
                marginBottom: "20px"
              }}
            >
              Personal loan
            </h1>

            <div style={{ color: "#ccc", fontSize: "16px" }}>
              <Link
                to="/"
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: "500"
                }}
              >
                Home
              </Link>
              <span style={{ margin: "0 10px", color: "#888" }}>|</span>
              <span style={{ color: "#bbb" }}>Personal loan</span>
            </div>
          </Col>

          {/* RIGHT SIDE IMAGE */}
          <Col lg={6} className="position-relative">

            {/* Diagonal Image */}
            <div
              style={{
                clipPath: "polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)"
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf"
                alt="personal loan"
                className="img-fluid"
                style={{
                  filter: "grayscale(30%) brightness(80%)",
                  borderRadius: "10px"
                }}
              />
            </div>

            {/* Floating Card */}
            <div
              style={{
                position: "absolute",
                right: "50px",
                bottom: "40px",
                background: "#f4c2c2",
                padding: "15px 20px",
                borderRadius: "12px",
                width: "220px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.4)"
              }}
            >
              <div style={{ fontSize: "12px", color: "#333" }}>
                Credit Card
              </div>
              <div style={{ fontWeight: "600", fontSize: "16px" }}>
                374 2444 5550 0003
              </div>
              <div style={{ fontSize: "13px" }}>John Majesk</div>
            </div>

            {/* Red Accent Line */}
            <div
              style={{
                position: "absolute",
                right: "0",
                top: "0",
                width: "5px",
                height: "100%",
                background: "red"
              }}
            />
          </Col>

        </Row>
      </Container>
    </section>
        
              {/* section 2 */}
              
              <section className="py-5 text-white" style={{background: "#000" , padding: "100px 0"}} >
                <Container>

                    {/* top */}
                    <Row className="mb-5">
                        <Col lg={6}>
                            <h2 style={{ 
                                fontSize: "48px", 
                                fontWeight: "700", 
                                color: "#fff", 
                                lineHeight: "1.2"
                                }}>
                                    Why choose Torado <br/> Personal loan?</h2>
                        </Col>

                        <Col lg={6}>
                        <p style={{color:"#bbb", fontSize:"17px",lineHeight:"1.8"}}>A Personal loan is a type of loan provided by financial institutions, such as banks or credit unions, to individuals for personal use. Personal loans are generally unsecured, meaning they do not require collateral.</p>    
                        </Col>
                    </Row>

                    {/* card sections */}
                    <Row className="g-4">
                        {/* card 1 */}
                        <Col lg={4}>
                        <div style={{
                            background: "linear-gradient(135deg, #0f2c2f 0% , #1e3c3f 100%)",borderRadius: "20px",
                            padding:"40px",
                            position:"relative",
                            overflow:"hidden",
                            minHeight: "320px"
                            }}
                            >
                        <div style={{width:"80px",
                            height:"80px",
                            background:"#fff",
                            borderRadius:"50%",
                            display:"flex",
                            alignItems:'center',
                            justifyContent:"center",
                            marginBottom:"30px"
                        }}>
                            <FaHome  size={28} color="#000" />
                        </div>
                            <h4 style={{color:"#fff", fontWeight:"600"}}>
                                Fixed-term investment
                            </h4>

                            <p style={{color:"#ccc", marginTop: "15px"}}>
                                After submitting your application, the credit card issuer will review your application and assess your creditworthiness.
                            </p>
                        </div>
                        </Col>

                        {/* card 2 */}
                         <Col lg={4}>
                        <div style={{
                            background: "linear-gradient(135deg, #3b2b1f 0% , #2b1f17 100%)",borderRadius: "20px",
                            padding:"40px",
                            minHeight: "320px"
                            }}
                            >
                        <div style={{width:"80px",
                            height:"80px",
                            background:"#fff",
                            borderRadius:"50%",
                            display:"flex",
                            alignItems:'center',
                            justifyContent:"center",
                            marginBottom:"30px"
                        }}>
                            <FaShieldAlt  size={28} color="#000" />
                        </div>
                            <h4 style={{color:"#fff", fontWeight:"600"}}>
                                Fixed-term investment
                            </h4>

                            <p style={{color:"#ccc", marginTop: "15px"}}>
                                After submitting your application, the credit card issuer will review your application and assess your creditworthiness.
                            </p>
                        </div>
                        </Col>

                        {/* card 3 */}
                         <Col lg={4}>
                        <div style={{
                            background: "linear-gradient(135deg, #1e2333 0% , #232838 100%)",borderRadius: "20px",
                            padding:"40px",
                            position:"relative",
                            overflow:"hidden",
                            minHeight: "320px"
                            }}
                            >
                        <div style={{width:"80px",
                            height:"80px",
                            background:"#fff",
                            borderRadius:"50%",
                            display:"flex",
                            alignItems:'center',
                            justifyContent:"center",
                            marginBottom:"30px"
                        }}>
                            <FaFileAlt  size={28} color="#000" />
                        </div>
                            <h4 style={{color:"#fff", fontWeight:"250"}}>
                               Quick and easy application
                            </h4>

                            <p style={{color:"#ccc", marginTop: "15px"}}>
                                After submitting your application, the credit card issuer will review your application and assess your creditworthiness.
                            </p>
                        </div>
                        </Col>
                    </Row>
                </Container>
              </section>

              {/* section 3 */}

              <section className="py-5 bg-black text-white">
                        <Container>
                            <Row className="align-items-center">
                                {/* left Image */}
                                <Col lg={6} className="mb-4 mb-lg-0">
                                    <img src="/images/banking-4.jpg" alt="Personal Loan" className="img-fluid" style={{borderRadius:"20px",width:"100%",objectFit:"cover"}} />
                                </Col>

                                {/* right Side */}
                                <Col lg={6}>
                                 <h2 style={{fontSize:"48px",fontWeight:"700",marginBottom:"20px"}}>Personal loans have several key features</h2>

                                <p style={{color:"#bbb", marginBottom:"40px", fontSize:"16px"}}>
                                Personal loans typically have several key features that make them attractive to borrowers.
                                </p>

                                {/* feature 01 */}

                                <div style={{ marginBottom:"30PX"}}>
                                    <div className="d-flex align-items-start"> 
                                        <span style={{fontSize:"20px" ,fontWeight:"600",marginRight:"20px" , color:"#fff"}}>
                                            01
                                        </span>
                                        <div>
                                        <h5 style={{fontWeight:"600"}}>Flexible terms</h5>
                                        <p style={{color:"#aaa",marginTop:"10px"}}>
                                        Laculis ultrices egestas purus eget facilisis justo dignissim. Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique.
                                        </p>
                                        </div>
                                    </div>
                                    <hr style={{ borderColor:"#333", marginTop:"20px" }} />
                                </div>

                                {/* feature 02 */}
                                <div style={{ marginBottom:"30PX"}}>
                                    <div className="d-flex align-items-start"> 
                                        <span style={{fontSize:"20px" ,fontWeight:"600",marginRight:"20px" , color:"#fff"}}>
                                            02
                                        </span>
                                        <div>
                                        <h5 style={{fontWeight:"600"}}>No early payment penalties</h5>
                                        <p style={{color:"#aaa",marginTop:"10px"}}>
                                        Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique. A non est adipiscing urna bibendum consequat viverra.
                                        </p>
                                        </div>
                                    </div>
                                    <hr style={{ borderColor:"#333", marginTop:"20px" }} />
                                </div>

                                {/* feature 03 */}
                                <div style={{ marginBottom:"30PX"}}>
                                    <div className="d-flex align-items-start"> 
                                        <span style={{fontSize:"20px" ,fontWeight:"600",marginRight:"20px" , color:"#fff"}}>
                                            03
                                        </span>
                                        <div>
                                        <h5 style={{fontWeight:"600"}}>Easy payment options</h5>
                                        <p style={{color:"#aaa",marginTop:"10px"}}>
                                        Laculis ultrices egestas purus eget facilisis justo dignissim. Eget morbi condimentum lobortis in vulputate consequat. Id euismod consectetur amet elit habitasse accumsan tristique.
                                        </p>
                                        </div>
                                    </div>
                                    <hr style={{ borderColor:"#333", marginTop:"20px" }} />
                                </div>

                                </Col>
                            </Row>
                        </Container>
              </section>


              {/* section 4 */}
              <section  style={{ 
                background: "linear-gradient(180deg, #0f0f0f0%, #161414 100%)",
                padding: "110px 0",
                color: "#fff"}}>     
                
                <Container> 
                    
                    {/* title */}
                    <div className="text-center b-5 text-black">
                     <h1 style={{fontSize:"52px" , fontWeight:"700" , marginBottom:"15px"}}>All the ways you can use Torado<br/> Personal loan</h1>
                    </div>   

                    <Row className="g-4">
                    {loanUses.map((item, index) =>(
                        <Col lg={6} md={6} key={index}>
                            <div style={{background:"linear-gradient(145deg, #003333, #002020)",
                                padding:"45px",
                                borderRadius:"22px",
                                position:"relative",
                                minHeight:"300px",
                                transition:"all 0.35s ease",
                                boxShadow:"0 10px 25px rgba(0,0,0,0.4)",
                                border:"1px solid rgba(255,255,255,0.05)" 
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "translateY(-8px)";
                                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.6)";    
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "translateY(0px)";
                                e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.4)"
                            }}
                            >

                                {/* big alphabet */}
                                <span style={{
                                    position:"absolute", 
                                    top:"20px",
                                    right:"30px", 
                                    fontSize:"42px",
                                    fontWeight:"600",
                                    color:"rgba(255,255,255,0.15)" 
                                    }}>
                                        {item.letter}
                                </span>

                                {/* icons */}
                                <div style={{
                                width: "80px",
                                height: "80px",
                                borderRadius: "50%",
                                background: "#ffffff",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "26px",
                                color: "#ff2d2d",
                                marginBottom: "30px",
                                boxShadow: "0 5px 20px rgba(0,0,0,0.4)"
                            }}>
                                    {item.icon}
                                </div>

                                {/* title */}
                                <h4 style={{fontWeight:"600" ,marginBottom:"15px"}}>
                                   {item.title} 
                                </h4>

                                {/* p */}
                                <p style={{color:"#cfcfcf", fontSize:"15px", lineHeight:"1.7"}}>
                                A Personal loan is a type of loan provided by financial institutions, such as banks or credit unions, to individuals for personal use.  
                                </p>
                            </div>
                        </Col>
                    ))}                    
                    </Row>       
               
                 </Container> 
              </section>
              

              {/* section 5 */}
               <section className="bg-black text-white py-5" style={{paddingTop:"120px" , paddingBottom:"120px"}}>
               <Container>
                    <Row className="align-items-center g-5">

                        {/* left side */}
                        <Col lg={6}>
                            <h2 className="fw-bold mb-5" style={{fontSize:"48px" , lineHeight:"1.3"}}>
                            Apply for a Personal loan in easy way
                            </h2>
                              {/* 01 */}
                            <div className="mb-4 pb-4 border-bottom border-secondary">
                                 <h5 className="fw-semibold">
                                    <span className="me-3 text-secondary">01</span>
                                     Decide how much you need
                                 </h5>
                                    <p className="text-secondary mt-2 mb-0">
                                        Start by getting pre-approved for a mortgage, which involves providing the necessary financial information to a lender
                                    </p>
                            </div>
                    
                            {/* 02 */}
                            <div className="mb-4 pb-4 border-bottom border-secondary">
                                 <h5 className="fw-semibold">
                                    <span className="me-3 text-secondary">02</span>
                                    Prequalify and compare offers
                                 </h5>
                                    <p className="text-secondary mt-2 mb-0">
                                        Once you find a suitable lender, you'll complete a mortgage application and provide documents such as proof of income
                                    </p>
                            </div>

                            {/* 03 */}
                            <div className="mb-4 pb-4 border-bottom border-secondary">
                                 <h5 className="fw-semibold">
                                    <span className="me-3 text-secondary">03</span>
                                     Gather documents and submit the application
                                 </h5>
                                    <p className="text-secondary mt-2 mb-0">
                                        The lender will review your application, verify the provided information, and assess your creditworthiness and the property's value.
                                    </p>
                            </div>

                            {/* 04 */}
                            <div className="mb-4 pb-4 border-bottom border-secondary">
                                 <h5 className="fw-semibold">
                                    <span className="me-3 text-secondary">04</span>
                                     Wait for approval and funding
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
                            <img src="/images/img-1.jpg" alt="Loan" className="img-fluid" style={{borderRadius:"20px", width:"100%"}}/>


                            <img src="/images/img-2.jpg" alt="Loan" className="img-fluid shadow-lg" 
                            style={{borderRadius:"20px",
                                width:"75%",
                                position:"absolute",
                                bottom:"-200px",
                                right:"-70px"
                            }}/>
                        </div>
     
                        </Col>
                    </Row>
               </Container>
               </section>   

                 {/* section 6  */}
                  <section
      style={{
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        padding: "100px 0"
      }}
    >
      <Container>
        <div
          style={{
            background: "linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.4))",
            borderRadius: "20px",
            padding: "60px",
          }}
        >
          <Row className="align-items-center g-5">

            {/* LEFT IMAGE */}
            <Col lg={6}>
              <img
                src="/images/loan-img-1.jpg"
                alt="Eligibility"
                className="img-fluid"
                style={{
                  borderRadius: "20px",
                  width: "100%"
                }}
              />
            </Col>

            {/* RIGHT CONTENT */}
            <Col lg={6} className="text-white">
              <h2 className="fw-bold mb-4" style={{ fontSize: "42px" }}>
                Check are you eligible to apply?
              </h2>

              <h5 className="mb-4">Requirements</h5>

              <Row>
                {/* LEFT COLUMN */}
                <Col md={6}>
                  <div className="mb-3 d-flex align-items-start">
                    <FaCheckCircle
                      style={{ color: "#ff1e1e", marginRight: "10px", marginTop: "4px" }}
                    />
                    <span>Must be at least 18 years of age</span>
                  </div>

                  <div className="mb-3 d-flex align-items-start">
                    <FaCheckCircle
                      style={{ color: "#ff1e1e", marginRight: "10px", marginTop: "4px" }}
                    />
                    <span>Must meet Torado criteria</span>
                  </div>

                  <div className="mb-3 d-flex align-items-start">
                    <FaCheckCircle
                      style={{ color: "#ff1e1e", marginRight: "10px", marginTop: "4px" }}
                    />
                    <span>Meet minimum income requirements</span>
                  </div>
                </Col>

                {/* RIGHT COLUMN */}
                <Col md={6}>
                  <div className="mb-3 d-flex align-items-start">
                    <FaCheckCircle
                      style={{ color: "#ff1e1e", marginRight: "10px", marginTop: "4px" }}
                    />
                    <span>Have a good credit rating</span>
                  </div>

                  <div className="mb-3 d-flex align-items-start">
                    <FaCheckCircle
                      style={{ color: "#ff1e1e", marginRight: "10px", marginTop: "4px" }}
                    />
                    <span>Be employed or have regular income</span>
                  </div>

                  <div className="mb-3 d-flex align-items-start">
                    <FaCheckCircle
                      style={{ color: "#ff1e1e", marginRight: "10px", marginTop: "4px" }}
                    />
                    <span>Be an USA citizen</span>
                  </div>
                </Col>
              </Row>

            </Col>

          </Row>
        </div>
      </Container>
    </section>
              
              {/* section 7 */}
              <section style={{ background: "#000", padding: "100px 0" }}>
      <Container>

        {/* Heading */}
        <div className="text-center text-white mb-5">
          <h2 style={{ fontSize: "44px", fontWeight: "600" }}>
            Get Torado Personal loan in <br /> three simple steps
          </h2>
        </div>

        <Row className="g-4">

          {/* CARD 1 */}
          <Col lg={4}>
            <div style={cardStyle}>
              <h4 className="text-white mb-4">Online application</h4>

              <div className="d-flex mb-3">
                <span style={bulletStyle}></span>
                <p className="text-white mb-0">
                  Visit the Torado website or use their mobile app to access the online loan application.
                </p>
              </div>

              <div className="d-flex mb-3">
                <span style={bulletStyle}></span>
                <p className="text-white mb-0">
                  Provide the required personal and financial information as prompted.
                </p>
              </div>

              <div className="d-flex">
                <span style={bulletStyle}></span>
                <p className="text-white mb-0">
                  Carefully review the terms and conditions of the loan & Submit the online application form
                </p>
              </div>
            </div>
          </Col>

          {/* CARD 2 */}
          <Col lg={4}>
            <div style={cardStyle}>
              <h4 className="text-white mb-4">Loan approval & documentation</h4>

              <div className="d-flex mb-3">
                <span style={bulletStyle}></span>
                <p className="text-white mb-0">
                  After submitting your application, Torado will review your information your eligibility.
                </p>
              </div>

              <div className="d-flex mb-3">
                <span style={bulletStyle}></span>
                <p className="text-white mb-0">
                  If approved, you will receive an offer detailing the approved loan amount
                </p>
              </div>

              <div className="d-flex">
                <span style={bulletStyle}></span>
                <p className="text-white mb-0">
                  Review the loan offer carefully, ensuring you understand the terms and conditions.
                </p>
              </div>
            </div>
          </Col>

          {/* CARD 3 */}
          <Col lg={4}>
            <div style={cardStyle}>
              <h4 className="text-white mb-4">Loan disbursement and repay</h4>

              <div className="d-flex mb-3">
                <span style={bulletStyle}></span>
                <p className="text-white mb-0">
                  Once all required documentation is submitted and verified, Torado will process your loan.
                </p>
              </div>

              <div className="d-flex mb-3">
                <span style={bulletStyle}></span>
                <p className="text-white mb-0">
                  Upon approval, the loan amount will be disbursed to your designated bank account.
                </p>
              </div>

              <div className="d-flex">
                <span style={bulletStyle}></span>
                <p className="text-white mb-0">
                  Monitor your loan balance and track your repayment progress using the Torado app.
                </p>
              </div>
            </div>
          </Col>

        </Row>

        {/* Bottom Text */}
        <div className="text-center text-white mt-5">
          Open online banking account very easily.{" "}
          <span style={{ color: "#ff1e1e", cursor: "pointer" }}>
            Open An Account
          </span>
        </div>

      </Container>
    </section>
        </>

    )

};

export default PersonalLoan;