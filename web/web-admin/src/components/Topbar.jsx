
import { useNavigate } from "react-router-dom";
import { removeAdminToken } from "../utils/adminAuth";

function Topbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    removeAdminToken();
    navigate("/admin-login");
  };

  return (
    <header className="admin-topbar">
      <div>
        <h2>Administration</h2>
        <p>Manage your PrintNest store</p>
      </div>

      <button onClick={handleLogout} className="logout-button">
        Logout
      </button>
    </header>
  );
}

export default Topbar;
