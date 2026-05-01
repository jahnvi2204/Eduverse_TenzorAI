import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const countries = [
  { country: "USA", cities: ["Pittsburgh", "Boston", "Stanford", "Berkeley", "Atlanta"] },
  { country: "Canada", cities: ["Toronto", "Vancouver", "Montreal", "Waterloo"] },
  { country: "UK", cities: ["London", "Oxford", "Cambridge", "Edinburgh"] },
  { country: "Germany", cities: ["Munich", "Berlin", "Aachen"] },
  { country: "India", cities: ["Mumbai", "Bangalore", "Chennai", "Hyderabad", "Kharagpur"] },
];

const prefixes = [
  "National",
  "Global",
  "Institute of",
  "School of",
  "Central",
  "State",
  "Indian",
  "Pacific",
  "Northern",
  "Metro",
];

const stems = [
  "Tech",
  "Science",
  "Engineering",
  "Management",
  "Liberal Arts",
  "Applied Sciences",
  "Innovation",
  "Advanced Studies",
  "Professional Studies",
  "Research",
];

const programs = ["MS CS", "MS Data Science", "MBA", "MS ECE", "MEng", "MS Finance", "MS AI", "MTech"];

function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}

async function main() {
  await prisma.corpusChunk.deleteMany();
  await prisma.beaconNudge.deleteMany();
  await prisma.agentMemoryTurn.deleteMany();
  await prisma.loanApplication.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.university.deleteMany();

  const rows = [];
  for (let i = 0; i < 200; i++) {
    const geo = pick(countries, i);
    const city = pick(geo.cities, i + 3);
    const name = `${pick(prefixes, i)} ${pick(stems, i + 1)} — ${geo.country} #${i + 1}`;
    const program = pick(programs, i + 2);
    const annualFeeInr = 800_000 + ((i * 137) % 45) * 100_000;
    const admitScore = 0.08 + ((i * 0.017) % 0.82);
    const roiIndex = 0.35 + ((i * 0.013) % 0.55);
    rows.push({
      name,
      country: geo.country,
      city,
      program,
      annualFeeInr,
      admitScore: Math.round(admitScore * 1000) / 1000,
      roiIndex: Math.round(roiIndex * 1000) / 1000,
    });
  }

  await prisma.university.createMany({ data: rows });

  await prisma.studentProfile.create({
    data: {
      firstName: "Aanya",
      goal: "MS CS",
      targetCountries: "USA, Canada",
      cgpa: 8.6,
      intake: "Fall 2026",
    },
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
