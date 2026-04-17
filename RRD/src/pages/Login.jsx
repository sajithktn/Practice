import { useNavigate } from "react-router-dom";

function Login(){

    const navigate = useNavigate();

    const handleLOgin = () => {
        navigate("/home");
    };


    return(
        <div style={{textAlign: "center"}}>
            <h1>Login</h1>

           
            <input type="emmail" placeholder="Email" /> <br /> <br />
            <input type="password" placeholder="password" /> <br /> <br />
            
            <button onClick={handleLOgin}>Lgin</button>
              </div>
    );
}

export default Login;