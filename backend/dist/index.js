import cors from "cors";
import express from "express";
import { tasksRouter } from "./routes/tasks.routes.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/tasks", tasksRouter);
const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map