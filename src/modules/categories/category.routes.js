import { Router } from "express";
import { createCategory, getCategories } from "./category.services.js";

const router = Router();

router.post("/", createCategory);
router.get("/", getCategories);

export default router;