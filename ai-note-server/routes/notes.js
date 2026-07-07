import express from "express";
const router = express.Router();

// const auth = require("../middleware/auth");
import auth from "../middleware/auth.js";
import {
  getNotes,
  getNote,
  createNote,
  updateNote,
  deleteNote,
} from "../controllers/notesController.js";

router.use(auth);

router.get("/", getNotes);

router.get("/:id", getNote);

router.post("/", createNote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);

export default router;
