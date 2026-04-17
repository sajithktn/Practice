/*import React, { useState } from "react";
import "./App.css";

function App(){
  const[todos, setTodos] = useState([]);
  const[input, setInput] = useState("");
  const[editId, setEditId] = useState(null);

  const handleAdd =  () => {
    if(!input) return;

    if(editId){
      setTodos(
        todos.map((todo) => 
       todo.id === editId ? { ...todo, text: input } :todo )
      );
      setEditId(null);
    }else {
      setTodos([...todos, { id: Date.now(), text: input }]);
    }

    setInput("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleEdit = (todo) =>{
    setInput(todo.text);
    setEditId(todo.id);
  };

  return(
    <div className="container">
      <h1>✨ My Todo List</h1>

      <div className="todo-input">

        <input
        value={input}
        placeholder="Enter Ypur Task"
        type="text"
        onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={handleAdd}>
        {editId ? "Update": "Add"}
        </button>
      </div>

      <div className="todo-grid">
        {todos.map((todo) => (
          <div className="todo-card" key={todo.id}>
            <p>{todo.text}</p>

            <div className="btn-group">
              <button onClick={() => handleEdit(todo)}>✏️</button>
              <button onClick={() => handleDelete(todo.id)}>🗑️</button>
              </div>
         </div>  
        ))}
      </div>
    </div>
  );
}
export default App;
*/

import { useState } from "react";

function App(){
  const[todos, setTodos] = useState([]);
  const[input, setInput] = useState("");
  const[editId, setEditId] = useState(null);


  const handleAdd = () =>{
    if(!input.trim()) return;

    if(editId !== null){
      const updated = [...todos];
      updated[editId] = input;
      setTodos(updated);
      setEditId(null);
    } else {

      setTodos([...todos, input]);
    }

    setInput("");  
  }

  const handleDelete = (index) => {
    const filtered = todos.filter((_, i) => i !== index)
    setTodos(filtered);
  }

  const handleEdit = (index) => {
    setInput(todos[index]);
    setEditId(index);
  };

  return(
    <div>
      <h1> Todo List</h1>

      <input 
      value={input}
      type="text"
      placeholder="Enter Task"
      onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleAdd} >
        {editId !== null ? "Update" : "Add"}
      </button>

      {todos.map((todo, index) =>(
        <div key={index}>
          <span>{todo}</span>

          <button onClick={() => handleEdit(index)}>Edit</button>
          <button onClick={() => handleDelete(index)}>Delete</button>
          </div>
      ))}
    </div>
  );
}
export default App;