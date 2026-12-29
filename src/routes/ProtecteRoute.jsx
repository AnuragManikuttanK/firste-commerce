import { useSelector } from "react-redux";
import { Navigate,Outlet } from "react-router-dom";

function ProtecteRoute(){
    const {isAuthenticated}=useSelector((state)=>state.auth);
    if(!isAuthenticated){
        return <Navigate to="/login" replace/>
    }
    return <Outlet/>
}

export function GuestRoute(){
    const {isAuthenticated}= useSelector((state)=>state.auth);

    if(isAuthenticated){
        return <Navigate to="/" replace/>
    }
    return <Outlet/>
}

export default ProtecteRoute;