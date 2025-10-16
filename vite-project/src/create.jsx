import React, { useState } from 'react';
import axios from 'axios';

function Create({ addTodo }) {
  const [task, setTask] = useState('');

  const handleAdd = async () => {
    if (task.trim()) {
      try {
        const response = await axios.post('http://localhost:3001/add', { task });
        console.log('Tâche ajoutée :', response.data);
        addTodo(response.data);
        setTask('');
      } catch (err) {
        console.error('Erreur lors de l\'ajout de la tâche :', err);
      }
    }
  };

  return (
    <div className="create_form">
      <input
        type="text"
        placeholder="Ajouter une tâche"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button type="button" onClick={handleAdd}>
        Ajouter
      </button>
    </div>
  );
}

export default Create;