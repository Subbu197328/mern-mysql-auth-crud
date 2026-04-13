import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Forgot from "./pages/Forgot";

function App() {
  const [page, setPage] = useState("login");

  useEffect(() => {
    if (localStorage.getItem("token")) {
      setPage("dashboard");
    }
  }, []);

  return (
    <div className="container">
      {page === "login" && <Login setPage={setPage} />}
      {page === "register" && <Register setPage={setPage} />}
      {page === "forgot" && <Forgot setPage={setPage} />}
      {page === "dashboard" && <Dashboard setPage={setPage} />}
    </div>
  );
}

export default App;