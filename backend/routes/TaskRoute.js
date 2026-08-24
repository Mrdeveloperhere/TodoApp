import express from "express";
import { createTask, getTasks, updateTask, deleteTask } from "../controllers/TaskController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const taskRoutes = express.Router();

taskRoutes.use(authMiddleware);
taskRoutes.get("/", getTasks);
taskRoutes.post("/", createTask);
taskRoutes.put("/:id", updateTask);
taskRoutes.delete("/:id", deleteTask);
export default taskRoutes;