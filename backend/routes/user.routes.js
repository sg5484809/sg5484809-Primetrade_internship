import { Router } from "express";
import {registerUser , loginUser , getProfile , updateProfile} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/me",authMiddleware, getProfile)
router.put("/update", authMiddleware,updateProfile)
export default router;