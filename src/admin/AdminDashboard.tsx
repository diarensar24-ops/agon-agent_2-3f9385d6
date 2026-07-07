import { useNavigate } from "react-router-dom";
import "./Admin.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const logout = () => {
    sessionStorage.removeItem("elegant-home-admin");
    navigate("/admin");
  };

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>Elegant Home</h2>

        <button>Products</button>
        <button>Gallery</button>
        <button>Messages</button>
        <button>Settings</button>

        <button onClick={logout}>Logout</button>
      </aside>

      <main className="dashboard-main">
        <h1>Dashboard</h1>

        <div className="cards">
          <div className="card">
            <h2>Products</h2>
            <p>42</p>
          </div>

          <div className="card">
            <h2>Gallery Images</h2>
            <p>18</p>
          </div>

          <div className="card">
            <h2>Messages</h2>
            <p>6</p>
          </div>
        </div>
      </main>
    </div>
  );
}