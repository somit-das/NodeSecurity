import { Router } from "express";
const router = Router();
import { getUserid } from "../controllers/userController.js";
import authenticate from "../middleware/authMiddleware.js";

router.get("/protected", authenticate, getUserid);

export default router;
