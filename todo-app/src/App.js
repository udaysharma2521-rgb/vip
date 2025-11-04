import React, { useState } from 'react';
import './App.css';
import TodoItem from './components/TodoItem';
import AddTodoForm from './components/AddTodoForm';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a Todo App', completed: false },
    { id: 3, text: 'Deploy to production', completed: false },
  ]);

  const handleToggle = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleAdd = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center font-sans">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-lg">
        <h1 className="text-4xl font-extrabold mb-6 text-gray-800 text-center">Todo App</h1>
        <AddTodoForm onAdd={handleAdd} />
        <div className="mt-6">
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={() => handleToggle(todo.id)}
              onDelete={() => handleDelete(todo.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
