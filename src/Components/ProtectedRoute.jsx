import { Navigate } from "react-router-dom";

export default function ProtectedRoute({children}){
    const isAuthencated=true;
    return isAuthencated ? children : <Navigate to="/Login"  replace />
}