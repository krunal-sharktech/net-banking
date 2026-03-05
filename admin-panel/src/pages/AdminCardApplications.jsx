import { useEffect, useState } from "react";
import { Modal, Button, Spinner } from "react-bootstrap";

export default function AdminCardApplications() {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/card-applications"
      );
      const data = await res.json();
      setApplications(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching applications:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleDelete = async (id) => {
    await fetch(
      `http://localhost:5000/api/card-applications/${id}`,
      { method: "DELETE" }
    );
    fetchApplications();
  };

  const handleView = (app) => {
    setSelectedApp(app);
    setShow(true);
  };

  return (
    <div className="container py-5">
      <h2>Credit Card Applications</h2>

      {loading ? (
        <div className="text-center mt-4">
          <Spinner animation="border" />
        </div>
      ) : applications.length === 0 ? (
        <p className="mt-4 text-muted">No applications found.</p>
      ) : (
        <table className="table table-dark table-bordered mt-4">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Income</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app._id}>
                <td>
                  {(app.firstName || "-")} {(app.lastName || "")}
                </td>
                <td>{app.email || "-"}</td>
                <td>{app.annualIncome || "-"}</td>
                <td>
                  {app.createdAt
                    ? new Date(app.createdAt).toLocaleDateString()
                    : "-"}
                </td>
                <td>
                  <Button
                    variant="info"
                    size="sm"
                    className="me-2"
                    onClick={() => handleView(app)}
                  >
                    View
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(app._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selectedApp && (
        <Modal show={show} onHide={() => setShow(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Application Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>

            <h5>Personal Information</h5>
            <p><strong>Full Name:</strong> {selectedApp.firstName || "-"} {selectedApp.middleName || ""} {selectedApp.lastName || ""}</p>
            <p><strong>Date of Birth:</strong> {selectedApp.dateOfBirth || "-"}</p>
            <p><strong>TAX ID:</strong> {selectedApp.taxId || "-"}</p>
            <p><strong>Citizen:</strong> {selectedApp.isCitizen || "-"}</p>

            <hr />

            <h5>Contact Information</h5>
            <p><strong>Address 1:</strong> {selectedApp.address1 || "-"}</p>
            <p><strong>Address 2:</strong> {selectedApp.address2 || "-"}</p>
            <p><strong>ZIP:</strong> {selectedApp.zipCode || "-"}</p>
            <p><strong>City:</strong> {selectedApp.city || "-"}</p>
            <p><strong>Province:</strong> {selectedApp.province || "-"}</p>
            <p><strong>Email:</strong> {selectedApp.email || "-"}</p>
            <p><strong>Phone:</strong> {selectedApp.phone || "-"}</p>

            <hr />

            <h5>Financial Information</h5>
            <p><strong>Employment:</strong> {selectedApp.employmentStatus || "-"}</p>
            <p><strong>Annual Income:</strong> {selectedApp.annualIncome || "-"}</p>
            <p><strong>Monthly Payment:</strong> {selectedApp.monthlyPayment || "-"}</p>
            <p><strong>Bank Account:</strong> {selectedApp.bankAccount || "-"}</p>

            <hr />

            <h5>Agreement</h5>
            <p><strong>Agree Terms:</strong> {selectedApp.agreeTerms ? "Yes" : "No"}</p>
            <p><strong>Agree Policy:</strong> {selectedApp.agreePolicy ? "Yes" : "No"}</p>

            <hr />

            <p>
              <strong>Submitted At:</strong>{" "}
              {selectedApp.createdAt
                ? new Date(selectedApp.createdAt).toLocaleString()
                : "-"}
            </p>

          </Modal.Body>
        </Modal>
      )}
    </div>
  );
}
