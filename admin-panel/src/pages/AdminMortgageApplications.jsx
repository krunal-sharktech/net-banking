import { useEffect, useState } from "react";

export default function AdminMortgageApplications() {

  const [applications, setApplications] = useState([]);

  const fetchData = async () => {
    const res = await fetch("http://localhost:5000/api/mortgage-applications");
    const data = await res.json();
    setApplications(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/mortgage-applications/${id}`, {
      method: "DELETE"
    });
    fetchData();
  };

  return (
    <div className="container py-5">
      <h2>Mortgage Applications</h2>

      <table className="table table-dark mt-4">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Income</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id}>
              <td>{app.fullName}</td>
              <td>{app.email}</td>
              <td>{app.phone}</td>
              <td>{app.annualIncome}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(app._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

