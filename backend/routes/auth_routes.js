import express from "express";
import { login, guest } from "../controllers/auth_controller.js";

const router = express.Router();

router.post("/login", login);
router.post("/guest", guest);

export default router;
