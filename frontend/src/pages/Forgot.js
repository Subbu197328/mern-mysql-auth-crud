import { useState } from "react";

export default function Forgot({ setPage }) {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    alert("Reset link sent (demo)");
  };

  return (
    <div className="card">
      <h2>Reset Password 🔐</h2>

      <input
        placeholder="Enter your email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button className="primary" onClick={handleSubmit}>
        Send Reset Link
      </button>

      <p onClick={() => setPage("login")} className="link">
        Back to Login
      </p>
    </div>
  );
}