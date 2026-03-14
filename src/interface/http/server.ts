import express from "express";
import { userRoutes } from "./routes/userRoutes";

export function createServer() {
  const app = express();

  app.use(express.json());
  app.use("/api", userRoutes);

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  return app;
}
