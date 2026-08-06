import db from "../config/db.js";

// Get all notes
export const getNotes = async (req, res) => {
  try {
    const [notes] = await db.query(
      "SELECT * FROM notes WHERE user_id=? ORDER BY created_at DESC",
      [req.user.id],
    );

    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single note
export const getNote = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM notes WHERE id=? AND user_id=?",
      [req.params.id, req.user.id],
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create note
export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    const [result] = await db.query(
      "INSERT INTO notes(user_id,title,content,task) VALUES(?,?,?,?)",
      [req.user.id, title, content, 0],
    );

    res.status(201).json({
      id: result.insertId,
      message: "Note created",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update note
export const updateNote = async (req, res) => {
  try {
    const { title, content, task } = req.body;

    const [result] = await db.query(
      `UPDATE notes
             SET title=?, content=?, task=?
             WHERE id=? AND user_id=?`,
      [title, content, task, req.params.id, req.user.id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.json({
      message: "Note updated",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete note
export const deleteNote = async (req, res) => {
  try {
    const [result] = await db.query(
      "DELETE FROM notes WHERE id=? AND user_id=?",
      [req.params.id, req.user.id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.json({
      message: "Note deleted",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
