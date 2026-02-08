import React from 'react'
import { useState, useEffect } from 'react'

function TodoItem({ todo, handleComplete, onUpdate, handleDelete }) {

  const [editTodo, setEditTodo] = useState(todo.task);
  const [editable, setEditable] = useState(false);

  useEffect(() => {
    setEditTodo(todo.task);
  }, [todo.task]);

  const handleEditText = () => {
    if (editable) {
      onUpdate(todo._id, editTodo);
    }
    setEditable((prev) => !prev);
  };
 
  return (
    <div
      className={`flex w-full border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${
        todo.completed ? "bg-green-300" : "bg-violet-400"
      }`}
    >
      <input
        type="checkbox"
        className="cursor-pointer"
        checked={todo.completed}
        onChange={() => handleComplete(todo._id, !todo.completed)}
      />
      <input
        type="text"
        className={`border outline-none w-full bg-transparent rounded-lg ${
          editable ? "border-black/10 px-2" : "border-transparent"
        } ${todo.completed ? "line-through" : ""}`}
        value={editTodo}
        onChange={(e) => setEditTodo(e.target.value)}
        readOnly={!editable}
      />
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
        onClick={() => {
          handleEditText();
        }}
        disabled={todo.completed}
      >
        {editable ? "📁" : "✏️"}
      </button>
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
        onClick={() => handleDelete(todo._id)}
      >
        ❌
      </button>
    </div>
  );
}

export default TodoItem