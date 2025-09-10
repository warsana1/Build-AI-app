import express from "express";
import type { Request, Response } from "express";
import { chatController } from "./controller/chat.controller";
import { PrismaClient } from "./generated/prisma";

const router = express.Router();

router.get("/hello", (req: Request, res: Response) => {
  res.send("Hello, World");
});

router.get("/api/hello", (req: Request, res: Response) => {
  res.send({ message: "Hello from the API" });
});

router.post("/api/chat", chatController.sendMessage);

router.get("/api/products/:id/reviews", async (req: Request, res: Response) => {
  const prisma = new PrismaClient();
  const productId = Number(req.params.id);

  if (isNaN(productId)) {
    res.status(400).json({ error: "Invalid product ID" });
    return;
  }

  const reviews = await prisma.review.findMany({
    where: { productId: productId },
    orderBy: { createdAt: "desc" },
  });
  res.json(reviews);
});

export default router;
