

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { forgotPassword } from "../../api/authApi";
import { RiLockPasswordLine } from "react-icons/ri";

import "./Auth.css";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await forgotPassword({ email });

      localStorage.setItem("resetEmail", email);

      navigate("/verify-otp");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to send OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
  <div className="auth-right">
    <div className="auth-card">

      {/* Icon */}
      <div className="forgot-icon">
         <RiLockPasswordLine />
      </div>

      <h2>Forgot Password</h2>

      <p className="subtitle">
        Enter your registered email address and we'll
        send a verification code to reset your password.
      </p>

      {error && (
        <div className="error-box">{error}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />
        </div>

        <button
          className="auth-btn"
          disabled={loading}
        >
          {loading
            ? "Sending..."
            : "Send OTP"}
        </button>
      </form>

      <div className="auth-link">
        <Link to="/login">Back to Login</Link>
      </div>

    </div>
  </div>
</div>
  );
}