import {Box} from "@chakra-ui/react";
import './App.css';
import Login from "./login";
import Dashboard from "./Dashboard";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const App = () =>{

  return(
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<Login/>} />
    <Route path="/dashboard" element={<Dashboard/>} />
    </Routes>
   
    </BrowserRouter>
  );
};
export default App;