import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const FIRST_NAMES = [
  "Ana",
  "Bruno",
  "Carla",
  "Diego",
  "Elena",
  "Felipe",
  "Gabriela",
  "Hugo",
  "Isabela",
  "João",
  "Karen",
  "Lucas",
  "Marina",
  "Nicolas",
  "Olivia",
  "Pedro",
  "Queila",
  "Rafael",
  "Sofia",
  "Thiago",
  "Ursula",
  "Victor",
  "Wendy",
  "Xavier",
  "Yasmin",
  "Zeca",
  "Beatriz",
  "Caio",
  "Diana",
  "Eduardo",
  "Fernanda",
  "Gustavo",
  "Helena",
  "Igor",
  "Julia",
  "Kevin",
  "Larissa",
  "Mateus",
  "Natalia",
  "Otavio",
  "Patricia",
  "Renato",
  "Samara",
  "Tales",
];

const LAST_NAMES = [
  "Silva",
  "Santos",
  "Oliveira",
  "Souza",
  "Lima",
  "Pereira",
  "Costa",
  "Ferreira",
  "Rodrigues",
  "Almeida",
  "Nascimento",
  "Araújo",
  "Melo",
  "Barbosa",
  "Ribeiro",
  "Martins",
  "Rocha",
  "Dias",
  "Castro",
  "Campos",
];

const FEMALE_NAMES = new Set([
  "Ana",
  "Carla",
  "Elena",
  "Gabriela",
  "Isabela",
  "Karen",
  "Marina",
  "Olivia",
  "Queila",
  "Sofia",
  "Ursula",
  "Wendy",
  "Yasmin",
  "Beatriz",
  "Diana",
  "Fernanda",
  "Helena",
  "Julia",
  "Larissa",
  "Natalia",
  "Patricia",
  "Samara",
]);

function genderForFirstName(first: string): "F" | "M" {
  return FEMALE_NAMES.has(first) ? "F" : "M";
}

/** E-mails ASCII — Zod `.email()` rejeita acentos (ex.: João → joão@...). */
function asciiSlug(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

type BiomarkerTemplate = {
  name: string;
  unit: string;
  referenceMin: number | null;
  referenceMax: number | null;
  sample: () => number;
};

const BIOMARKER_TEMPLATES: BiomarkerTemplate[] = [
  {
    name: "Glicemia em jejum",
    unit: "mg/dL",
    referenceMin: 70,
    referenceMax: 99,
    sample: () => 70 + Math.random() * 50,
  },
  {
    name: "HbA1c",
    unit: "%",
    referenceMin: 4,
    referenceMax: 5.6,
    sample: () => 4.5 + Math.random() * 2.5,
  },
  {
    name: "Colesterol total",
    unit: "mg/dL",
    referenceMin: null,
    referenceMax: 190,
    sample: () => 150 + Math.random() * 100,
  },
  {
    name: "HDL",
    unit: "mg/dL",
    referenceMin: 40,
    referenceMax: null,
    sample: () => 35 + Math.random() * 40,
  },
  {
    name: "LDL",
    unit: "mg/dL",
    referenceMin: null,
    referenceMax: 130,
    sample: () => 80 + Math.random() * 80,
  },
  {
    name: "Triglicerídeos",
    unit: "mg/dL",
    referenceMin: null,
    referenceMax: 150,
    sample: () => 80 + Math.random() * 120,
  },
  {
    name: "Vitamina D",
    unit: "ng/mL",
    referenceMin: 30,
    referenceMax: 100,
    sample: () => 15 + Math.random() * 50,
  },
  {
    name: "TSH",
    unit: "mIU/L",
    referenceMin: 0.4,
    referenceMax: 4.0,
    sample: () => 0.5 + Math.random() * 5,
  },
  {
    name: "Ferritina",
    unit: "ng/mL",
    referenceMin: 30,
    referenceMax: 400,
    sample: () => 20 + Math.random() * 300,
  },
  {
    name: "Proteína C-reativa",
    unit: "mg/L",
    referenceMin: null,
    referenceMax: 3,
    sample: () => Math.random() * 8,
  },
];

function daysAgo(n: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

async function main() {
  await prisma.biomarker.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.nutritionist.deleteMany();

  const passwordHash = await bcrypt.hash("Nutri@123", 10);

  const nutri = await prisma.nutritionist.create({
    data: {
      email: "nutri@demo.com",
      passwordHash,
      name: "Dra. Marina Demo",
    },
  });

  for (let i = 0; i < 42; i++) {
    const first = FIRST_NAMES[i % FIRST_NAMES.length];
    const last = LAST_NAMES[i % LAST_NAMES.length];
    const name = `${first} ${last}`;
    const birthYear = 1965 + (i % 40);

    const patient = await prisma.patient.create({
      data: {
        nutritionistId: nutri.id,
        name,
        email: `${asciiSlug(first)}.${asciiSlug(last)}${i}@demo.local`,
        birthDate: new Date(`${birthYear}-0${(i % 9) + 1}-15`),
        gender: genderForFirstName(first),
        avatarUrl: null,
        favorite: i < 5,
        notes: i % 3 === 0 ? "Acompanhamento metabólico periódico." : null,
      },
    });

    const count = 3 + (i % 4);
    const templates = [...BIOMARKER_TEMPLATES]
      .sort(() => Math.random() - 0.5)
      .slice(0, count);

    await prisma.biomarker.createMany({
      data: templates.map((template, idx) => {
        const measuredValue = Math.round(template.sample() * 10) / 10;
        return {
          patientId: patient.id,
          name: template.name,
          value: measuredValue,
          unit: template.unit,
          referenceMin: template.referenceMin,
          referenceMax: template.referenceMax,
          measuredAt: daysAgo(7 + idx * 3),
        };
      }),
    });
  }

  console.log(`Seed OK: ${nutri.email} / Nutri@123 — 42 patients`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
