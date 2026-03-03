import express from "express";
import cors from "cors";
import tasksRoutes from "./routes/tasksRoutes.js";
import { authRequire } from "./middlewares/authRequire.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

// Fake auth for all /api routes
app.use("/api", authRequire);

// Routes
app.use("/api/tasks", tasksRoutes);

// Global error handler
app.use(errorHandler);

export default app;

