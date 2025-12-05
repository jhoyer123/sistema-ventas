/* service de autenticación */
import { prisma } from "../config/prisma";
/* para la contraseña hash */
import bcrypt from "bcryptjs";

/* tipamos los datos de entrada */
export interface RegisterUserParams {
  userName: string;
  email: string;
  password: string;
  //roleName: string;
}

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
  const user = await prisma.user.findUnique({ where: { email } });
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
    },
    process.env.JWT_SECRET || "Secreto por defecto",
    { expiresIn: "8h" }
  );
  // Retornamos el usuario (sin pass) y el token
  const { password: _, ...userWithoutPassword } = user;
  //retornar el token
  return { user: userWithoutPassword, token };
};


