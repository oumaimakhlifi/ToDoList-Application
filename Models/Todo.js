const mongoose = require('C:/Users/ASUS/Desktop/TodoList/server/node_modules/mongoose');

const TodoSchema = new mongoose.Schema({
  task: {
    type: String,
    required: true,
    trim: true,
  },
  isCompleted: {
    type: Boolean,
    default: false,
  },
}, {
  collection: 'todos',
  timestamps: true,
});

const TodoModel = mongoose.model('Todo', TodoSchema);

module.exports = TodoModel;