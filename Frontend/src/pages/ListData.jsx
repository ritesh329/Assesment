import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:3000/Task";

export const ListData = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem("token");

  // 🔹 Axios config
  const config = {
    headers: {
      Authorization: token,
    },
  };

  /* ================= FETCH TASKS ================= */
  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API}${'/getAllTask'}`, config);
      setTasks(res.data.data || res.data);
    } catch (err) {
      alert("Failed to load tasks");
    }
  };

  /* ================= CREATE / UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title) {
      alert("Title required");
      return;
    }

    try {
      if (editId) {
        // UPDATE
        await axios.post(`${API}/${editId}`, { title }, config);
        setEditId(null);
      } else {
        // CREATE
        await axios.post(`${API}${'/createTask'}`, { title }, config);
      }

      setTitle("");
      fetchTasks();
    } catch (err) {
      alert("Operation failed");
    }
  };

  /* ================= DELETE ================= */
  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
     await axios.post(`${API}/delete/${id}`, {}, config);

      fetchTasks();
    } catch (err) {
      alert("Delete failed");
    }
  };

  /* ================= LOAD ================= */
  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="max-w-md mx-auto mt-10 p-5 border rounded">
      <h2 className="text-xl font-bold mb-4">Task Manager</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 border p-2 rounded"
        />

        <button className="bg-blue-500 text-white px-4 rounded">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* LIST */}
      <ul>
        {tasks.length === 0 && <p>No tasks found</p>}

        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center border-b py-2"
          >
            <span>{task.title}</span>

            <div className="flex gap-2">
              <button
                className="text-blue-500"
                onClick={() => {
                  setTitle(task.title);
                  setEditId(task.id);
                }}
              >
                Edit
              </button>

              <button
                className="text-red-500"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
