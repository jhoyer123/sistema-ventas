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
