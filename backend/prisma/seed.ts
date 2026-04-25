import { PrismaClient, Role, BatchStage } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database…');

  const adminPassword = await bcrypt.hash('Admin1234', 12);
  const farmerPassword = await bcrypt.hash('Farmer1234', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@ssms.rw' },
    update: {},
    create: { name: 'System Admin', email: 'admin@ssms.rw', password: adminPassword, role: Role.ADMIN },
  });

  const supervisor = await prisma.user.upsert({
    where: { email: 'supervisor@ssms.rw' },
    update: {},
    create: { name: 'Jean Supervisor', email: 'supervisor@ssms.rw', password: farmerPassword, role: Role.SUPERVISOR },
  });

  const farmer = await prisma.user.upsert({
    where: { email: 'farmer@ssms.rw' },
    update: {},
    create: { name: 'Marie Farmer', email: 'farmer@ssms.rw', password: farmerPassword, role: Role.FARMER },
  });

  const farm = await prisma.farm.upsert({
    where: { id: 'seed-farm-001' },
    update: {},
    create: {
      id: 'seed-farm-001',
      name: 'Kigali Green Valley Farm',
      location: 'Gasabo District, Kigali',
      ownerId: farmer.id,
    },
  });

  const batch = await prisma.batch.create({
    data: {
      farmId: farm.id,
      stage: BatchStage.LARVA,
      expectedHarvestDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      notes: 'Initial seeded batch for demo purposes.',
    },
  });

  await prisma.sensorReading.createMany({
    data: Array.from({ length: 5 }, (_, i) => ({
      batchId: batch.id,
      temperature: 24 + Math.random() * 4,
      humidity: 70 + Math.random() * 10,
      timestamp: new Date(Date.now() - i * 3600000),
    })),
  });

  await prisma.alertLog.create({
    data: { batchId: batch.id, type: 'STAGE_CHANGE', message: 'Batch initialized at EGG stage.' },
  });

  console.log('Seed complete.');
  console.log(`  Admin:      admin@ssms.rw / Admin1234`);
  console.log(`  Supervisor: supervisor@ssms.rw / Farmer1234`);
  console.log(`  Farmer:     farmer@ssms.rw / Farmer1234`);
  void supervisor; void admin;
}

main().catch(console.error).finally(() => prisma.$disconnect());
