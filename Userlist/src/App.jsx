import { useState,useRef } from "react";
import UserList from "./UserList";


function App(){
  const[users, setUsers] = useState([]);
  const[input, setInput] = useState("");
  const[editIndex, setEditIndex] = useState(null);

  const inputRef = useRef();


  const handleAdd = () => {
    if(!input) return;

    if(editIndex !== null) {
      const updatedUsers = [...users];
      updatedUsers[editIndex] = input;
      setUsers(updatedUsers);
      setEditIndex(null);
    } else {
      setUsers([...users, input]);
    }

    setInput("");
    inputRef.current.focus();
  };

  const handleDelete= (index) => {
    const newUsers = users.filter((_, i) => i !== index);
    setUsers(newUsers);
  };

  const handleEdit = (index) => {
    setInput(users[index]);
    setEditIndex(index);
    inputRef.current.focus();
  };


  return(
    <div style={{textAlign: "center"}}>

      <h1>User Manager</h1>

      <input
      ref={inputRef}
      value={input}
      onChange={(e) => setInput(e.target.value)}
      placeholder="Enter Name"
      />

      <button onClick={handleAdd}>
        {editIndex !== null? "update" : "Add User"}
      </button>

      {users.length === 0 ? (
        <h3>No Users Found</h3>
      ) : (
        <UserList
        users={users}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

      
      
      )}
    </div>
  );
}

export default App;