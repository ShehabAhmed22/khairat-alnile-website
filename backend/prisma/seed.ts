import { PrismaClient } from '../src/generated/prisma/client.js';
import * as bcrypt from 'bcrypt';
import { createAdapter } from '../src/prisma/adapter.js';

async function main() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || 'Admin';
  if (!email || !password || password === 'CHANGE_ME_STRONG_PASSWORD')
    throw new Error('Set ADMIN_EMAIL and a real ADMIN_PASSWORD in .env first');
  if (password.length < 10)
    throw new Error('ADMIN_PASSWORD must be at least 10 characters');

  const prisma = new PrismaClient({ adapter: createAdapter() });
  try {
    const exists = await prisma.admin.findUnique({ where: { email } });
    if (exists) return console.log('Admin already exists, nothing changed.');
    await prisma.admin.create({
      data: { name, email, password: await bcrypt.hash(password, 12) },
    });
    console.log(`Admin created: ${email}`);
  } finally {
    await prisma.$disconnect();
  }
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
