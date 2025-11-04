import React from 'react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <div className={`flex items-center justify-between p-4 mb-2 rounded-lg shadow-sm ${todo.completed ? 'bg-green-100' : 'bg-gray-50'}`}>
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
          className="h-6 w-6 rounded-full border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
        />
        <span className={`ml-4 text-lg ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
          {todo.text}
        </span>
      </div>
      <button
        onClick={onDelete}
        className="text-red-500 hover:text-red-700 font-semibold transition-colors duration-200"
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
