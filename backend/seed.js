const bcrypt = require('bcryptjs');
const prisma = require('./src/db');

async function main() {
  const email = 'admin@pos.com';
  
  // Check if admin already exists
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    console.log('Admin user already exists.');
    return;
  }

  // Hash a default password
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash('Admin123!', salt);

  // Create the admin account
  const admin = await prisma.user.create({
    data: {
      name: 'System Administrator',
      email: email,
      password_hash: passwordHash,
      role: 'Admin',
    },
  });

  console.log('Database seeded successfully! Created user:', admin.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });