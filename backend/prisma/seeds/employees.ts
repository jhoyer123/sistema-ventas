import { prisma } from "../../src/config/prisma";
import { faker } from "@faker-js/faker";

export default async function main() {
  const empleados = [];

  for (let i = 0; i < 100; i++) {
    empleados.push({
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      cedula: faker.string.alphanumeric(10), // o faker.number.int() según tu formato
      address: faker.location.streetAddress(),
      phone: faker.phone.number(),
      birthDate: faker.date.birthdate({ min: 18, max: 60, mode: "age" }),
      position: faker.person.jobTitle(),

      // Relaciones opcionales
      branchId: null, // puedes asignar ramas reales si quieres
    });
  }

  await prisma.employee.createMany({
    data: empleados,
    skipDuplicates: true,
  });

  console.log("✔ Seed de empleados completado");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
