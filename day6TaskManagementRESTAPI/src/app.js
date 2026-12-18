import express from "express";
import cors from "cors";

const app = express();
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());

import taskRoutes from "./routes/taskRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";


app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

app.use("/api/tasks", taskRoutes);

app.use(errorHandler);

export default app;
