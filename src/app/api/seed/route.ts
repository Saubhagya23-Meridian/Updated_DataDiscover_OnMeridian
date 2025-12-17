import { NextResponse } from 'next/server';
import { AppDataSource, User } from '@/lib/db';

export async function GET() {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const userRepository = AppDataSource.getRepository(User);

    const users = [
      { name: 'Alice', email: 'alice@example.com' },
      { name: 'Bob', email: 'bob@example.com' },
      { name: 'Charlie', email: 'charlie@example.com' },
    ];

    for (const user of users) {
      const newUser = userRepository.create(user);
      await userRepository.save(newUser);
    }

    return NextResponse.json({ message: 'Database seeded successfully' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Error seeding database' }, { status: 500 });
  }
}
