import { defineConfig, env } from "prisma/config";
import "dotenv/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // We use DIRECT_URL here because pushing schema changes to Supabase requires a direct connection, not a pooler.
    url: env("DIRECT_URL"), 
  },
});