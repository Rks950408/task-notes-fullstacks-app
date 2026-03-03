import React, { useState } from "react";

export const NewTaskForm = ({ onCreate }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      setSubmitting(true);
      await onCreate({
        title: title.trim(),
        description: description.trim() || undefined,
      });
      setTitle("");
      setDescription("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card new-task-card">
      <h2>New Task</h2>
      <form className="new-task-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="new-title">Title</label>
          <input
            id="new-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Task title"
          />
        </div>

        <div className="field">
          <label htmlFor="new-description">Description</label>
          <textarea
            id="new-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Optional description"
          />
        </div>

        <button type="submit" className="primary-btn" disabled={submitting}>
          {submitting ? "Creating..." : "Create Task"}
        </button>
      </form>
    </div>
  );
};

