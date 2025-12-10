const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Note = require('../models/Note');

// GET all notes for the logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// POST a new note
router.post('/', auth, async (req, res) => {
  const { title, description } = req.body;
  try {
    if(!title || !description) return res.status(400).json({ message: "Please fill all fields"});
    
    const newNote = new Note({
      title,
      description,
      userId: req.user.id // Associate note with user
    });

    const note = await newNote.save();
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// PUT (Update) a note
router.put('/:id', auth, async (req, res) => {
  const { title, description } = req.body;
  try {
    let note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    // Make sure user owns the note
    if (note.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    note = await Note.findByIdAndUpdate(req.params.id, { $set: { title, description } }, { new: true });
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// DELETE a note
router.delete('/:id', auth, async (req, res) => {
  try {
    let note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    // Make sure user owns the note
    if (note.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Note removed" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;