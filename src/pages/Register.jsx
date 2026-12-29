import '../styles/Register.css';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
// import { register } from '../redux/slices/authSlice';
import { getUsers, registerUser } from "../services/userService";
import { Eye, EyeOff } from "lucide-react";
import { validatePassword } from '../utils/passwordValidation';


function Register() {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({ ...formData, [name]: value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        if (!validatePassword(formData.password)) {
            setError("Password must contain at Least 8 Characters,one uppercase,onelowercase,one number and one special character");
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }
        try {
            const users = await getUsers();
            const existingUser = users.find((user) => user.email === formData.email);
            if (existingUser) {
                setError("Email already registered");
                return;
            }
            const newUser = {
                name: formData.fullName,
                email: formData.email,
                password: formData.password
            };
            const response = await registerUser(newUser);
            const { password: savedPassword, ...safeUser } = response;
            // dispatch(register(safeUser));
            navigate("/login");
        } catch (error) {
            setError("Registration failed.Please try again.");
        }
    };
    return (
        <div className='register-page'>
            <section className='register-section'>
                <div className='register-container'>
                    <div className='register-heading'>
                        <p>JOIN MOSSORA</p>
                        <h1>Create Account</h1>
                        <span>Create your account and explore out collection.</span>
                    </div>
                    <form className='register-form' onSubmit={handleRegister}>
                        <div className='form-group'>
                            <label>Full Name</label>
                            <input
                                type='text'
                                placeholder='Enter your full name'
                                name='fullName'
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className='form-group'>
                            <label>Email Address</label>
                            <input
                                type='email'
                                placeholder='Enter your email'
                                name='email'
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className='form-group'>
                            <label>Password</label>
                            <div className='password-input-wrapper'>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder='Create a password'
                                    name='password'
                                    value={formData.password}
                                    onChange={handleChange}
                                    minLength={8}
                                    required
                                />
                                <button
                                    type='button'
                                    className='password-toggle-btn'
                                    onClick={() => setShowPassword(prev => !prev)}
                                    aria-label={showPassword ? "Hide password" : "show password"}
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>
                        <div className='form-group'>
                            <label>Confirm Password</label>
                            <div className='password-input-wrapper'>
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder='Confirm your password'
                                    name='confirmPassword'
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />
                                <button
                                    type='button'
                                    className='password-toggle-btn'
                                    onClick={() => setShowConfirmPassword(prev => !prev)}
                                    aria-label={showConfirmPassword ? "Hide confirm password" : "show confirm password"}
                                >
                                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>
                        {error && <p className='error-message'>{error}</p>}
                        <button type='submit' className='register-submit-btn'>
                            Create Account
                        </button>
                    </form>
                    <p className='login-link'>
                        Already have an account? <Link to="/login">Login</Link>
                    </p>
                </div>
            </section>
        </div>
    )
}

export default Register;