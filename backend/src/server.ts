import { createApp } from './app';
import { env } from '@/shared/config/env';
import { prisma } from '@/shared/db/prisma';

const app = createApp();

const server = app.listen(env.PORT, () => {
  console.log(`Quiz Builder API listening on http://localhost:${env.PORT}`);
});

const shutdown = () => {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
