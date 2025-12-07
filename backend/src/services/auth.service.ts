/* service de autenticación */
import { prisma } from "../config/prisma";
/* para la contraseña hash */
import bcrypt from "bcryptjs";

/* import jwt */
import jwt from "jsonwebtoken";

export interface LoginParams {
  email: string;
  password: string;
}

//login
export const login = async (data: LoginParams) => {
  const { email, password } = data;
  //validar datos
  if (!email || !password) {
    throw new Error("Datos incompletos");
  }
  //validar credenciales
  const user = await prisma.user.findUnique({
    where: { email },
    include: { employee: { select: { name: true } } },
  });
  if (!user) {
    throw new Error("Credenciales Inválidas");
  }
  //validar password
  const passwordValid = await bcrypt.compare(password, user.password);
  if (!passwordValid) {
    throw new Error("Credeciales Inválidas");
  }
  //Generar el token
  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.employee?.name || "",
    },
    process.env.JWT_SECRET || "Secreto por defecto",
    { expiresIn: "8h" }
  );
  // Retornamos el usuario (sin pass) y el token
  const { password: _, ...userWithoutPassword } = user;
  //retornar el token
  return { user: userWithoutPassword, token };
};
