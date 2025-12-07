import seedEmployees from "./seeds/employees";
import suser from "./seeds/suser";

async function main() {
  //await seedEmployees();
  await suser();
}

// Evita doble ejecución en tsx
if (require.main === module) {
  main();
}
