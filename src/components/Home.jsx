import { useContext } from "react";
import { globalVariableContainer } from "./globalContextFile";

function Home() {
    const {user} = useContext(globalVariableContainer);

    return(
        <>
            <h1>Home Page</h1>      
            { user.isAuthenticated ? <p>Welcome {user.name}</p>
                : <p>You are not logged in </p>
            }
        </>
    )
}

export default Home;


