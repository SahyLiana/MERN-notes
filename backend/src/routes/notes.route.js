import express from "express";
import {
  deleteNote,
  updateNote,
  createNote,
  getAllNotes,
  getNoteById,
} from "../controllers/notes.controller.js";

const router = express.Router();
router.get("/", getAllNotes);

router.get("/:id", getNoteById);

router.post("/", createNote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);

export default router;
