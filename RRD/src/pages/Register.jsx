import { useNavigate } from "react-router-dom";

function Register(){

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate("/Login");
    };

    return(
        <div style={{textAlign: "center"}}>
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Name" /> <br /> <br />
                  <input type="email" placeholder="Email" /> <br /> <br />
                    <input type="password" placeholder="Password" /> <br /> <br />

                    <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default Register;
