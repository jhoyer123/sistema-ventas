import { prisma } from "../config/prisma.js";

interface CreateBranchParams {
  branchName: string;
  address: string;
}

/* crear la sucursal */
export const createBranch = async (data: CreateBranchParams) => {
  const { branchName, address } = data;

  if (!branchName || !address) {
    throw new Error("Datos incompletos");
  }

  /* validar existencia del nombre */
  const brachNameExists = await prisma.branch.findUnique({
    where: { branchName },
  });

  if (brachNameExists) {
    throw new Error("El nombre de la sucursal ya está registrado");
  }

  /* crear la sucursal */
  const branch = await prisma.branch.create({
    data: {
      branchName,
      address,
    },
  });

  return branch;
};
