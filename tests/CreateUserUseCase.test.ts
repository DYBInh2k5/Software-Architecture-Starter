import { describe, expect, it } from "vitest";
import { CreateUserUseCase } from "../src/application/use-cases/CreateUserUseCase";
import { InMemoryUserRepository } from "../src/infrastructure/repositories/InMemoryUserRepository";

describe("CreateUserUseCase", () => {
  it("creates a user", async () => {
    const repository = new InMemoryUserRepository();
    const useCase = new CreateUserUseCase(repository);

    const user = await useCase.execute({
      name: "Nguyen Van A",
      email: "a@example.com"
    });

    expect(user.id).toBeTypeOf("string");
    expect(user.name).toBe("Nguyen Van A");
    expect(user.email).toBe("a@example.com");
  });

  it("throws when email already exists", async () => {
    const repository = new InMemoryUserRepository();
    const useCase = new CreateUserUseCase(repository);

    await useCase.execute({
      name: "Nguyen Van A",
      email: "a@example.com"
    });

    await expect(
      useCase.execute({
        name: "Another User",
        email: "a@example.com"
      })
    ).rejects.toThrow("Email already exists");
  });
});
