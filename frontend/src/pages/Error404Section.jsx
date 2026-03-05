import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const Error404Section = () => {
  return (
    <section
      className="d-flex align-items-center justify-content-center text-center"
      style={{
        minHeight: "100vh",
        backgroundColor: "#000",
        color: "#fff",
      }}
    >
      <Container>
        
        {/* 404 IMAGE */}
        <img
          src="/images/404.jpg"
          alt="404"
          className="img-fluid mb-4"
          style={{ maxWidth: "500px" }}
        />

        {/* HEADING */}
        <h1 className="fw-bold mb-3">Oops! Page Not Found</h1>

        {/* DESCRIPTION */}
        <p className="text-secondary mb-4">
          The page you are looking for might have been removed,
          had its name changed or is temporarily unavailable.
        </p>

        {/* BUTTON */}
        <Button
          as={Link}
          to="/"
          style={{
            backgroundColor: "#ff0000",
            border: "none",
            padding: "12px 30px",
            fontWeight: "600",
          }}
        >
          Back To Home
        </Button>

      </Container>
    </section>
  );
};

export default Error404Section;