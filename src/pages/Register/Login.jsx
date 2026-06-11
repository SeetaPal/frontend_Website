

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser, getProfile } from "../../api/authApi";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setError("");

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.username || !form.password) {
    return setError("Username and Password are required");
  }

  try {
    setLoading(true);

    const res = await loginUser(form);

    localStorage.setItem("access", res.data.access);
    localStorage.setItem("refresh", res.data.refresh);

    const profileRes = await getProfile();

    localStorage.setItem(
      "user",
      JSON.stringify(profileRes.data)
    );

    if (profileRes.data.role === "admin") {
      navigate("/admin/dashboard");
    } else if (profileRes.data.role === "instructor") {
      navigate("/instructor/dashboard");
    } else {
      navigate("/student/dashboard");
    }

  } catch (err) {
    console.error(err);

    setError(
      err.response?.data?.message ||
      err.response?.data?.detail ||
      "Invalid username or password"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="auth-container">
      {/* Right Section */}
      <div className="auth-right">
        <div className="auth-card">
          <h2>Login</h2>

          <p className="subtitle">
            Sign in to access your account
          </p>

          {error && (
            <div className="error-box">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Username */}
            <div className="input-group">
              <label>Username</label>

              <input
                type="text"
                name="username"
                placeholder="Enter username"
                value={form.username}
                onChange={handleChange}
              />
            </div>

            {/* Password */}
            <div className="input-group">
              <label>Password</label>

              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={form.password}
                onChange={handleChange}
              />
            </div>

            {/* Forgot Password */}
            <div className="forgot-password">
              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="auth-btn"
              disabled={loading}
            >
              {loading
                ? "Signing In..."
                : "Sign In"}
            </button>
          </form>

          {/* Register Link */}
          <div className="auth-link">
            Don't have an account?{" "}
            <Link to="/register">
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}