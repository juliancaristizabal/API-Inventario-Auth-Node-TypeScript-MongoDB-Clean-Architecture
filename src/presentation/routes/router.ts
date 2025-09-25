import { Router } from "express";
import userRoutes from './user.routes'
import inventoryRoutes from './inventory.routes'

const router = Router();

router.use("/user", userRoutes);
router.use("/inventory", inventoryRoutes);

export default router;
