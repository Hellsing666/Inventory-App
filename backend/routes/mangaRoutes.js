import express from "express";
import {
  createManga,
  getManga,
  getAllMangas,
  updateManga,
  deleteManga,
  updateQuantity,
} from "../controllers/mangaController.js";

const router = express.Router();

router.get("/", getAllMangas);
router.get("/:id", getManga);
router.post("/", createManga);
router.put("/:id", updateManga);
router.patch("/:id/quantity", updateQuantity);
router.delete("/:id", deleteManga);

export default router;
