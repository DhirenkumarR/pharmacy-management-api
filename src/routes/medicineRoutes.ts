import { Router } from "express";
import { getMedicines, addMedicines } from "../controllers/medicineController";

const router = Router();

router.get("/", getMedicines);
router.post("/", addMedicines);

export default router;