import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { resetPassword } from "../../api/authApi";
import { RiShieldKeyholeLine } from "react-icons/ri";
import "./Auth.css";

export default function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      await resetPassword({
        email: localStorage.getItem("resetEmail"),
        otp: localStorage.getItem("verifiedOtp"),
        password,
      });

      alert("Password Reset Successfully");

      localStorage.removeItem("resetEmail");
      localStorage.removeItem("verifiedOtp");

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Reset Password Failed"
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="reset-icon">
          <RiShieldKeyholeLine />
        </div>

        <h2>Create New Password</h2>

        <p className="subtitle">
          Your new password must be different from your
          previous password and should be secure.
        </p>

        <div className="security-note">
          🔒 Use at least 8 characters with a mix of
          letters, numbers and symbols.
        </div>

        {error && (
          <div className="error-box">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>New Password</label>

            <input
              type="password"
              placeholder="Enter new password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />
          </div>

          <div className="input-group">
            <label>Confirm Password</label>

            <input
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
            />
          </div>

          <button
            type="submit"
            className="auth-btn reset-btn"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}