import { useReducer } from "react";

const initialState = { count: 0};

function reducer (state, action) {
  switch (action.type){

    case "increment":
      return { count: state.count + 1};

      case "decrement":
        return { count: state.count - 1};
        
        case "reset":
          return initialState ;
        default:
          return state;

  }

}

function App() {

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
     <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter using useReducer</h1>

       <h2>{state.count}</h2>

       <button onClick={() => dispatch({type: "increment"})}>
        Increase</button> 

        <button onClick={() => dispatch({type: "decrement"})}>
          Decrease
        </button>

        <button onClick={() => dispatch({type: "reset"})}>
          Reset
        </button>
    </div>
  );
}

export default App;