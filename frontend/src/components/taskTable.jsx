import React from "react";

const formatDate = (value) => {
  if (!value) return "-";
  const d = new Date(value);
  return d.toLocaleString();
};

export const TaskTable = ({ tasks, onAdvanceStatus }) => {
  if (!tasks.length) {
    return <div className="info">No tasks found.</div>;
  }

  return (
    <div className="card table-card">
      <table className="tasks-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Created At</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>
                <span className={`status-pill status-${task.status}`}>
                  {task.status.replace("_", " ")}
                </span>
              </td>
              <td>{formatDate(task.created_at)}</td>
              <td className="description-cell">
                {task.description || <span className="muted">No description</span>}
              </td>
              <td>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => onAdvanceStatus(task)}
                >
                  Advance Status
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

