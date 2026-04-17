import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import { Navigate } from "react-router-dom";
function App(){

  return(
    <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />

      <Route path="/dashboard" element={<Dashboard />} >
      <Route path="profile" element={<Profile />} />
      <Route path="settings" element={<Settings />} />
      <Route>
          
      </Route>
      </Route>
    </Routes>
    
  );
}
export default App;