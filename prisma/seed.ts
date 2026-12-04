// fills the database with test accounts and sample data: npx prisma db seed
import { PrismaClient, type Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import { dayString } from "../lib/dates";

const prisma = new PrismaClient();

async function main() {
  // start clean so the seed can be run again
  await prisma.checkIn.deleteMany();
  await prisma.habit.deleteMany();
  await prisma.challenge.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  async function makeUser(name: string, email: string, password: string, role: Role) {
    return prisma.user.create({ data: { name, email, role, password: await bcrypt.hash(password, 10) } });
  }
  await makeUser("Admin", "admin@test.com", "Admin@123", "ADMIN");
  const coach = await makeUser("Coach Sana", "coach@test.com", "Coach@123", "COACH");
  const user = await makeUser("Test User", "user@test.com", "User@123", "USER");
  const other = await makeUser("Ali Raza", "ali@test.com", "User@123", "USER");

  const names = ["Health", "Fitness", "Learning", "Mind"];
  const categories: Record<string, string> = {};
  for (const name of names) {
    const category = await prisma.category.create({ data: { name, color: name.toLowerCase() } });
    categories[name] = category.id;
  }

  // [name, category, description, times per week, streak to fake]
  const habits: [string, string, string, number, number][] = [
    ["Drink 8 glasses of water", "Health", "Keep a bottle nearby and refill it through the day.", 7, 12],
    ["Sleep before midnight", "Health", "Phone away by 11:30 and lights off by 12.", 7, 4],
    ["Eat one fruit", "Health", "An apple, a banana, anything counts.", 7, 9],
    ["No sugary drinks", "Health", "Skip soft drinks and packaged juice.", 5, 2],
    ["Morning walk", "Fitness", "A 20 minute walk before class.", 5, 6],
    ["Push-ups", "Fitness", "Three sets of 15 push-ups.", 4, 3],
    ["Stretching", "Fitness", "Ten minutes of stretching after waking up.", 7, 15],
    ["Take the stairs", "Fitness", "Use the stairs instead of the lift on campus.", 5, 8],
    ["Read 10 pages", "Learning", "Any book that is not a course book.", 7, 21],
    ["Solve one coding problem", "Learning", "One easy or medium problem on any practice site.", 5, 5],
    ["Learn 5 new words", "Learning", "Write them in a notebook with one example each.", 7, 1],
    ["Revise class notes", "Learning", "Go over the day's lecture notes for 15 minutes.", 5, 10],
    ["Meditate", "Mind", "Five minutes of quiet breathing.", 7, 7],
    ["Write a journal entry", "Mind", "Three lines about how the day went.", 7, 0],
    ["No phone for the first hour", "Mind", "Start the morning without social media.", 7, 3],
  ];

  for (const [name, category, description, timesPerWeek, streak] of habits) {
    // the test user gets every habit; one other user gets a few, to test that users can't see each other's
    const owner = name.startsWith("M") ? other : user;
    const habit = await prisma.habit.create({
      data: { name, description, timesPerWeek, userId: owner.id, categoryId: categories[category] },
    });
    // check-ins for the last `streak` days, ending yesterday, so the streak shows and today is still open
    const dates = Array.from({ length: streak }, (_, i) => dayString(new Date(Date.now() - (i + 1) * 86400000)));
    if (dates.length) await prisma.checkIn.createMany({ data: dates.map((date) => ({ date, habitId: habit.id })) });
  }

  const challenges = [
    ["30 days of water", "Drink 8 glasses every day for a month. Tick it off on your dashboard.", 30],
    ["Read before bed", "Ten pages a night instead of scrolling.", 21],
    ["Morning movement week", "Any exercise before 9am, every day for a week.", 7],
    ["Exam season calm", "Five minutes of meditation daily through finals.", 14],
  ] as const;
  for (const [title, description, durationDays] of challenges) {
    await prisma.challenge.create({
      // connect fills the id lists on both sides of the many-to-many
      data: { title, description, durationDays, coachId: coach.id, participants: { connect: [{ id: user.id }, { id: other.id }] } },
    });
  }

  console.log("Seeded: 4 users, 4 categories, 15 habits with check-ins, 4 challenges");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
