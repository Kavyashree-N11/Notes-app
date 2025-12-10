import React from 'react';

const NoteForm = ({ title, description, setTitle, setDescription, isEditing, onSubmit, onCancel }) => {
  return (
    <div className="input-group">
      <input
        type="text"
        placeholder="Project Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Project Description"
        rows="3"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={onSubmit} className="btn-primary">
          {isEditing ? 'Update Note' : 'Add Note'}
        </button>
        
        {isEditing && (
          <button onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

export default NoteForm;