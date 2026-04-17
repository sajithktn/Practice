import { useRef } from "react";

function FocusInput(){
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };


  return (
    <div style={{textAlign: "center", margingTop: "50px"}}>
      <h2>useRef Focus Example</h2>

      <input 
      ref={inputRef}
      type="text"
      placeholder="Click button to Focus"
      />

      <br /> <br />

      <button onClick={handleFocus}>Focuss Input</button>
    </div>
  );
}

export default FocusInput;