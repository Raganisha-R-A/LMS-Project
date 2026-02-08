import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Courses from "./pages/Courses";
import AddCourse from "./pages/AddCourse";

function App(){
 const [page,setPage]=useState("home");

 return(
  <div>
   <Navbar setPage={setPage}/>

   {page==="home" && <Home/>}
   {page==="login" && <Login/>}
   {page==="courses" && <Courses/>}
   {page==="add" && <AddCourse/>}
  </div>
 );
}
export default App;