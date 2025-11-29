// frontend/src/pages/Profile.jsx
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000";

function Profile() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("No token found. Please login again.");
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(res.data.user);
      } catch (err) {
        console.error(err);
        setError(
          err.response?.data?.message || "Failed to load profile details."
        );
      }
    };

    fetchProfile();
  }, []);

  if (error) {
    return (
      <div className="card">
        <h2 className="card-title">Profile</h2>
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="card">
        <h2 className="card-title">Profile</h2>
        <p>Loading...</p>
      </div>
    );
  }

  const formattedDate = new Date(user.created_at).toLocaleString();

  return (
    <div className="card">
      <h2 className="card-title">Your Profile</h2>
      <p className="card-subtitle">Basic details from the database</p>

      <div className="profile-info">
        <div className="profile-row">
          <span className="profile-label">Name:</span>
          <span className="profile-value">{user.name}</span>
        </div>
        <div className="profile-row">
          <span className="profile-label">Email:</span>
          <span className="profile-value">{user.email}</span>
        </div>
        <div className="profile-row">
          <span className="profile-label">Joined:</span>
          <span className="profile-value">{formattedDate}</span>
        </div>
      </div>
    </div>
  );
}

export default Profile;
