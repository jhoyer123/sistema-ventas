import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Extendemos la interfaz de Request para que TypeScript sepa que
// le vamos a agregar una propiedad "user" (payload del token)
export interface AuthRequest extends Request {
  user?: any;
}

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  //1. Leer token desde la COOKIE
  const token = req.cookies?.token;

  if (!token) {
    return res
      .status(401)
      .json({ message: "Acceso denegado: Token requerido" });
  }

  try {
    //2. Verificar token
    const secret = process.env.JWT_SECRET || "secreto por defecto";
    const decoded = jwt.verify(token, secret);

    //3. Guardar usuario en la request
    (req as AuthRequest).user = decoded;

    //4. Continuar
    next();
  } catch (error) {
    return res.status(403).json({ message: "Token inválido o expirado" });
  }
};
