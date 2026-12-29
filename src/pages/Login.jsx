import '../styles/Login.css';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate,Link } from 'react-router-dom';
import {login} from "../redux/slices/authSlice";
import {getUsers} from "../services/userService";
import { Eye,EyeOff } from 'lucide-react';

function Login(){
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [showPassword,setShowPassword]=useState(false);
    const [error,setError]=useState("");
    const dispatch=useDispatch();
    const navigate=useNavigate();

    const handleLogin=async(e)=>{
        e.preventDefault();

        try{
            const users=await getUsers();
            const user=users.find((item)=>item.email===email && item.password===password);

            if(!user){
                setError("Invalid email or password");
                return;
            }
            if(user.isBlocked){
                setError("Your account has been blocked. Please contact admin.");
                return;
            }
            const {password:savedPassword,...safeUser}=user;
            dispatch(login(safeUser));
            navigate("/");
        }catch(error){
            setError("Something went wrong. Please try again.");
        }
    }


    return(
        <div className="login-page">
            <section className="login-section">
                <div className="login-container">
                    <div className="login-heading">
                        <p>WELCOME BACK</p>
                        <h1>Login to TerraCraft</h1>
                        <span>Welcome back! Please enter your details.</span>
                    </div>
                    <form className="login-form" onSubmit={handleLogin}>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                             type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                            required
                            />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <div className='password-input-wrapper'>
                            <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            required
                            />
                            <button
                               type='button'
                               className='password-toggle-btn'
                               onClick={()=>setShowPassword(!showPassword)}
                               aria-label={showPassword ? "Hide password" : " show password"}
                               >
                                {showPassword ? (
                                    <EyeOff size={20}/>
                                   ):(
                                    <Eye size={20}/>
                                   )}
                               </button>
                               </div>
                            </div>
                            {error && <p className='error-message'>{error}</p>}
                            <button type="submit" className="login-submit-btn">
                                Login
                            </button>
                    </form>
                    <p className="register-link">
                        Don't have an account? <Link to="/register">Register</Link>
                    </p>
                </div>
            </section>
        </div> 
    )
}

export default Login;