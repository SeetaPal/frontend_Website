import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { verifyOtp } from "../../api/authApi";
import { MdOutlineMarkEmailRead } from "react-icons/md";
import "./Auth.css";

export default function VerifyOtp() {
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const email = localStorage.getItem("resetEmail");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await verifyOtp({
        email,
        otp,
      });

      localStorage.setItem("verifiedOtp", otp);

      navigate("/reset-password");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid OTP"
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="otp-icon">
          <MdOutlineMarkEmailRead />
        </div>

        <h2>OTP Verification</h2>

        <p className="subtitle">
          We've sent a verification code to your email.
          Enter the OTP below to continue.
        </p>

        {error && (
          <div className="error-box">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Verification Code</label>

            <input
              type="text"
              className="otp-input"
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value)
              }
            />
          </div>

          <button
            type="submit"
            className="auth-btn"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
}