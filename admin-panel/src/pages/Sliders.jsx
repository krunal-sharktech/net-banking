import { useEffect, useState } from "react";
import { Button, Spinner } from "react-bootstrap";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/all-users");
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

 const handleDelete = async (id) => {
  try {
    const res = await fetch(
      `http://localhost:5000/api/auth/delete-user/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await res.json();

    if (res.ok) {
      setUsers(users.filter((user) => user._id !== id));
    } else {
      console.error(data.message);
    }
  } catch (error) {
    console.error("Delete error:", error);
  }
};



  return (
    <div className="container py-5">
      <h2>User Details</h2>

      {loading ? (
        <div className="text-center mt-4">
          <Spinner animation="border" />
        </div>
      ) : users.length === 0 ? (
        <p className="mt-4 text-muted">No users found.</p>
      ) : (
        <table className="table table-dark table-bordered mt-4">
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.username || "-"}</td>
                <td>{user.email || "-"}</td>
                <td>{user.role || "-"}</td>
                <td>
                  {user.isOnline ? (
                    <span className="text-success fw-bold">
                      ● Online
                    </span>
                  ) : (
                    <span className="text-danger fw-bold">
                      ● Offline
                    </span>
                  )}
                </td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(user._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
