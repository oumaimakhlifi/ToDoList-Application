import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Create from './create';

function Home() {
  const [todos, setTodos] = useState([]);

  // Charger les tâches depuis l'API au montage du composant
  useEffect(() => {
    axios
      .get('http://localhost:3001/get')
      .then((result) => setTodos(result.data))
      .catch((err) => console.error('Erreur lors de la récupération des tâches :', err));
  }, []);

  const addTodo = (newTodo) => {
    setTodos([...todos, newTodo]);
  };

  return (
    <div className="home">
      <h2>Todo List</h2>
      <Create addTodo={addTodo} />
      {todos.length === 0 ? (
        <div className="no_record">
          <h2>Aucun enregistrement</h2>
        </div>
      ) : (
        todos.map((todo, index) => (
          <div key={index} className="todo_item">
            {typeof todo === 'string' ? todo : todo.task}
          </div>
        ))
      )}
    </div>
  );
}

export default Home;