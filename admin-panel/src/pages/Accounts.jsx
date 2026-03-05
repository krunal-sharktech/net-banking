import { useEffect, useState } from "react";
import { Table, Button, Modal, Spinner } from "react-bootstrap";

export default function AdminOpenAccounts() {
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchAccounts = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/open-account"
      );
      const data = await res.json();
      setAccounts(data);
    } catch (error) {
      console.error("Error fetching accounts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  const handleDelete = async (id) => {
    await fetch(
      `http://localhost:5000/api/open-account/${id}`,
      { method: "DELETE" }
    );
    fetchAccounts();
  };

  const handleView = (account) => {
    setSelectedAccount(account);
    setShow(true);
  };

  return (
    <div className="container py-5">
      <h2>Open Account Requests</h2>

      {loading ? (
        <div className="text-center mt-4">
          <Spinner animation="border" />
        </div>
      ) : accounts.length === 0 ? (
        <p className="text-muted mt-4">No account requests found.</p>
      ) : (
        <Table striped bordered hover variant="dark" className="mt-4">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>City</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((acc) => (
              <tr key={acc._id}>
                <td>
                  {acc.firstName} {acc.lastName}
                </td>
                <td>{acc.email}</td>
                <td>{acc.phone}</td>
                <td>{acc.city}</td>
                <td>
                  {acc.createdAt
                    ? new Date(acc.createdAt).toLocaleDateString()
                    : "-"}
                </td>
                <td>
                  <Button
                    variant="info"
                    size="sm"
                    className="me-2"
                    onClick={() => handleView(acc)}
                  >
                    View
                  </Button>

                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(acc._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* VIEW MODAL */}
      {selectedAccount && (
        <Modal
          show={show}
          onHide={() => setShow(false)}
          size="lg"
        >
          <Modal.Header closeButton>
            <Modal.Title>Account Details</Modal.Title>
          </Modal.Header>

          <Modal.Body>

            <h5>Personal Info</h5>
            <p><strong>Full Name:</strong> {selectedAccount.firstName} {selectedAccount.middleName} {selectedAccount.lastName}</p>
            <p><strong>Date of Birth:</strong> {selectedAccount.dateOfBirth}</p>
            <p><strong>Citizenship:</strong> {selectedAccount.citizenship}</p>

            <hr />

            <h5>Tax Information</h5>
            <p><strong>Tax Type:</strong> {selectedAccount.taxType}</p>
            <p><strong>Tax ID:</strong> {selectedAccount.taxId}</p>

            <hr />

            <h5>ID Information</h5>
            <p><strong>ID Type:</strong> {selectedAccount.idType}</p>
            <p><strong>ID Number:</strong> {selectedAccount.idNumber}</p>
            <p><strong>State Issue:</strong> {selectedAccount.stateIssue}</p>
            <p><strong>Expiration Date:</strong> {selectedAccount.expirationDate}</p>

            <hr />

            <h5>Contact Info</h5>
            <p><strong>Email:</strong> {selectedAccount.email}</p>
            <p><strong>Phone:</strong> {selectedAccount.phone}</p>
            <p><strong>Address 1:</strong> {selectedAccount.address1}</p>
            <p><strong>Address 2:</strong> {selectedAccount.address2}</p>
            <p><strong>City:</strong> {selectedAccount.city}</p>
            <p><strong>State:</strong> {selectedAccount.state}</p>
            <p><strong>Zip Code:</strong> {selectedAccount.zipCode}</p>

            <hr />

            <h5>Other</h5>
            <p><strong>Profession:</strong> {selectedAccount.profession}</p>
            <p><strong>Agreed Terms:</strong> {selectedAccount.agreeTerms ? "Yes" : "No"}</p>
            <p><strong>Submitted At:</strong> {new Date(selectedAccount.createdAt).toLocaleString()}</p>

          </Modal.Body>
        </Modal>
      )}
    </div>
  );
}
