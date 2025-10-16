const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Todo = require('../Models/Todo');

const app = express();

app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173' }));

mongoose.connect('mongodb://localhost:27017/todolist', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connecté à MongoDB'))
  .catch((err) => console.error('Erreur de connexion à MongoDB :', err));

// Route pour ajouter une tâche
app.post('/add', async (req, res) => {
  const { task } = req.body;
  try {
    if (!task) {
      return res.status(400).json({ error: 'La tâche est requise' });
    }
    const newTodo = new Todo({ task, isCompleted: false });
    await newTodo.save();
    console.log('Tâche ajoutée :', newTodo);
    res.status(201).json(newTodo);
  } catch (err) {
    console.error('Erreur lors de l\'ajout de la tâche :', err);
    res.status(500).json({ error: 'Erreur lors de l\'ajout de la tâche' });
  }
});

// Route pour récupérer toutes les tâches
app.get('/', async (req, res) => {
  try {
    const todos = await Todo.find();
    console.log('Tâches récupérées :', todos);
    res.status(200).json(todos);
  } catch (err) {
    console.error('Erreur lors de la récupération des tâches :', err);
    res.status(500).json({ error: 'Erreur lors de la récupération des tâches' });
  }
});

// Route pour supprimer une tâche
app.delete('/delete/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const deletedTodo = await Todo.findByIdAndDelete(id);
    if (!deletedTodo) {
      return res.status(404).json({ error: 'Tâche non trouvée' });
    }
    console.log('Tâche supprimée :', deletedTodo);
    res.status(200).json({ message: 'Tâche supprimée avec succès' });
  } catch (err) {
    console.error('Erreur lors de la suppression de la tâche :', err);
    res.status(500).json({ error: 'Erreur lors de la suppression de la tâche' });
  }
});

// Route pour mettre à jour une tâche
app.put('/update/:id', async (req, res) => {
  const { id } = req.params;
  const { task } = req.body;
  try {
    if (!task) {
      return res.status(400).json({ error: 'La tâche est requise' });
    }
    const updatedTodo = await Todo.findByIdAndUpdate(id, { task }, { new: true });
    if (!updatedTodo) {
      return res.status(404).json({ error: 'Tâche non trouvée' });
    }
    console.log('Tâche mise à jour :', updatedTodo);
    res.status(200).json(updatedTodo);
  } catch (err) {
    console.error('Erreur lors de la mise à jour de la tâche :', err);
    res.status(500).json({ error: 'Erreur lors de la mise à jour de la tâche' });
  }
});

// Route pour basculer l'état isCompleted
app.put('/toggle/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const todo = await Todo.findById(id);
    if (!todo) {
      return res.status(404).json({ error: 'Tâche non trouvée' });
    }
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { isCompleted: !todo.isCompleted },
      { new: true }
    );
    console.log('État de la tâche mis à jour :', updatedTodo);
    res.status(200).json(updatedTodo);
  } catch (err) {
    console.error('Erreur lors de la mise à jour de l\'état :', err);
    res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'état' });
  }
});

app.listen(3001, () => console.log('Serveur démarré sur le port 3001'));