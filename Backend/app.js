import "dotenv/config";

import express from "express";
import cors from "cors";
import { connectDB } from "./models/index.js";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);



app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

connectDB();

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
