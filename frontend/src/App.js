import React, { useEffect, useState } from "react";
import {
  registerUser,
  loginUser,
  getProfile,
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./api/api";

const initialAuth = {
  name: "",
  email: "",
  password: "",
  role: "user",
};

const initialTask = {
  title: "",
  description: "",
  status: "pending",
};

export default function App() {
  const [mode, setMode] = useState("login");
  const [authForm, setAuthForm] = useState(initialAuth);
  const [taskForm, setTaskForm] = useState(initialTask);
  const [tasks, setTasks] = useState([]);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      loadProfileAndTasks(token);
    }
  }, []);

  const showSuccess = (text) => {
    setMessage(text);
    setError("");
  };

  const showError = (text) => {
    setError(text);
    setMessage("");
  };

  const loadProfileAndTasks = async (activeToken) => {
    try {
      const profileData = await getProfile(activeToken);
      const taskData = await getTasks(activeToken);
      setUser(profileData.user);
      setTasks(taskData.tasks || []);
    } catch (err) {
      localStorage.removeItem("token");
      setToken("");
      setUser(null);
      setTasks([]);
      showError(err.message || "Session expired. Please login again.");
    }
  };

  const handleAuthChange = (event) => {
    setAuthForm({
      ...authForm,
      [event.target.name]: event.target.value,
    });
  };

  const handleTaskChange = (event) => {
    setTaskForm({
      ...taskForm,
      [event.target.name]: event.target.value,
    });
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const data = await registerUser(authForm);
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.user);
      setAuthForm(initialAuth);
      showSuccess("Registration successful");
      await loadProfileAndTasks(data.token);
    } catch (err) {
      showError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const data = await loginUser({
        email: authForm.email,
        password: authForm.password,
      });
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.user);
      setAuthForm(initialAuth);
      showSuccess("Login successful");
      await loadProfileAndTasks(data.token);
    } catch (err) {
      showError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleTaskSubmit = async (event) => {
    event.preventDefault();
    if (!token) {
      showError("Please login first");
      return;
    }

    setLoading(true);
    try {
      if (editingTaskId) {
        await updateTask(editingTaskId, taskForm, token);
        showSuccess("Task updated successfully");
      } else {
        await createTask(taskForm, token);
        showSuccess("Task created successfully");
      }
      setTaskForm(initialTask);
      setEditingTaskId(null);
      const taskData = await getTasks(token);
      setTasks(taskData.tasks || []);
    } catch (err) {
      showError(err.message || "Task action failed");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (task) => {
    setEditingTaskId(task.id);
    setTaskForm({
      title: task.title,
      description: task.description || "",
      status: task.status,
    });
    showSuccess("Editing selected task");
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await deleteTask(id, token);
      const taskData = await getTasks(token);
      setTasks(taskData.tasks || []);
      showSuccess("Task deleted successfully");
    } catch (err) {
      showError(err.message || "Delete failed");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    setTasks([]);
    setTaskForm(initialTask);
    setEditingTaskId(null);
    setAuthForm(initialAuth);
    showSuccess("Logged out successfully");
  };

  if (!token || !user) {
    return (
      <div className="page">
        <div className="card auth-card">
          <h1>Task Manager Assignment</h1>
          <p className="subtitle">Simple frontend for testing backend APIs</p>

          <div className="tabs">
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => setMode("login")}
            >
              Login
            </button>
            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => setMode("register")}
            >
              Register
            </button>
          </div>

          {message && <div className="message success">{message}</div>}
          {error && <div className="message error">{error}</div>}

          <form onSubmit={mode === "login" ? handleLogin : handleRegister}>
            {mode === "register" && (
              <>
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={authForm.name}
                  onChange={handleAuthChange}
                  placeholder="Enter your name"
                />
              </>
            )}

            <label>Email</label>
            <input
              type="email"
              name="email"
              value={authForm.email}
              onChange={handleAuthChange}
              placeholder="Enter your email"
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              value={authForm.password}
              onChange={handleAuthChange}
              placeholder="Enter your password"
            />

            {mode === "register" && (
              <>
                <label>Role</label>
                <select
                  name="role"
                  value={authForm.role}
                  onChange={handleAuthChange}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </>
            )}

            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="page dashboard-page">
      <div className="dashboard-header card">
        <div>
          <h1>Protected Dashboard</h1>
          <p>
            Welcome, <strong>{user.name}</strong> ({user.role})
          </p>
        </div>
        <button onClick={handleLogout} className="secondary-btn">
          Logout
        </button>
      </div>

      {message && <div className="message success wide">{message}</div>}
      {error && <div className="message error wide">{error}</div>}

      <div className="dashboard-grid">
        <div className="card">
          <h2>{editingTaskId ? "Edit Task" : "Create Task"}</h2>
          <form onSubmit={handleTaskSubmit}>
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={taskForm.title}
              onChange={handleTaskChange}
              placeholder="Enter task title"
            />

            <label>Description</label>
            <textarea
              name="description"
              value={taskForm.description}
              onChange={handleTaskChange}
              placeholder="Enter task description"
              rows="4"
            />

            <label>Status</label>
            <select
              name="status"
              value={taskForm.status}
              onChange={handleTaskChange}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <div className="button-row">
              <button type="submit" className="primary-btn" disabled={loading}>
                {editingTaskId ? "Update Task" : "Create Task"}
              </button>
              {editingTaskId && (
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => {
                    setEditingTaskId(null);
                    setTaskForm(initialTask);
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="card">
          <h2>Your Tasks</h2>
          {tasks.length === 0 ? (
            <p>No tasks found. Create your first task.</p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <div className="task-item" key={task.id}>
                  <div>
                    <h3>{task.title}</h3>
                    <p>{task.description || "No description added"}</p>
                    <span className={`status status-${task.status}`}>
                      {task.status}
                    </span>
                  </div>
                  <div className="task-actions">
                    <button onClick={() => handleEdit(task)} className="secondary-btn small-btn">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(task.id)} className="danger-btn small-btn">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
