import {Link} from "react-router-dom";
import "../css/App.css";
import { useContext } from "react";
import { globalVariableContainer } from "./globalContextFile";

function Navbar() {
    const {user, logout} = useContext(globalVariableContainer);

    return(
        <nav className="flex">
            <div>
                <Link className="nav-link" to="/">Home</Link>
                <Link className="nav-link" to="/Profile">Profile</Link> 
                {user.isAuthenticated ?
                    <button onClick={logout}> Logout </button> 
                : <Link className="nav-link" to="/Login">Login</Link>
                }
            </div>  
            
        </nav>
    )
}

export default Navbar;


