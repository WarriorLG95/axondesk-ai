import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('admin123', 12);

  // 1. Create ADMIN
  const admin = await prisma.user.upsert({
    where: { email: 'admin@axondesk.ai' },
    update: {},
    create: {
      email: 'admin@axondesk.ai',
      password_hash: passwordHash,
      role: 'ADMIN',
      profile_data: {
        first_name: 'Super',
        last_name: 'Admin',
      },
    },
  });

  // 2. Create AGENT
  const agent = await prisma.user.upsert({
    where: { email: 'agent@axondesk.ai' },
    update: {},
    create: {
      email: 'agent@axondesk.ai',
      password_hash: passwordHash,
      role: 'AGENT',
      profile_data: {
        first_name: 'Support',
        last_name: 'Agent',
      },
    },
  });

  // 3. Create USER
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      password_hash: passwordHash,
      role: 'USER',
      profile_data: {
        first_name: 'Test',
        last_name: 'User',
      },
    },
  });

  console.log({ admin, agent, user });
  console.log('Seed completed successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
