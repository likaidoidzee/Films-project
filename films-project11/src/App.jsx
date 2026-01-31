import { BrowserRouter, Route, Routes } from "react-router-dom";
import Signin from "./Signin";
import Signup from "./Signup";
import Home from "./Home";
import ProtectedRoute from "./ProtectedRoute";


function App() {
   return ( 
   <> 
   <BrowserRouter> 
   <Routes> 
     <Route path="/" element={<Home />} />
    <Route path="/signin" element={<Signin />} /> 
    <Route path="/signup" element={<Signup />} /> 
    <Route path="/home" element={<Home />} /> 
    </Routes> 
    </BrowserRouter> 
    </>
     ); 
    }
export default App;
 