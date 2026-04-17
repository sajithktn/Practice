import { useState } from "react";

function App(){

  const [isDark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(!isDark);

  };

  return(
    <div
    style={{
      backgroundColor: isDark ? "black" : "white",
      color: isDark ? "white" : "black",
      height: "100vh",
      display:"flex",
      justifyContent:"center",
      alignItems: "center",
      flexDirection: "column",
    }}
    >

      <h1>{isDark ? "Dark Mode" : "Light Mode"}</h1>

      <button onClick={toggleTheme}>
        Switch Theme
      </button>
    </div>
  );
}

export default App;