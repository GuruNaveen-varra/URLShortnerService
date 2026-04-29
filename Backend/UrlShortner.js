import express from "express";
import cors from "cors";
import "dotenv/config";

import authRoute from "./Routes/Auth.Route.js";
import urlRoute from "./Routes/Url.Route.js";
import JwtMiddleware from "./Middlewares/Jwt.Middleware.js";

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

/* =========================
   AUTH ROUTES (PUBLIC)
========================= */
app.use("/auth", authRoute);

/* =========================
   URL ROUTES (PROTECTED)
========================= */
app.use("/url", JwtMiddleware, urlRoute);

/* ========================= */
app.get("/", (req, res) => {
  res.send("API running...");
});

app.listen(port, () => console.log(`app running on port: ${port}`));
