import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { createTaskController, listTasksController, updateTaskController, deleteTaskController, toggleTaskController } from "../controllers/TaskController";

const router = Router();

router.use(authMiddleware);

router.get("/:id", listTasksController);
router.post("/", createTaskController);
router.put("/:id", updateTaskController);
router.delete("/:id", deleteTaskController);
router.patch("/:id/toggle", toggleTaskController);

export default router;