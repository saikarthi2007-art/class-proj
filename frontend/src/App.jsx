import { BrowserRouter, Route, Routes} from "react-router-dom";
import Login from "./pages/login";
import Project from "./pages/project";
import Task from "./pages/task";


import Team from "./pages/team";
import Dashboard from "./pages/dashboard";
import Settings from "./pages/settings";
import Calander from "./pages/calander";
import Client from "./pages/client";
import Register from "./pages/register";
import Admin from "./pages/Admin/adminlayout";
import AdminDashboard from "./pages/Admin/dashboard";
import AdminSettings from "./pages/Admin/settings";
import Details from "./pages/Admin/details";



function App() {
  
  return (
  <BrowserRouter>
  <Routes>
  <Route path="/" element = {<Login/>} />
  <Route path="/project" element ={<Project/>} />
  <Route path ="/task"  element = {<Task/>} />

  <Route path ="/team"  element = {<Team/>} />
  <Route path ="/client"  element = {<Client/>} />
  <Route path ="/dashboard"  element = {<Dashboard/>} />
  <Route path ="/calander"  element = {<Calander/>} />
  
  <Route path ="/settings"  element = {<Settings/>} />
  <Route path="/register" element={<Register/>} />
  <Route path="/admin" element={<Admin/>}>
    <Route path="dashboard" element={<AdminDashboard/>}></Route>
    <Route path="settings" element={<AdminSettings/>}></Route>
    <Route path="details" element={<Details/>}></Route>
    
  </Route>      

  </Routes>
  
  </BrowserRouter>

  
  
 


  );
  

  
}

export default App;