import { Router, Request, Response } from "express";
import { CreateUserUseCase } from "../../../application/use-cases/CreateUserUseCase";
import { InMemoryUserRepository } from "../../../infrastructure/repositories/InMemoryUserRepository";

const userRoutes = Router();
const userRepository = new InMemoryUserRepository();
const createUserUseCase = new CreateUserUseCase(userRepository);

userRoutes.post("/users", async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body as { name?: string; email?: string };

    if (!name || !email) {
      res.status(400).json({ error: "name and email are required" });
      return;
    }

    const user = await createUserUseCase.execute({ name, email });

    res.status(201).json({
      id: user.id,
      name: user.name,
      email: user.email
    });
  } catch (error) {
    res.status(409).json({
      error: error instanceof Error ? error.message : "Unexpected error"
    });
  }
});

export { userRoutes };
