// frontend/src/pages/Register.jsx
import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000";

function Register({ onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
    setSuccess("");
  };

  const validate = () => {
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("All fields are required");
      return false;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email");
      return false;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await axios.post(`${API_URL}/api/register`, {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      setSuccess(res.data.message || "Registered successfully!");
      setError("");
      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      if (onSuccess) {
        setTimeout(onSuccess, 800); // redirect after short delay
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Something went wrong. Try again."
      );
      setSuccess("");
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Create Account</h2>
      <p className="card-subtitle">Register to access your profile</p>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit} className="form">
        <label className="form-label">
          Name
          <input
            type="text"
            name="name"
            className="form-input"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </label>

        <label className="form-label">
          Email
          <input
            type="email"
            name="email"
            className="form-input"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </label>

        <label className="form-label">
          Password
          <input
            type="password"
            name="password"
            className="form-input"
            value={form.password}
            onChange={handleChange}
            placeholder="At least 6 characters"
          />
        </label>

        <label className="form-label">
          Confirm Password
          <input
            type="password"
            name="confirmPassword"
            className="form-input"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter your password"
          />
        </label>

        <button type="submit" className="btn btn-primary">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
