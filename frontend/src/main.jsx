import React from "react";
import ReactDOM from "react-dom/client";
import { TasksPage } from "./pages/tasksPage.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TasksPage />
  </React.StrictMode>,
);

