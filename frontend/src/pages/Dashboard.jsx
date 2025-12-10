import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import NoteCard from '../components/NoteCard';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const config = { headers: { 'Authorization': token } };

  useEffect(() => {
    if (!token) {
      navigate('/login');
    } else {
      fetchNotes();
    }
  }, [navigate, token]);

  const fetchNotes = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/notes', config);
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`http://localhost:5000/api/notes/${editId}`, form, config);
        setIsEditing(false);
        setEditId(null);
      } else {
        await axios.post('http://localhost:5000/api/notes', form, config);
      }
      setForm({ title: '', description: '' });
      fetchNotes();
    } catch (err) {
      alert("Error saving note");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this note?")) {
      try {
        await axios.delete(`http://localhost:5000/api/notes/${id}`, config);
        fetchNotes();
      } catch (err) {
        alert("Error deleting note");
      }
    }
  };

  const handleEdit = (note) => {
    setForm({ title: note.title, description: note.description });
    setIsEditing(true);
    setEditId(note._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container">
      <Navbar />
      
      {/* Note Input Form */}
      <div className="input-group">
        <input 
          type="text" placeholder="Title" value={form.title} 
          onChange={e => setForm({...form, title: e.target.value})} 
        />
        <textarea 
          placeholder="Description" rows="3" value={form.description} 
          onChange={e => setForm({...form, description: e.target.value})} 
        />
        <div style={{display:'flex', gap:'10px'}}>
          <button onClick={handleSubmit} className="btn-primary">
            {isEditing ? 'Update Note' : 'Add Note'}
          </button>
          {isEditing && (
            <button onClick={() => {setIsEditing(false); setForm({title:'', description:''})}} className="btn-secondary">
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Notes Display */}
      <div className="notes-grid">
        {notes.length > 0 ? (
          notes.map(note => (
            <NoteCard key={note._id} note={note} onEdit={handleEdit} onDelete={handleDelete} />
          ))
        ) : (
          <p style={{textAlign: 'center', color: '#94a3b8'}}>No notes found. Create one!</p>
        )}
      </div>
    </div>
  );
};
export default Dashboard;