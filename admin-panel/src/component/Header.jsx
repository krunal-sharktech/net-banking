import { Navbar, Container, Button } from "react-bootstrap";
import { FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  return (
    <Navbar
      style={{
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        padding: "15px 40px",
      }}
    >
      <Container fluid style={{ padding: 0 }}>
        
        <h5
          style={{
            margin: 0,
            fontWeight: 600,
            color: "#111827",
          }}
        >
          Admin Dashboard
        </h5>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
          }}
        >
          <FaUser color="#111827" />
          <span style={{ fontWeight: 500 }}>Admin</span>

          <Button
            variant="outline-danger"
            size="sm"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>

      </Container>
    </Navbar>
  );
};

export default Header;