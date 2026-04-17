import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login(){
    const navigate = useNavigate();

    const [ loginData, setLoginData] = useState({
        email: "",
        password: ''

    });

    const handleLogin = (e) =>{
        e.preventDefault();
        console.log("Logged in", loginData);
        navigate("/home");
    };

    return(
        <div>
            <h2>Login Page</h2>
            <form onSubmit={handleLogin}>

                <input 
                type="email"
                placeholder="Email"
                onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                />
                <br /> <br />

                <input
                type="password"
                placeholder="Password"
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
               /> <br /> <br />

               <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;