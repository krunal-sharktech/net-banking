import { useState, useContext } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import PageHeader from "../PageHeader";

const MyAccount = () => {
  const { user, loginUser, logoutUser } = useContext(AuthContext);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        loginData
      );
      loginUser(res.data);
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        registerData
      );
      loginUser(res.data);
    } catch (err) {
      alert("Registration failed");
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );
    } catch {}
    logoutUser();
  };

  return (
    <>
        
        <PageHeader title="My Account" breadcrumb="My Account" />

<section className="bg-black text-white py-5">
      <Container>

        {!user ? (
          <Row className="g-5 justify-content-center">

            {/* LOGIN CARD */}
            <Col lg={5}>
              <div
                className="p-5 rounded-4"
                style={{
                  background: "#2c2c2c",
                  border: "1px solid #3a3a3a",
                }}
              >
                <h4 className="mb-4 fw-semibold">
                  🔒 Login to your account
                </h4>

                <Form onSubmit={handleLogin}>
                  
                  Email <br/><Form.Control
                    className="mb-3 bg-dark text-white border-secondary"
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleLoginChange}
                    required
                  />

                  Password <br/><Form.Control
                    className="mb-3 bg-dark text-white border-secondary"
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleLoginChange}
                    required
                  />

                  <Button
                    type="submit"
                    className="w-100 mt-3"
                    style={{
                      background: "#e50914",
                      border: "none",
                      height: "45px",
                    }}
                  >
                    Log in
                  </Button>
                </Form>
              </div>
            </Col>

            {/* REGISTER CARD */}
            <Col lg={5}>
              <div
                className="p-5 rounded-4"
                style={{
                  background: "#2c2c2c",
                  border: "1px solid #3a3a3a",
                }}
              >
                <h4 className="mb-4 fw-semibold">
                  🔒 Enroll online banking
                </h4>

                <Form onSubmit={handleRegister}>
                  User Name <br/><Form.Control
                    className="mb-3 bg-dark text-white border-secondary"
                    type="text"
                    name="username"
                    placeholder="Username"
                    onChange={handleRegisterChange}
                    required
                  />

                  Email <br/><Form.Control
                    className="mb-3 bg-dark text-white border-secondary"
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleRegisterChange}
                    required
                  />

                  Password<br/><Form.Control
                    className="mb-3 bg-dark text-white border-secondary"
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleRegisterChange}
                    required
                  />

                  <Button
                    type="submit"
                    className="w-100 mt-3"
                    style={{
                      background: "#0d1b7e",
                      border: "none",
                      height: "45px",
                    }}
                  >
                    Enroll Now
                  </Button>
                </Form>
              </div>
            </Col>

          </Row>
        ) : (
          <Row className="justify-content-center">
            <Col lg={6}>
              <div
                className="p-5 text-center rounded-4"
                style={{
                  background: "#2c2c2c",
                  border: "1px solid #3a3a3a",
                }}
              >
                <h3 className="mb-3">Welcome, {user.username}</h3>
                <p className="mb-2">Email: {user.email}</p>
                <p className="mb-4">
                  Status:{" "}
                  <span
                    className={
                      user.isOnline ? "text-success" : "text-danger"
                    }
                  >
                    {user.isOnline ? "Online" : "Offline"}
                  </span>
                </p>

                <Button
                  variant="danger"
                  onClick={handleLogout}
                  style={{ width: "150px" }}
                >
                  Logout
                </Button>
              </div>
            </Col>
          </Row>
        )}

      </Container>
    </section>
    </>
  );
};

export default MyAccount;
