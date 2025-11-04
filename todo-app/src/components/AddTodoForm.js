import React, { useState } from 'react';

const AddTodoForm = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo"
        className="flex-grow p-3 border-2 border-gray-300 rounded-l-lg focus:outline-none focus:border-indigo-500 transition-colors duration-200"
      />
      <button
        type="submit"
        className="bg-indigo-600 text-white font-bold p-3 rounded-r-lg hover:bg-indigo-700 transition-colors duration-200"
      >
        Add
      </button>
    </form>
  );
};

export default AddTodoForm;
