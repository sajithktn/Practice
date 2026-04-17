import { NavLink } from "react-router-dom";

function Navbar() {

    return(
        <nav>
            <NavLink
            to="/"
            style={({isActive}) => ({
                color: isActive ? "red" : "black",
                fontWeight: isActive ? "bold" : "normal"
            })}
            >
                Home
            </NavLink>

            <NavLink
            to="/about"
            className={({isActive}) => isActive ? "active-link" : ""}
            >
                About
            </NavLink>
        </nav>
    );
}
export default Navbar;