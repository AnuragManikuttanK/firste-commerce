import { useState,useEffect } from "react";
import {useDispatch,useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import { adminLogin } from "../../redux/slices/adminAuthSlice";
import { loginAdmin } from "../../services/adminService";
import "../../styles/Admin/AdminLogin.css";
import { Eye,EyeOff } from "lucide-react";


function AdminLogin(){
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState("");
    const [show,setShow]=useState(false);
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const {isAuthenticated}=useSelector((state)=>state.adminAuth);

    useEffect(()=>{
        if(isAuthenticated){
            navigate("/admin/dashboard",{replace:true});
        }
    },[isAuthenticated,navigate]);

    const handleSubmit=async(e)=>{
        e.preventDefault();
        setError("");
            try{
                const admin=await loginAdmin(email,password);
                if(!admin){
                    setError("Invalid email or password");
                    return;
                }
                dispatch(adminLogin(admin));
            }catch(error){
                setError("Something went wrong.Please try again.");
            }
    };
    return (
        <div className="admin-login">
            <h2>Admin Login</h2>
            <form onSubmit={handleSubmit}>
                <input 
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  required
                  />
                  <div className="password-input-wrapper">
                  <input 
                    type={show ? "text" : "password"}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    required
                    />
                    <button
                       type="button"
                       className="password-toggle-btn"
                       onClick={()=>setShow(!show)}
                       aria-label={show ? "Hide password" : "show password"}
                       >
                        {show ? (
                            <EyeOff size={20}/>
                        ):(
                            <Eye size={20}/>
                        )}
                       </button>
                       </div>
                    {error && <p>{error}</p>}
                    <button type="submit">Login</button>
            </form>
        </div>
    )
}

export default AdminLogin;