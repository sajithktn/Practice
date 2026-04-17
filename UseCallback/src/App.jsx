/*import { memo, useState } from "react";

const Child = memo (function Child(){
  console.log("Rendering");
  return <h2>Child Rendered</h2>
});

 function App(){
  const[count, setCount] = useState(0);

  return(
    <div>
      <h1>React Memo Check</h1>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <Child />
    </div>
  );
 } 

 export default App;
 

 import { useState, memo, useCallback } from "react";

 const Child = memo(({onClick}) => {
  console.log("Child Rendered");
  return <button onClick={onClick}>Click Here...</button>;
 });


 function App(){
  const[count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Clicked");
  },[]);
  
  return(
    <div>
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>Increase</button>

      <Child onClick={handleClick} />
    </div>
  )
 }
 export default App;
*/

import { useState, useMemo } from "react";

function App() {
  const[count, setCount] = useState(0);
  const[text, setText] = useState("");

  const expCalc = (num) => {
    console.log("Calculating...");
    for( let i = 0; i< 100000000 ; i++) {}
    return num*2;
  };

  const result  = useMemo(() => {
    return expCalc(count);
  },[count]);

  return (
    <div>
      <h1>{result}</h1>

      <button onClick={() => setCount(count + 1)}>Increase</button>

      <input
      value={text}
      onChange={(e) => setCount(e.target.value)}
      />
    </div>
  );
}

export default App;