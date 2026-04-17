/*

import { useState, useEffect } from "react";

function App() {

  const[quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
    .then((res) => res.json())
    .then((data) => {
      setQuotes(data.quotes.slice(0, 10))
    })
    .catch((err) => console.log(err));
  },[]);

  return(
    <div>
      <h1>Quotes List</h1>

      {quotes.map((item) => (
        <h2 key={item.id}>{item.quote}</h2>

      ))}
    </div>
  );

}
export default App;
*/


import { useState, useEffect } from "react";

function App(){

  const[quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
    .then((res) => res.json())
    .then((data) => {
      setQuotes(data.quotes.slice(0, 10))     
    })
    .catch((err) => {
        console.log(err, "Error occured");
      });
  },[])

  return(
    <div>
      <h1>Users</h1>

     {quotes.map((t) => (
      <li key={t.id}>{t.quote}</li>
     ))}
    </div>
  );

}
export default App;