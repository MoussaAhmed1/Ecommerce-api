import { Router } from "express";
import { createCategory, getCategories,getCategoryById,deleteCategory,updateCategory } from "./category.services.js";

const router = Router();

router.post("/", createCategory);
router.get("/", getCategories);
router.get("/:id", getCategoryById);
router.patch("/:id", updateCategory);
router.delete("/:id", deleteCategory);

export default router;