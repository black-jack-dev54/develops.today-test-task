import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Seeds a sample quiz that exercises all three question types. Idempotent: it
 * wipes existing quizzes first so repeated runs produce a clean, known state.
 */
async function main() {
  await prisma.quiz.deleteMany();

  await prisma.quiz.create({
    data: {
      title: 'General Knowledge Starter',
      questions: {
        create: [
          {
            type: { connect: { name: 'boolean' } },
            title: 'The Earth is flat.',
            position: 0,
            correctBoolean: false,
          },
          {
            type: { connect: { name: 'input' } },
            title: 'What is the capital of France?',
            position: 1,
            correctText: 'Paris',
          },
          {
            type: { connect: { name: 'checkbox' } },
            title: 'Which of these are programming languages?',
            position: 2,
            options: {
              create: [
                { text: 'TypeScript', isCorrect: true, position: 0 },
                { text: 'HTML', isCorrect: false, position: 1 },
                { text: 'Python', isCorrect: true, position: 2 },
                { text: 'CSS', isCorrect: false, position: 3 },
              ],
            },
          },
        ],
      },
    },
  });

  console.log('🌱 Seeded 1 quiz with boolean / input / checkbox questions.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
