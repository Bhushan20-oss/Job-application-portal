import { useState } from "react";
import { UserContext } from "./UserContext";
export const UserProvider=({children})=>{

    const[user, setUser] = useState({
        name:'User',
        email:'guest@gmail.com'
    });

    const updateUser =(updatedUser)=>{
        setUser(updatedUser);
    };

    return(
        <UserContext.Provider value={{user, updateUser}}>
            {children}
        </UserContext.Provider>
    );
};