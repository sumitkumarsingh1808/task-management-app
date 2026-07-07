import React, { useState, useEffect } from "react";

const EMPTY = {
  title: "",
  description: "",
  dueDate: "",
  priority: "MEDIUM",
  status: "PENDING",
};

// Handles both creating a new task and editing an existing one.
function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || "",
        description: editingTask.description || "",
        dueDate: editingTask.dueDate || "",
        priority: editingTask.priority || "MEDIUM",
        status: editingTask.status || "PENDING",
      });
    } else {
      setForm(EMPTY);
    }
  }, [editingTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }
    setError("");
    const payload = {
      ...form,
      dueDate: form.dueDate || null,
    };
    onSubmit(payload);
    if (!editingTask) {
      setForm(EMPTY);
    }
  };

  return (
    <form className="task-form card" onSubmit={handleSubmit}>
      <h2>{editingTask ? "Edit Task" : "Add Task"}</h2>
      {error && <p className="error">{error}</p>}

      <label>
        Title
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Finish assignment"
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Optional details"
          rows={3}
        />
      </label>

      <div className="form-row">
        <label>
          Due Date
          <input
            type="date"
            name="dueDate"
            value={form.dueDate || ""}
            onChange={handleChange}
          />
        </label>

        <label>
          Priority
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </label>

        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="PENDING">Pending</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn primary">
          {editingTask ? "Update" : "Add Task"}
        </button>
        {editingTask && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
