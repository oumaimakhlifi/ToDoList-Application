import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Create from './create';
import './index.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editTask, setEditTask] = useState('');

  // Récupérer les tâches au chargement
  useEffect(() => {
    axios.get('http://localhost:3001/')
      .then((res) => {
        console.log('Tâches récupérées :', res.data);
        setTodos(res.data);
      })
      .catch((err) => console.error('Erreur lors de la récupération des tâches :', err));
  }, []);

  // Ajouter une tâche
  const addTodo = (newTodo) => {
    setTodos([...todos, newTodo]);
  };

  // Barrer/débarrer une tâche
  const toggleComplete = async (id) => {
    try {
      const response = await axios.put(`http://localhost:3001/toggle/${id}`);
      setTodos(todos.map(todo =>
        todo._id === id ? response.data : todo
      ));
      console.log('État de la tâche mis à jour :', response.data);
    } catch (err) {
      console.error('Erreur lors de la mise à jour de l\'état :', err);
    }
  };

  // Supprimer une tâche
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/delete/${id}`);
      setTodos(todos.filter(todo => todo._id !== id));
      console.log('Tâche supprimée :', id);
    } catch (err) {
      console.error('Erreur lors de la suppression de la tâche :', err);
    }
  };

  // Démarrer l'édition d'une tâche
  const startEditing = (todo) => {
    setEditingId(todo._id);
    setEditTask(todo.task);
  };

  // Mettre à jour une tâche
  const updateTodo = async (id) => {
    if (!editTask.trim()) return;
    try {
      const response = await axios.put(`http://localhost:3001/update/${id}`, { task: editTask });
      setTodos(todos.map(todo =>
        todo._id === id ? response.data : todo
      ));
      setEditingId(null);
      setEditTask('');
      console.log('Tâche mise à jour :', response.data);
    } catch (err) {
      console.error('Erreur lors de la mise à jour de la tâche :', err);
    }
  };

  return (
    <div>
      <h1>Todo List</h1>
      <Create addTodo={addTodo} />
      <ul>
        {todos.map((todo) => (
          <li
            key={todo._id}
            className={todo.isCompleted ? 'completed' : ''}
            onClick={() => toggleComplete(todo._id)}
          >
            {editingId === todo._id ? (
              <div className="edit_form">
                <input
                  type="text"
                  value={editTask}
                  onChange={(e) => setEditTask(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && updateTodo(todo._id)}
                />
                <button onClick={() => updateTodo(todo._id)}>Sauvegarder</button>
                <button onClick={() => setEditingId(null)}>Annuler</button>
              </div>
            ) : (
              <>
                <span>{todo.task}</span>
                <div className="actions">
                  <button onClick={() => startEditing(todo)}>Modifier</button>
                  <button onClick={() => deleteTodo(todo._id)}>Supprimer</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;