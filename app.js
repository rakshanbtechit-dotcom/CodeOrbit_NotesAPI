
const express = require('express');
const fs = require('fs');

const app = express();

app.use(express.json());

// GET all notes
app.get('/api/notes', (req, res) => {
    const notes = JSON.parse(
        fs.readFileSync('./data/notes.json', 'utf8')
    );

    res.status(200).json(notes);
});

// POST a new note
app.post('/api/notes', (req, res) => {
    const { title, content } = req.body;

    const notes = JSON.parse(
        fs.readFileSync('./data/notes.json', 'utf8')
    );

    const newNote = {
        id: Date.now(),
        title,
        content
    };

    notes.push(newNote);

    fs.writeFileSync(
        './data/notes.json',
        JSON.stringify(notes, null, 2)
    );

    res.status(201).json({
        message: 'Note created successfully!',
        note: newNote
    });
});

const PORT = 3000;
// DELETE - Delete a note using its ID
app.delete('/api/notes/:id', (req, res) => {
    const id = Number(req.params.id);

    const notes = JSON.parse(
        fs.readFileSync('./data/notes.json', 'utf8')
    );

    const updatedNotes = notes.filter(note => note.id !== id);

    if (notes.length === updatedNotes.length) {
        return res.status(404).json({
            message: 'Note not found'
        });
    }

    fs.writeFileSync(
        './data/notes.json',
        JSON.stringify(updatedNotes, null, 2)
    );

    res.json({
        message: 'Note deleted successfully'
    });
});

app.put('/api/notes/:id', (req, res) => {
    const id = Number(req.params.id);

    const notes = JSON.parse(
        fs.readFileSync('./data/notes.json', 'utf8')
    );

    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            message: 'Note not found'
        });
    }

    note.title = req.body.title;
    note.content = req.body.content;

    fs.writeFileSync(
        './data/notes.json',
        JSON.stringify(notes, null, 2)
    );

    res.json({
        message: 'Note updated successfully',
        note
    });
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
