const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');
require('dotenv').config(); // Load environment variables

// 1. Get the connection pooler string from your .env file
const connectionString = process.env.DATABASE_URL;

// 2. Initialize a standard PostgreSQL connection pool
const pool = new Pool({ connectionString });

// 3. Create the Prisma Driver Adapter
const adapter = new PrismaPg(pool);

// 4. Initialize the Prisma Client with the adapter
const prisma = new PrismaClient({ adapter });

module.exports = prisma;