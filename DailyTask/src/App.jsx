import { useState } from "react";

function App(){
  const[todos, setTodos] = useState([]);
  const[input, setInput] = useState("");
  const[editId, setEditId] = useState(null);

  const handleAdd = () => {
    if(input.trim() === "")return;

    if(editId !== null){
      updatedTodos = 
    }
  }
}