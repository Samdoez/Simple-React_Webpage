import { useContext } from "react";
import { globalVariableContainer } from "./globalContextFile";

function Profile() {
    const {user} = useContext(globalVariableContainer)

    return(
        <div>
            { user.isAuthenticated ? 
                <div>
                    <h1>This is {user.name} Profile</h1>
                    <p>You can read more about his achievments</p>
                </div>
                : <p>You are not logged in </p>
            }

        </div>
    )
}

export default Profile;


