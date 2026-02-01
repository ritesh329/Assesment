import express from "express";
import cors from 'cors'
import Authrouter from "./Router/LoginSignUp.route.js";
import { getDB } from "./Config/db.js";
import Taskrouter from "./Router/Task.route.js";
const app = express();
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json()); 
app.use("/auth", Authrouter);
app.use("/Task",Taskrouter);


await getDB();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
