import { Router } from "express";
import { signupRoute,loginRoute,refreshTokens,logoutRoute } from "../controllers/authController.js";

const router = Router();

// Register
router.post("/register",signupRoute);

// Login
router.post("/login", loginRoute);


// Refresh token
router.post("/refresh", refreshTokens);

// Logout
router.post("/logout", logoutRoute);

export default router;
