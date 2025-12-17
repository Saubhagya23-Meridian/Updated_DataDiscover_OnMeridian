import "reflect-metadata";
import { AppDataSource } from "./db";
import { User } from "./db";

async function seed() {
  await AppDataSource.initialize();

  const userRepository = AppDataSource.getRepository(User);

  const users = [
    { name: "Alice", email: "alice@example.com" },
    { name: "Bob", email: "bob@example.com" },
    { name: "Charlie", email: "charlie@example.com" },
  ];

  for (const user of users) {
    const newUser = userRepository.create(user);
    await userRepository.save(newUser);
  }

  await AppDataSource.destroy();
}

seed();
