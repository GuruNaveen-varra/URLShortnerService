import express from "express";
import {
  createUrl,
  redirectUrl,
  getUserUrls,
  disableUrl,
} from "../Controllers/Url.Controller.js";

const router = express.Router();

// protected routes
router.post("/", createUrl);
router.get("/my", getUserUrls);
router.patch("/:code/disable", disableUrl);

// public route
router.get("/:code", redirectUrl);

export default router;
