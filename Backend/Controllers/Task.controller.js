import { getDB } from "../Config/db.js";

export const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const userId = req.user.id;
     


    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const db = await getDB();
    await db.query(
      "INSERT INTO tasks (title, description, user_id) VALUES (?,?,?)",
      [title, description, userId]
    );

    res.status(201).json({ message: "Task created successfully" });
  } catch (error) {
    console.error("Create Task Error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getTasks = async (req, res) => {
  try {
    const db = await getDB();
    const [rows] = await db.query(
      "SELECT * FROM tasks WHERE user_id=?",
      [req.user.id]
    );

    res.json(rows);
  } catch (error) {
    console.error("Get Tasks Error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const { id } = req.params;

    const db = await getDB();
    const [result] = await db.query(
      "UPDATE tasks SET title=?, description=? WHERE id=? AND user_id=?",
      [title, description, id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task updated successfully" });
  } catch (error) {
    console.error("Update Task Error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("id",id);

    const db = await getDB();
    const [result] = await db.query(
      "DELETE FROM tasks WHERE id=? AND user_id=?",
      [id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Delete Task Error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
