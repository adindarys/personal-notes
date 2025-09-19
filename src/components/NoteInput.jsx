import React, { useState } from "react";

function NoteInput({ addNote }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [limit, setLimit] = useState(50);

  const onTitleChange = (e) => {
    if (e.target.value.length <= 50) {
      setTitle(e.target.value);
      setLimit(50 - e.target.value.length);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && body.trim()) {
      addNote({
        id: +new Date(),
        title,
        body,
        archived: false,
        createdAt: new Date().toISOString(),
      });
      setTitle("");
      setBody("");
      setLimit(50);
    }
  };

  return (
    <div className="note-input">
      <h2>Buat catatan</h2>
      <p className="note-input__title__char-limit">Sisa karakter: {limit}</p>
      <form onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Ini adalah judul ..."
          value={title}
          onChange={onTitleChange}
        />
        <textarea
          placeholder="Tuliskan catatanmu di sini ..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
        ></textarea>
        <button type="submit">Buat</button>
      </form>
    </div>
  );
}

export default NoteInput;