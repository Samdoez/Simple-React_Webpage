import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { globalVariableContainer } from "./globalContextFile";

function Login() {
    const [username, setUsername] = useState("");
    const navigate = useNavigate();
    const {user, login} = useContext(globalVariableContainer)

    function submitForm(e){
        e.preventDefault();
        const nameData = String(username ?? "").trim();
        if (!nameData) return;
        console.log(nameData);
        
        login(username);
        navigate ("/Profile");
    }

    return(
        <div>
            <form onSubmit={submitForm} >
                <label>
                    Name : 
                    <input type="text" id="username" placeholder="Enter your name" value={username} 
                    onChange={(e) =>{
                        setUsername(e.target.value)
                    }}/>
                </label>

                        <div>
                                <button type="submit">Submit</button>
                        </div>

            </form>
        </div>
    )
}

export default Login;


