import { Link, Outlet } from "react-router-dom";

function Dashboard() {
    return(
        <div style={{textAlign: "center"}}>
            <h1>Dashboard</h1>

            <div style={{display: "flex", gap: "20px", justifyContent: "center"}}>
                <Link to="profile">Profile</Link>
                <Link to="settings">Settings</Link>
            </div>

            <hr />

            <Outlet />
        </div>
    );
}

export default Dashboard;