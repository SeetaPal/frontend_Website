

import { useState } from "react";
import { registerUser } from "../../api/authApi";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const navigate = useNavigate();

const [form, setForm] = useState({
  username: "",
  email: "",
  password: "",
  role: "student",
});

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await registerUser(form);

    alert("Registration Successful");
    navigate("/");
  } catch (err) {
    console.log(err.response?.data);

    alert(
      err.response?.data?.message ||
      "Registration Failed"
    );
  }
};

  return (
    <div className="register-container">
      <div className="register-left">
        <div className="overlay">
          <h1>Start Learning Today</h1>
          <p>
            Join thousands of students learning new skills and advancing their
            careers.
          </p>
        </div>
      </div>

      <div className="register-right">
        <div className="register-card">
          <h2>Create Account</h2>
          <p className="subtitle">
            Sign up and begin your learning journey
          </p>

          <form onSubmit={handleSubmit}>
          <div className="input-group">
  <label>Username</label>
  <input
    type="text"
    name="username"
    placeholder="Enter username"
    value={form.username}
    onChange={handleChange}
    required
  />
</div>

           <div className="input-group">
  <label>Email Address</label>
  <input
    type="email"
    name="email"
    placeholder="Enter email"
    value={form.email}
    onChange={handleChange}
    required
  />
</div>

           <div className="input-group">
  <label>Password</label>
  <input
    type="password"
    name="password"
    placeholder="Enter password"
    value={form.password}
    onChange={handleChange}
    required
  />
</div>

<div className="input-group">
  <label>Role</label>

  <select
    name="role"
    value={form.role}
    onChange={handleChange}
    required
  >
    <option value="student">Student</option>
    <option value="instructor">Instructor</option>
    <option value="admin">Admin</option>
  </select>
</div>
            <button
              type="submit"
              className="register-btn"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="login-link">
            Already have an account?
            <Link to="/"> Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}