import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ margin: "20px auto", width: "500px" }}>
      <h2>Dashboard</h2>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>{t.title} — {t.description}</li>
        ))}
      </ul>
    </div>
  );
}
