import React, { useState } from "react";
import Header from "./Header";
import NoteInput from "./NoteInput";
import NoteList from "./NoteList";
import { getInitialData } from "../utils/data";

function NoteApp() {
  const [notes, setNotes] = useState(getInitialData());
  const [search, setSearch] = useState("");

  const addNote = (note) => setNotes([...notes, note]);
  const deleteNote = (id) => setNotes(notes.filter((note) => note.id !== id));
  const archiveNote = (id) =>
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, archived: !note.archived } : note
      )
    );

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header onSearch={setSearch} />
      
      <div className="note-app">
        <NoteInput addNote={addNote} />

        <h2>Catatan Aktif</h2>
        <NoteList
          notes={filteredNotes.filter((note) => !note.archived)}
          onDelete={deleteNote}
          onArchive={archiveNote}
        />

        <h2>Arsip</h2>
        <NoteList
          notes={filteredNotes.filter((note) => note.archived)}
          onDelete={deleteNote}
          onArchive={archiveNote}
        />
      </div>
    </>
  );
}

export default NoteApp;