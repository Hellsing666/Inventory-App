import express from "express";
import {
  createManga,
  getManga,
  getAllMangas,
  updateManga,
  deleteManga,
} from "../controllers/mangaController.js";

const router = express.Router();

router.get("/", getAllMangas);
router.get("/:id", getManga);
router.post("/", createManga);
router.put("/:id", updateManga);
router.delete("/:id", deleteManga);

export default router;
