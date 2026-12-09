
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    localStorage.removeItem("user");
  }

  const token = localStorage.getItem("token");

  // Public pages should show only the portal brand
  const isPublicPage = ["/", "/login", "/register"].includes(
    location.pathname
  );

  // Show dashboard links only for authenticated users
  const isAuthenticated = Boolean(token && user && user.role);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.clear();

    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-brand">
          Service Provider Portal
        </Link>

        {!isPublicPage && isAuthenticated && (
          <div className="navbar-links">

            {user.role === "provider" && (
              <>
                <Link to="/provider">Dashboard</Link>
                <Link to="/provider/profile">Profile</Link>
                <Link to="/provider/status">Status</Link>
              </>
            )}

            {user.role === "admin" && (
              <Link to="/admin">Admin Dashboard</Link>
            )}

            <button
              className="logout-button"
              onClick={logout}
            >
              Logout
            </button>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
