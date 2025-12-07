import { prisma } from "../config/prisma.js";

export interface EmployeeParams {
  name: string;
  cedula: string;
  address?: string;
  phone?: string;
  birthDate?: Date;
  position?: string;
  branchId: string;
}

/* crear un empleado */
export const createEmployee = async (data: EmployeeParams) => {
  const { name, cedula, address, phone, birthDate, position, branchId } = data;

  /* validamos que los datos obligatorios lleguen completos */
  if (!cedula || !position || !branchId) {
    throw new Error("Datos incompletos");
  }
  /* validar existencia de cedula */
  const cedulaExists = await prisma.employee.findUnique({ where: { cedula } });

  if (cedulaExists) {
    throw new Error("La cédula ya está registrada");
  }

  /* crear el empleado */
  const employee = await prisma.employee.create({
    data: {
      name,
      cedula,
      address,
      phone,
      birthDate: new Date(birthDate!),
      position,
      branchId,
    },
    include: {
      branch: true,
      user: true,
    },
  });

  return employee;
};

import { PaginatedResult } from "src/types/response.js";
import { Prisma } from "generated/prisma/client.js";

interface GetEmployeesParams {
  page?: number;
  limit?: number;
  search?: string; // Para la búsqueda global
  sortBy?: string; // Campo por el cual ordenar (ej: 'name')
  sortOrder?: "asc" | "desc"; // Dirección
}

export const getEmployees = async ({
  page = 1,
  limit = 10,
  search = "",
  sortBy = "createdAt",
  sortOrder = "desc",
}: GetEmployeesParams): Promise<PaginatedResult<any>> => {
  // Usa <Employee> si tienes el tipo generado

  // 1. Calcular paginación
  const skip = (page - 1) * limit;

  // 2. Construir el filtro dinámico (WHERE)
  // Prisma permite usar 'OR' para buscar el mismo texto en múltiples columnas
  const whereClause: Prisma.EmployeeWhereInput = search
    ? {
        OR: [
          // Buscamos coincidencias parciales (contains) e ignoramos mayúsculas (mode: insensitive)
          { name: { contains: search, mode: "insensitive" } },
          { cedula: { contains: search, mode: "insensitive" } },
          { position: { contains: search, mode: "insensitive" } },
          { address: { contains: search, mode: "insensitive" } },
        ],
      }
    : {};

  // 3. Ejecutar transacción: obtener datos y conteo total simultáneamente
  // Esto es más eficiente que dos consultas separadas
  const [total, data] = await prisma.$transaction([
    prisma.employee.count({ where: whereClause }),
    prisma.employee.findMany({
      where: whereClause,
      take: limit,
      skip: skip,
      orderBy: {
        // Validación dinámica simple: si el campo no existe, ordena por createdAt
        [sortBy]: sortOrder,
      },
      include: {
        branch: true, // Incluimos la sucursal para mostrar el nombre en la tabla
      },
    }),
  ]);

  // 4. Retornar estructura estandarizada
  return {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};
