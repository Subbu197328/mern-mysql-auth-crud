import { useState } from "react";
import API from "../services/api";

export default function Register({ setPage }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const register = async () => {
    try {
      await API.post("/auth/register", form);
      alert("Registered successfully");
      setPage("login");
    } catch {
      alert("Error");
    }
  };

  return (
    <div className="card">
      <h2>Create Account 🚀</h2>

      <input
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button className="primary" onClick={register}>
        Register
      </button>

      <p className="link" onClick={() => setPage("login")}>
        Already have an account? Login
      </p>
    </div>
  );
}