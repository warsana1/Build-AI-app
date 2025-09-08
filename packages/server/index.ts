import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import { chatController } from "./controller/chat.controller";

dotenv.config();

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

app.get("/hello", (req: Request, res: Response) => {
  res.send("Hello, World");
});

app.get("/api/hello", (req: Request, res: Response) => {
  res.send({ message: "Hello from the API" });
});

app.post("/api/chat", chatController.sendMessage);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
