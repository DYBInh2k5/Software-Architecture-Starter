import { randomUUID } from "node:crypto";
import { CreateUserDTO } from "../dto/CreateUserDTO";
import { User } from "../../domain/entities/User";
import { UserRepository } from "../../domain/repositories/UserRepository";

export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: CreateUserDTO): Promise<User> {
    const existing = await this.userRepository.findByEmail(input.email);

    if (existing) {
      throw new Error("Email already exists");
    }

    const user = new User({
      id: randomUUID(),
      name: input.name,
      email: input.email
    });

    await this.userRepository.save(user);

    return user;
  }
}
