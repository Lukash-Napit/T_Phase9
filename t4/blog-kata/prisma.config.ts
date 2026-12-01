// prisma.config.ts
import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    // Use the direct (unpooled) URL for migrations
    url: env('DIRECT_URL'), 
  },
});