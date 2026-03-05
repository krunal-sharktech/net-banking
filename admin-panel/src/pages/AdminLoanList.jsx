import { useEffect, useState } from "react";

const AdminLoanList = () => {

  const [applications, setApplications] = useState([]);

  const fetchData = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/loan/");
    const data = await res.json();

    if (Array.isArray(data)) {
      setApplications(data);
    } else {
      setApplications([]);
      console.error("Backend returned:", data);
    }
  } catch (error) {
    console.error("Fetch error:", error);
    setApplications([]);
  }
};


  const deleteApplication = async (id) => {
  const token = localStorage.getItem("token");

  await fetch(`http://localhost:5000/api/loan/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  fetchData();
};


  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container py-5">
      <h2>Loan Applications</h2>

      <table className="table table-dark table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((item) => (
            <tr key={item._id}>
              <td>{item.firstName}</td>
              <td>{item.email}</td>
              <td>{item.phone}</td>
              <td>{item.desiredAmount}</td>
              <td>
                <button 
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteApplication(item._id)}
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
};

export default AdminLoanList;
