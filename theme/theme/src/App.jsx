import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [lastDlete, setLastDelete] = useState(null);


  const handleSubmit = () =>{
    if(!input.trim()) return;

    if(editId !== null) {
      const updated = todos.map((todo) => 
        todo.id === editId ? { ...todo, text: input} : todo
      );
      setTodos(updated);
      setEditId(null);
    } else {
      setTodos([ ...todos, {id: Date.now(), text: input}]);
    }
    setInput("");
  };


  const handleDelete = (id) => {
    const deleted = todos.find((t) => t.id === id);
    setLastDelete(deleted);

    const filtered = todos.filter((t) => t.id !== id);
    setTodos(filtered);
  };

  const handleEdit = (todo) =>{
    setInput(todo.text);
    setEditId(todo.id);
     };

     const handleUndo = () => {
      if(!lastDlete) return;

      setTodos([...todos, lastDlete]);
      setLastDelete(null);
     };


     return (
          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>Todo App </h1>

            <input 
            value={input}
            onChange={(e) =>  setInput(e.target.value)}
            placeholder="Enter Task"
            />

            <button onClick={handleSubmit}>
              {editId !== null ? "Update" : "Add"}
            </button>

            <button onClick={handleUndo} disabled={!lastDlete}>
              Undo Delete
            </button>

            <ul>
              {todos.map((todo) => (
                <li key={todo.id} style={{marginTop: "10px"}}>
                  {todo.text}

                  <button onClick={() => handleEdit(todo)}>Edit</button>
                  <button onClick={() => handleDelete(todo.id)}>Delete</button>
                </li>
              ))}
            </ul>
            </div>
     );
}
export default App;