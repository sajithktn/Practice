/*import { useState } from "react";

function App() {
  const[count, setCount] = useState(0);


const increment = () => {
  setCount((prev) => prev + 1);
}

const decrement = () => {
  setCount((prev) => prev - 1);
}

const reset = () => {
  setCount(0);
}
  return(
    <div>
      <h1>Counter</h1>
      <h2>{count}</h2>

      <button onClick={increment}>increase</button>
      <button onClick={decrement}>Decrease</button>
      <button onClick={reset}>Reset</button>

    </div>
  );
}
export default App;
*/

import { useState } from "react";

function App(){
  
 const[count, setCount] = useState(0);


  const increment =() => {
     if(count >= 20) return;

     if( count >= 10){
      setCount( (prev) => prev + 2);
     } else {
      setCount((prev) => prev + 1);
     }
  };

  const decrement = () => {
    if(count <= 0) return;

    if(count <= 20 && count > 10){
      setCount((prev) => prev - 2)
    } else{
      setCount((prev) => prev - 1 );
    }
  };

return(

  <div>
    <h1>Counter with Condition</h1>

   <h1>{count}</h1>

   <button onClick={increment}>Increase</button>
   <button onClick={decrement}>Decrease</button>
  </div> 
);
}

export default App;