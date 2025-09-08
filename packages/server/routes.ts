import express from "express";
import type { Request, Response } from "express";
import { chatController } from "./controller/chat.controller";

const router = express.Router();

router.get("/hello", (req: Request, res: Response) => {
  res.send("Hello, World");
});

router.get("/api/hello", (req: Request, res: Response) => {
  res.send({ message: "Hello from the API" });
});

router.post("/api/chat", chatController.sendMessage);

export default router;
