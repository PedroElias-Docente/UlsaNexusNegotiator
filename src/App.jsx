import { useEffect, useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("nexusUser");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem("nexusUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("nexusUser");
    }
  }, [user]);

  if (!user) {
    return <Login setUser={setUser} />;
  }

  if (user.role === "admin") {
    return <AdminDashboard user={user} setUser={setUser} />;
  }

  return <Dashboard user={user} setUser={setUser} />;
}

export default App;