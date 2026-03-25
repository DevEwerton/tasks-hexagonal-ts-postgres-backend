import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { loginController, logoutController, registerController } from "../controllers/AuthController";

const router = Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.post("/logout", authMiddleware, logoutController);

export default router;