import React from "react";

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const isDone = task.status === "COMPLETED";

  return (
    <div className={`task-item ${isDone ? "done" : ""}`}>
      <div className="task-main">
        <input
          type="checkbox"
          checked={isDone}
          onChange={() => onToggle(task.id)}
          title="Toggle completed / pending"
        />
        <div className="task-text">
          <h3>{task.title}</h3>
          {task.description && <p>{task.description}</p>}
          <div className="task-meta">
            <span className={`badge priority-${task.priority.toLowerCase()}`}>
              {task.priority}
            </span>
            <span className={`badge status-${task.status.toLowerCase()}`}>
              {task.status}
            </span>
            {task.dueDate && <span className="due">Due: {task.dueDate}</span>}
          </div>
        </div>
      </div>

      <div className="task-actions">
        <button className="btn small" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn small danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
