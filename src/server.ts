import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./adapters/in/http/routes/authRoutes";
import taskRoutes from "./adapters/in/http/routes/taskRoutes";
import { errorHandlerMiddleware } from "./adapters/in/http/middlewares/errorHandlerMiddleware";

const app = express();

app.use(cors({origin: "http://localhost:5173", credentials: true}));
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);
app.use(errorHandlerMiddleware);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>
{
	console.log(`Server running on port ${PORT}!`);
});

export default app;