// frontend/src/App.jsx
import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Profile from "./pages/Profile.jsx";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    navigate("/login");
  };

  useEffect(() => {
    // update state if token changes manually
    setIsAuthenticated(!!localStorage.getItem("token"));
  }, []);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-left">
          <span className="logo">Auth Demo</span>
        </div>
        <div className="nav-right">
          <Link to="/register" className="nav-link">
            Register
          </Link>
          {!isAuthenticated && (
            <Link to="/login" className="nav-link">
              Login
            </Link>
          )}
          {isAuthenticated && (
            <>
              <Link to="/profile" className="nav-link">
                Profile
              </Link>
              <button className="btn btn-outline" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </nav>

      <main className="main">
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route
            path="/register"
            element={<Register onSuccess={() => navigate("/login")} />}
          />
          <Route
            path="/login"
            element={
              <Login
                onSuccess={() => {
                  setIsAuthenticated(true);
                  navigate("/profile");
                }}
              />
            }
          />
          <Route
            path="/profile"
            element={
              isAuthenticated ? <Profile /> : <Navigate to="/login" replace />
            }
          />
          <Route path="*" element={<h2>Page not found</h2>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
