import express from "express";
import { login, signup } from "../Controllers/Auth.Controller.js";

const router = express.Router();
router.post("/login", login);
router.post("/signup", signup);

export default router;
