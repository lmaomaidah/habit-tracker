// fills the database with test accounts and sample data (run: npx prisma db seed)
import { PrismaClient, type Role } from "@prisma/client"; // the database tool and the Role type
import bcrypt from "bcryptjs"; // library to scramble passwords
import { dayString } from "../lib/dates"; // turns a date into "YYYY-MM-DD" text

const prisma = new PrismaClient(); // connect to the database

async function main() { // the main seeding function
  // delete everything first so we can run this again safely
  await prisma.checkIn.deleteMany(); // delete all check-ins
  await prisma.habit.deleteMany(); // delete all habits
  await prisma.challenge.deleteMany(); // delete all challenges
  await prisma.category.deleteMany(); // delete all categories
  await prisma.user.deleteMany(); // delete all users

  async function makeUser(name: string, email: string, password: string, role: Role) { // helper to make one user
    return prisma.user.create({ data: { name, email, role, password: await bcrypt.hash(password, 10) } }); // save the user with a scrambled password
  } // end of makeUser
  await makeUser("Admin", "admin@test.com", "Admin@123", "ADMIN"); // make the admin account
  const coach = await makeUser("Coach Sana", "coach@test.com", "Coach@123", "COACH"); // make the coach account
  const user = await makeUser("Test User", "user@test.com", "User@123", "USER"); // make the main test user
  const other = await makeUser("Ali Raza", "ali@test.com", "User@123", "USER"); // make a second user

  const names = ["Health", "Fitness", "Learning", "Mind"]; // the category names
  const categories: Record<string, string> = {}; // will hold name -> id
  for (const name of names) { // for each category name
    const category = await prisma.category.create({ data: { name, color: name.toLowerCase() } }); // save it (colour is the name in lowercase)
    categories[name] = category.id; // remember its id
  } // end of loop

  // each habit: [name, category, description, days per week, fake streak length]
  const habits: [string, string, string, number, number][] = [ // list of sample habits
    ["Drink 8 glasses of water", "Health", "Keep a bottle nearby and refill it through the day.", 7, 12], // sample habit
    ["Sleep before midnight", "Health", "Phone away by 11:30 and lights off by 12.", 7, 4], // sample habit
    ["Eat one fruit", "Health", "An apple, a banana, anything counts.", 7, 9], // sample habit
    ["No sugary drinks", "Health", "Skip soft drinks and packaged juice.", 5, 2], // sample habit
    ["Morning walk", "Fitness", "A 20 minute walk before class.", 5, 6], // sample habit
    ["Push-ups", "Fitness", "Three sets of 15 push-ups.", 4, 3], // sample habit
    ["Stretching", "Fitness", "Ten minutes of stretching after waking up.", 7, 15], // sample habit
    ["Take the stairs", "Fitness", "Use the stairs instead of the lift on campus.", 5, 8], // sample habit
    ["Read 10 pages", "Learning", "Any book that is not a course book.", 7, 21], // sample habit
    ["Solve one coding problem", "Learning", "One easy or medium problem on any practice site.", 5, 5], // sample habit
    ["Learn 5 new words", "Learning", "Write them in a notebook with one example each.", 7, 1], // sample habit
    ["Revise class notes", "Learning", "Go over the day's lecture notes for 15 minutes.", 5, 10], // sample habit
    ["Meditate", "Mind", "Five minutes of quiet breathing.", 7, 7], // sample habit
    ["Write a journal entry", "Mind", "Three lines about how the day went.", 7, 0], // sample habit
    ["No phone for the first hour", "Mind", "Start the morning without social media.", 7, 3], // sample habit
  ]; // end of habits list

  for (const [name, category, description, timesPerWeek, streak] of habits) { // for each sample habit
    // habits starting with "M" go to the second user, the rest to the test user (to test privacy)
    const owner = name.startsWith("M") ? other : user; // pick the owner
    const habit = await prisma.habit.create({ // save the habit
      data: { name, description, timesPerWeek, userId: owner.id, categoryId: categories[category] }, // its details
    }); // end of create
    // make check-ins for the last few days, ending yesterday, so a streak shows and today is still open
    const dates = Array.from({ length: streak }, (_, i) => dayString(new Date(Date.now() - (i + 1) * 86400000))); // list of past dates (86400000 ms = 1 day)
    if (dates.length) await prisma.checkIn.createMany({ data: dates.map((date) => ({ date, habitId: habit.id })) }); // save them all at once
  } // end of loop

  const challenges = [ // sample challenges: [title, description, days]
    ["30 days of water", "Drink 8 glasses every day for a month. Tick it off on your dashboard.", 30], // sample challenge
    ["Read before bed", "Ten pages a night instead of scrolling.", 21], // sample challenge
    ["Morning movement week", "Any exercise before 9am, every day for a week.", 7], // sample challenge
    ["Exam season calm", "Five minutes of meditation daily through finals.", 14], // sample challenge
  ] as const; // "as const" keeps the exact values for TypeScript
  for (const [title, description, durationDays] of challenges) { // for each sample challenge
    await prisma.challenge.create({ // save it
      // made by the coach, and both test users have joined it
      data: { title, description, durationDays, coachId: coach.id, participants: { connect: [{ id: user.id }, { id: other.id }] } }, // its details
    }); // end of create
  } // end of loop

  console.log("Seeded: 4 users, 4 categories, 15 habits with check-ins, 4 challenges"); // print a done message
} // end of main

main() // run the seeding
  .catch((error) => { // if something went wrong
    console.error(error); // print the error
    process.exit(1); // stop with a failure code
  }) // end of catch
  .finally(() => prisma.$disconnect()); // always close the database connection at the end
