import express from "express";
import type { Request, Response } from "express";
import { chatController } from "./controller/chat.controller";
import { PrismaClient } from "./generated/prisma";
import { reviewController } from "./controller/review.controller";

const router = express.Router();

router.get("/hello", (req: Request, res: Response) => {
  res.send("Hello, World");
});

router.get("/api/hello", (req: Request, res: Response) => {
  res.send({ message: "Hello from the API" });
});

router.post("/api/chat", chatController.sendMessage);

router.get("/api/products/:id/reviews", reviewController.getReviews);

router.post(
  "/api/products/:id/reviews/summarize",
  reviewController.summarizeReviews
);

export default router;
