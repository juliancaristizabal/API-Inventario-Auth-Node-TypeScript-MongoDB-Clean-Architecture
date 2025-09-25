import { Router } from "express";
import { InventoryController } from "../controllers/inventory.controller";

const router = Router();

router.post("/create", InventoryController.create)
router.put("/ingredient/:id", InventoryController.update)
router.delete("/ingredient/:id", InventoryController.delete)
router.get("/ingredients", InventoryController.findAll)
router.get("/ingredient/:id", InventoryController.findById)

export default router;
