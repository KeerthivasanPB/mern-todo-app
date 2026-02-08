import React from 'react'
import { useState } from 'react'


function TodoForm({onAdd}) {
  const [task, setTask] = useState('');
  const add = async (e) => {
    e.preventDefault();
    onAdd(task);
    setTask('');
  }

  return (
    <form onSubmit={add} className="flex">
      <input
        type="text"
        value = {task}
        placeholder="Write Todo..."
        className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
        onChange={(e) => setTask(e.target.value)}
      />
      <button
        type="submit"
        className="rounded-r-lg px-3 py-1 bg-blue-400 text-white shrink-0"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm