import { FaUsers, FaBlog, FaServicestack, FaEnvelope } from 'react-icons/fa';


const Dashboard = () => {
  return (
    <div>

      {/* 🔥 BIG LOGO SECTION */}
      <div className="text-center mb-5">
        <h4 className="mt-3 fw-bold">NetBanking Admin Panel</h4>
      </div>

      <h2 className="mb-4">Dashboard Overview</h2>

      <div className="row g-4">
        <div className="col-md-3">
          <div className="card text-white bg-primary">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6>Total Users</h6>  
                  <h3>0</h3>
                </div>
                <FaUsers size={40} />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-white bg-success">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6>Total Blogs</h6>
                  <h3>0</h3>
                </div>
                <FaBlog size={40} />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-white bg-info">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6>Services</h6>
                  <h3>0</h3>
                </div>
                <FaServicestack size={40} />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-white bg-warning">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6>Contacts</h6>
                  <h3>0</h3>
                </div>
                <FaEnvelope size={40} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="card">
          <div className="card-body">
            <h5>Welcome to NetBanking Admin Panel</h5>
            <p>Manage your banking website content from here.</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
