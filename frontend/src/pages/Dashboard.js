import { useEffect, useState } from "react";
import API from "../services/api";
import { motion } from "framer-motion";

export default function Dashboard({ setPage }) {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [stats, setStats] = useState({});

  const fetchItems = async () => {
    const res = await API.get("/items");
    setItems(res.data);
  };

  const fetchStats = async () => {
    const res = await API.get("/items/stats");
    setStats(res.data);
  };

  const addItem = async () => {
    if (!title) return;
    await API.post("/items", { title });
    setTitle("");
    fetchItems();
    fetchStats();
  };

  const deleteItem = async (id) => {
    await API.delete(`/items/${id}`);
    fetchItems();
    fetchStats();
  };

  const logout = () => {
  localStorage.removeItem("token");
  setPage("login");   // ✅ redirect properly
};

  useEffect(() => {
    fetchItems();
    fetchStats();
  }, []);

  return (
    <div className="container">
      <div className="card dashboard">
        <h2>Dashboard</h2>

        <button className="danger" onClick={logout}>Logout</button>

        <h3>Stats</h3>
        <p>Total: {stats.total || 0}</p>
        <p>Active: {stats.active || 0}</p>
        <p>Pending: {stats.pending || 0}</p>
        <p>Completed: {stats.completed || 0}</p>

        <h3>Add Task</h3>
        <input
          placeholder="Enter task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="primary" onClick={addItem}>Add Task</button>

        <h3>Tasks</h3>
        {items.map((item) => (
          <div key={item.id} className="task">
            <span>{item.title}</span>
            <button onClick={() => deleteItem(item.id)}>❌</button>
          </div>
        ))}
      </div>
    </div>
  );
}