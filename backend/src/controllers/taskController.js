import pool from "../config/db.js";

export const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    const taskStatus = status || "pending";

    const [result] = await pool.query(
      "INSERT INTO tasks (title, description, status, user_id) VALUES (?, ?, ?, ?)",
      [title, description || "", taskStatus, req.user.id]
    );

    const [tasks] = await pool.query(
      "SELECT * FROM tasks WHERE id = ?",
      [result.insertId]
    );

    return res.status(201).json({
      message: "Task created successfully",
      task: tasks[0],
    });
  } catch (error) {
    console.error("Create task error:", error);
    return res.status(500).json({
      message: "Server error while creating task",
    });
  }
};

export const getTasks = async (req, res) => {
  try {
    const [tasks] = await pool.query(
      "SELECT * FROM tasks WHERE user_id = ? ORDER BY id DESC",
      [req.user.id]
    );

    return res.status(200).json({
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    console.error("Get tasks error:", error);
    return res.status(500).json({
      message: "Server error while fetching tasks",
    });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    const [tasks] = await pool.query(
      "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
      [id, req.user.id]
    );

    if (tasks.length === 0) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    return res.status(200).json({
      task: tasks[0],
    });
  } catch (error) {
    console.error("Get task by id error:", error);
    return res.status(500).json({
      message: "Server error while fetching task",
    });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const [existingTasks] = await pool.query(
      "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
      [id, req.user.id]
    );

    if (existingTasks.length === 0) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    const existingTask = existingTasks[0];

    const updatedTitle = title || existingTask.title;
    const updatedDescription =
      description !== undefined ? description : existingTask.description;
    const updatedStatus = status || existingTask.status;

    await pool.query(
      "UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ? AND user_id = ?",
      [updatedTitle, updatedDescription, updatedStatus, id, req.user.id]
    );

    const [updatedTasks] = await pool.query(
      "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
      [id, req.user.id]
    );

    return res.status(200).json({
      message: "Task updated successfully",
      task: updatedTasks[0],
    });
  } catch (error) {
    console.error("Update task error:", error);
    return res.status(500).json({
      message: "Server error while updating task",
    });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const [existingTasks] = await pool.query(
      "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
      [id, req.user.id]
    );

    if (existingTasks.length === 0) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    await pool.query("DELETE FROM tasks WHERE id = ? AND user_id = ?", [
      id,
      req.user.id,
    ]);

    return res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error("Delete task error:", error);
    return res.status(500).json({
      message: "Server error while deleting task",
    });
  }
};
