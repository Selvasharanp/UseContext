import { createContext, useState } from "react";

export const AuthContext=createContext();

const AuthProvider = ({children}) => {
    //create a state to store the logged in information
    const [user,setUser]=useState(null);

    //Function to login the user
    const login= (name) => {
        setUser(name);
    }

    //Function to logout the uset
    const logout=()=>{
        setUser(null);
    }
  return (
    <AuthContext.Provider  value={{user, login, logout}} >
        {children}   
    </AuthContext.Provider>
  )
}

export default AuthProvider