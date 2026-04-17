import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {
    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("registered", user);
        navigate("/login");
    };

    return (
        <div>
            <h2>Register Page</h2>

            <form onSubmit={handleSubmit}>

                <input
                type="text"
                placeholder="Name"
                onChange={(e) => setUser({...user, name: e.target.value})}
                /> <br /> <br />


                <input
                    type="email"
                    placeholder="Email"
                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                />
                <br /><br />

                <input 
                type="password"
                placeholder="Password"
                onChange={(e) => setUser({...user, password: e.target.value})}
                /> <br /> <br />

                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default Register;
