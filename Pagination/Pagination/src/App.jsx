import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=3`)
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [page]);

  return (
    <div>
      <h2>Users List</h2>

      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      <button 
        onClick={() => setPage(page - 1)} 
        disabled={page === 1}
      >
        Previous
      </button>

      <span> Page {page} </span>

      <button onClick={() => setPage(page + 1)}>
        Next
      </button>

    </div>
  );
}

export default App;