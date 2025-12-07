/* import { prisma } from "../../src/config/prisma";
import bcrypt from "bcryptjs";

export default async function main() {
  // 1. Verificar si ya existe un Superadmin (para no duplicar si corres el seed 2 veces)
  const existingAdmin = await prisma.user.findFirst({
    where: {
      role: "SUPERADMIN",
    },
  });

  if (existingAdmin) {
    console.log("El Superadmin ya existe.");
    return;
  }

  // 2. Crear el Hash de la contraseña
  const hashedPassword = await bcrypt.hash("admin123", 10);

  // 3. Crear Empleado + Usuario en una sola operación
  const superAdmin = await prisma.employee.create({
    data: {
      name: "Super Admin",
      // Aquí creamos la relación inversa inmediatamente
      user: {
        create: {
          email: "admin@tunsistema.com",
          password: hashedPassword,
          role: "SUPERADMIN", // ¡Importante!
        },
      },
    },
    include: {
      user: true, // Para ver en consola que se creó bien
    },
  });

  console.log("✅ Superadmin creado con éxito:");
  console.log({
    id: superAdmin.id,
    userName: superAdmin.name,
    email: superAdmin.user?.email,
    rol: superAdmin.user?.role,
  });
}

main()
  .catch((e) => {
    console.error("❌ Error en el Seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
 */
// suser.ts

import { prisma } from "../../src/config/prisma";
import bcrypt from "bcryptjs";

export default async function main() {
  try {
    // <-- INICIO del bloque de captura de errores

    // 1. Verificar si ya existe un Superadmin (dejar esto, está bien)
    const existingAdmin = await prisma.user.findFirst({
      where: {
        role: "SUPERADMIN",
      },
    });

    if (existingAdmin) {
      console.log("El Superadmin ya existe.");
      return;
    } // 2. Crear el Hash de la contraseña

    const hashedPassword = await bcrypt.hash("admin123", 10); // 3. Crear Empleado + Usuario en una sola operación

    const superAdmin = await prisma.employee.create({
      data: {
        name: "Super Admin", // Aquí creamos la relación inversa inmediatamente
        user: {
          create: {
            email: "admin@tunsistema.com",
            password: hashedPassword,
            role: "SUPERADMIN", // ¡Importante!
          },
        },
      },
      include: {
        user: true, // Para ver en consola que se creó bien
      },
    });

    console.log("✅ Superadmin creado con éxito:");
    console.log({
      id: superAdmin.id,
      userName: superAdmin.name,
      email: superAdmin.user?.email,
      rol: superAdmin.user?.role,
    });
  } catch (error) {
    // <-- FIN del bloque TRY, INICIO del CATCH
    console.error("🛑 ERROR REAL QUE CAUSA EL ROLLBACK:", error);
    throw error; // Re-lanza el error para que el bloque `main().catch` lo maneje.
  }
}
