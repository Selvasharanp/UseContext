import React, { useContext } from 'react'
import { AuthContext } from './AuthContext'

const ProtectedRoute = ({children}) => {
    const {user} = useContext(AuthContext);
    if(!user)
    {
        return <Navigate to="/login"/>
    }
    return children;
  return (
    <div>ProtectedRoute</div>
  )
}

export default ProtectedRoute