import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../Controllers/Task.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

const Taskrouter = express.Router();


Taskrouter.use(authMiddleware);


Taskrouter .post("/createTask", createTask);       
Taskrouter .get("/getAllTask", getTasks);           
Taskrouter .post("/:id", updateTask);      
Taskrouter .post("/delete/:id", deleteTask);  

export default Taskrouter;
