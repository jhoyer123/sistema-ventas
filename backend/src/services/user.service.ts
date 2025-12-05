/* import { prisma } from "../config/prisma";
// 1. IMPORTANTE: Importamos 'Role' desde el cliente de Prisma, no lo definimos a mano
import { Role } from "../../generated/prisma/client";

export interface UserParams {
  email: string;
  password: string;
  role: Role; // 2. Ahora este tipo coincide exactamente con lo que espera la BD
  employeeId: string;
}

//crear un usuario
export const createUser = async (data: UserParams) => {
  const { email, password, role, employeeId } = data;
  //validar que los datos obligatorios lleguen completos
  if (!email || !password || !role || !employeeId) {
    throw new Error("Datos incompletos");
  }
  //validar existencia de email
  const emailExists = await prisma.user.findUnique({ where: { email } });
  if (emailExists) {
    throw new Error("El email ya está registrado");
  }
  //crear usuario
  const user = await prisma.user.create({
    data: {
      email,
      password,
      role,
      employeeId,
    },
  });

  return user;
};
 */
