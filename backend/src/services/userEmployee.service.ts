import { Role } from "generated/prisma/client";
import { prisma } from "src/config/prisma";
import bcrypt from "bcryptjs";

interface userEmployee {
  email: string;
  password: string;
  role: Role; // 2. Ahora este tipo coincide exactamente con lo que espera la BD
  name: string;
  cedula: string;
  address?: string;
  phone?: string;
  birthDate?: Date;
  position?: string;
  branchId: string;
}

// Crear un usuario y empleado juntos
export const createUserEmployee = async (data: userEmployee) => {
  const {
    email,
    password,
    role,
    name,
    cedula,
    address,
    phone,
    birthDate,
    position,
    branchId,
  } = data;

  if (
    !email ||
    !password ||
    !role ||
    !name ||
    !cedula ||
    !position ||
    !branchId
  ) {
    throw new Error("Datos incompletos");
  }

  //validar si el email ya existe
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });
  if (existingUser) {
    throw new Error("El email ya está en uso");
  }

  //validar cedula
  const existingEmployee = await prisma.employee.findUnique({
    where: { cedula },
  });
  if (existingEmployee) {
    throw new Error("La cédula ya está registrada");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  return prisma.$transaction(async (tx) => {
    const result = await tx.employee.create({
      data: {
        name,
        cedula,
        address,
        phone,
        birthDate: new Date(birthDate!),
        position,
        branchId,
        //creando el usuario relacionado
        user: {
          create: {
            email,
            password: hashedPassword,
            role,
          },
        },
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            role: true,
            employeeId: true,
          },
        },
        branch: true,
      },
    });

    return result;
  });
};
