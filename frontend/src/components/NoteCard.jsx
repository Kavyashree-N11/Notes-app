import React from 'react';
import { FiEdit2, FiTrash2 } from "react-icons/fi"; // npm install react-icons

const NoteCard = ({ note, onEdit, onDelete }) => {
  return (
    <div className="note-card">
      <h3>{note.title}</h3>
      <p>{note.description}</p>
      <div className="note-actions">
        <button onClick={() => onEdit(note)} className="icon-btn edit"><FiEdit2 /></button>
        <button onClick={() => onDelete(note._id)} className="icon-btn delete"><FiTrash2 /></button>
      </div>
    </div>
  );
};
export default NoteCard;