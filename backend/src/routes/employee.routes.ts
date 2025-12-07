import { Router } from "express";
import * as EmployeeController from "../controllers/employee.controller";

const router = Router();

router.post("/employee", EmployeeController.createEmplyee);
router.get("/employees", EmployeeController.getAll);

export default router;
