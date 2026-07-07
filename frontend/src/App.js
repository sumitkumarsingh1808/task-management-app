import React, { useState, useEffect, useCallback } from "react";
import Dashboard from "./components/Dashboard";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import {
  getTasks,
  getSummary,
  createTask,
  updateTask,
  toggleTaskStatus,
  deleteTask,
} from "./api/taskApi";

function App() {
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState(null);
  const [filters, setFilters] = useState({ status: "", priority: "" });
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [taskData, summaryData] = await Promise.all([
        getTasks(filters),
        getSummary(),
      ]);
      setTasks(taskData);
      setSummary(summaryData);
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = async (payload) => {
    setError("");
    try {
      if (editingTask) {
        await updateTask(editingTask.id, payload);
        setEditingTask(null);
      } else {
        await createTask(payload);
      }
      await loadData();
    } catch (err) {
      setError(err.message || "Failed to save task");
    }
  };

  const handleToggle = async (id) => {
    try {
      await toggleTaskStatus(id);
      await loadData();
    } catch (err) {
      setError(err.message || "Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await deleteTask(id);
      if (editingTask && editingTask.id === id) setEditingTask(null);
      await loadData();
    } catch (err) {
      setError(err.message || "Failed to delete task");
    }
  };

  return (
    <div className="container">
      <header className="app-header">
        <h1>📋 Task Manager</h1>
        <p>Organize your tasks, priorities, and daily activities.</p>
      </header>

      <Dashboard summary={summary} />

      {error && <div className="banner error">{error}</div>}

      <div className="layout">
        <div className="left-col">
          <TaskForm
            onSubmit={handleSubmit}
            editingTask={editingTask}
            onCancel={() => setEditingTask(null)}
          />
        </div>

        <div className="right-col">
          <FilterBar filters={filters} onChange={setFilters} />
          {loading ? (
            <p className="empty">Loading...</p>
          ) : (
            <TaskList
              tasks={tasks}
              onToggle={handleToggle}
              onEdit={setEditingTask}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>

      <footer className="app-footer">
        <small>Task Management App By Sumit.
        </small>
      </footer>
    </div>
  );
}

export default App;
