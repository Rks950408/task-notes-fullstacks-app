import React, { useEffect, useState, useCallback } from "react";
import { TaskFilters } from "../components/taskFilters.jsx";
import { TaskTable } from "../components/taskTable.jsx";
import { NewTaskForm } from "../components/newTaskForm.jsx";
import { Pagination } from "../components/pagination.jsx";

const STATUS_OPTIONS = [
  { value: "", label: "All" },
  { value: "OPEN", label: "Open" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "DONE", label: "Done" },
];

const LIMIT = 10;

export const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const params = new URLSearchParams();
      params.set("limit", LIMIT.toString());
      params.set("offset", offset.toString());
      if (status) params.set("status", status);
      if (search) params.set("q", search);

      const res = await fetch(`/api/tasks?${params.toString()}`);
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to load tasks");
      }

      setTasks(data.data);
      setTotal(data.meta.total);
    } catch (e) {
      setError(e.message || "Error occurred");
    } finally {
      setLoading(false);
    }
  }, [offset, status, search]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleSearchSubmit = (value) => {
    setOffset(0);
    setSearch(value.trim());
  };

  const handleStatusChange = (value) => {
    setOffset(0);
    setStatus(value);
  };

  const handleAdvanceStatus = async (task) => {
    const order = ["OPEN", "IN_PROGRESS", "DONE"];
    const currentIndex = order.indexOf(task.status);
    const nextStatus = order[Math.min(currentIndex + 1, order.length - 1)];

    if (nextStatus === task.status) return;

    try {
      setError("");
      const res = await fetch(`/api/tasks/${task.id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to update status");
      }

      fetchTasks();
    } catch (e) {
      setError(e.message || "Error occurred");
    }
  };

  const handleCreateTask = async ({ title, description }) => {
    try {
      setError("");
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to create task");
      }

      setOffset(0);
      fetchTasks();
    } catch (e) {
      setError(e.message || "Error occurred");
    }
  };

  const handlePrev = () => {
    setOffset((prev) => Math.max(prev - LIMIT, 0));
  };

  const handleNext = () => {
    if (offset + LIMIT < total) {
      setOffset((prev) => prev + LIMIT);
    }
  };

  return (
    <div className="page">
      <header className="header">
        <h1>Tasks &amp; Notes</h1>
        <p className="subtitle">
          Manage your tasks with filters, search, and quick status updates.
        </p>
      </header>

      <section className="top-row">
        <TaskFilters
          status={status}
          statusOptions={STATUS_OPTIONS}
          onStatusChange={handleStatusChange}
          onSearchSubmit={handleSearchSubmit}
        />
        <NewTaskForm onCreate={handleCreateTask} />
      </section>

      <section className="content">
        {loading && <div className="info">Loading...</div>}
        {error && <div className="error">Error: {error}</div>}
        {!loading && !error && (
          <>
            <TaskTable tasks={tasks} onAdvanceStatus={handleAdvanceStatus} />
            <Pagination
              total={total}
              limit={LIMIT}
              offset={offset}
              onPrev={handlePrev}
              onNext={handleNext}
            />
          </>
        )}
      </section>
    </div>
  );
};

