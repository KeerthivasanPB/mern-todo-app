import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'
import TodoForm from './components/TodoForm.jsx'
import TodoItem from './components/TodoItem.jsx'

function App() {
  const [todos, setTodos] = useState([]);
  useEffect(() => {

    const getTodos = async () => {
      try{
        const res = await axios.get('http://localhost:5000/todos')
        console.log(res.data)
        setTodos(res.data)
      }catch(err){
       console.error(err)
      }
    }
    
    getTodos()
    
  },[])

  const onAdd = async (task) => {
    try {
      const res = await axios.post("http://localhost:5000/todos", {
        task: task,
      });
      setTodos((prev) => [...prev, res.data]);
      console.log(res.data);
    } catch (err) {
      console.error(err);
    }
  }
  const handleComplete = async (id, completed) => {
      try{
        const res = await axios.patch("http://localhost:5000/todos/" + id, {completed});
        setTodos(prev =>
        prev.map(todo =>
          todo._id === id ? res.data : todo
        ))
      }
      catch(err){
        console.error(err);
      }
    }
    const onUpdate = async (id , task) => {
      try {
        const res = await axios.patch("http://localhost:5000/todos/" + id, {task});
        setTodos((prev) =>
          prev.map((todo) => (todo._id === id ? res.data : todo))
        );
        console.log(res.data);
      } catch (error) {
        console.log(error);
      }
    }

    const handleDelete = async (id) => {
      try {
        const res = await axios.delete("http://localhost:5000/todos/" + id);
        setTodos((prev) => prev.filter((todo) => todo._id !== id));
        console.log(res.data);
      } catch (error) {
        console.log(error);
      }
    }
  return (
    
    <div className="bg-[#172842] min-h-screen py-8">
      <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
        <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            <TodoForm onAdd = {onAdd}/>
          </div>
          <div className="flex flex-wrap gap-y-3">
            {
              todos.length === 0 
              ?
              <div>No work to do</div> : 
              todos.map((todo) => (
              <TodoItem 
               todo = {todo}
               handleComplete = {handleComplete}
               onUpdate = {onUpdate}
               handleDelete={handleDelete}/>
              ))
            }
          </div>
      </div>
    </div>
  )
}

export default App
