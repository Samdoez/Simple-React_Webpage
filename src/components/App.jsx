import { Route, Routes } from "react-router-dom";
import { createContext, useState } from "react";
import { globalVariableContainer } from "./globalContextFile";
import Navbar from "./Navbar";
import Home from "./Home";
import Login from "./Login";
import Profile from "./Profile";
import Notfound from "./Notfound";

function App() {
  const [user, setUser] = useState({name:"", isAuthenticated: false});

  function login(name) {
    setUser({name:name, isAuthenticated:true}); 
  }
  function logout() {
    setUser({name:"", isAuthenticated:false}); 
  }

  return (
    <>
      <globalVariableContainer.Provider value={{user, login, logout}}>
        <Navbar />

        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/Profile" element={<Profile />} />
            <Route path="*" element={<Notfound />} />
        </Routes>
      </globalVariableContainer.Provider>
    </>
  )
}

export default App;

