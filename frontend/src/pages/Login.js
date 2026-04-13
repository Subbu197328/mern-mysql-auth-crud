import { useState } from "react";
import API from "../services/api";

export default function Login({ setPage }) {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        email: form.email,       // ✅ FIX
        password: form.password  // ✅ FIX
      });

      localStorage.setItem("token", res.data.token);

      alert("Login success");

      setPage("dashboard");

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="card">
      <h2>Welcome Back 👋</h2>

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      {/* ✅ FIXED BUTTON */}
      <button className="primary" onClick={handleLogin}>
        Login
      </button>

      <p className="link" onClick={() => setPage("forgot")}>
        Forgot Password?
      </p>

      <p className="link">
        Don’t have an account?{" "}
        <span onClick={() => setPage("register")}>Register</span>
      </p>
    </div>
  );
}