import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { getUserById, changeUserPassword } from "../services/userService";
import { updateAuthUser } from "../redux/slices/authSlice";
import "../styles/ChangePassword.css";
import { useNavigate } from "react-router-dom";
import { validatePassword } from "../utils/passwordValidation";

function ChangePassword() {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });
    const navigate = useNavigate();

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        setError("");
        setSuccess("");
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        if (!validatePassword(formData.newPassword)) {
            setError("Password must be at least 8 characters ,one uppercase, one lowercase,one number and one special character");
            return;
        }
        if (formData.newPassword !== formData.confirmPassword) {
            setError("New passwords do not match");
            return;
        }
        if (formData.currentPassword === formData.newPassword) {
            setError("New password must be different from current password");
            return;
        }
        try {
            setLoading(true);
            const existingUser = await getUserById(user.id);
            if (existingUser.password !== formData.currentPassword) {
                setError("Current password is incorrect");
                return;
            }
            const updatedUser = await changeUserPassword(user.id, formData.newPassword);
            const { password, ...safeUser } = updatedUser;
            dispatch(updateAuthUser(safeUser));
            setFormData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });
            setSuccess("Password changed successfully!");
            setTimeout(() => {
                navigate("/");
            }, 1000);
        } catch (error) {
            setError("Failed to change password.Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="change-password-page">
            <div className="change-password-container">
                <div className="change-password-heading">
                    <LockKeyhole size={35} />
                    <h2>Change Password</h2>
                    <p>Update your password to keep your account secure.</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="password-form-group">
                        <label>Current Password</label>
                        <div className="password-input-wrapper">
                            <input
                                type={showCurrentPassword ? "text" : "password"}
                                name="currentPassword"
                                placeholder="Enter current password"
                                value={formData.currentPassword}
                                onChange={handleChange}
                                required
                            />
                            <button
                                type="button"
                                className="password-toggle-btn"
                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}>
                                {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>
                    <div className="password-form-group">
                        <label>New Password</label>
                        <div className="password-input-wrapper">
                            <input
                                type={showNewPassword ? "text" : "password"}
                                name="newPassword"
                                placeholder="Enter new Password"
                                value={formData.newPassword}
                                onChange={handleChange}
                                minLength={8}
                                required
                            />
                            <button
                                type="button"
                                className="password-toggle-btn"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                            >
                                {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>
                    <div className="password-form-group">
                        <label>Confirm New Password</label>
                        <div className="password-input-wrapper">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirm new password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                            <button
                                type="button"
                                className="password-toggle-btn"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>
                    {error && (
                        <p className="password-error">{error}</p>
                    )}
                    {success && (
                        <p className="password-success">{success}</p>
                    )}
                    <button
                       type="button"
                       className="cancel-password-btn"
                       onClick={()=>navigate("/")}>Cancel</button>
                    <button
                        type="submit"
                        className="change-password-btn"
                        disabled={loading}>{loading ? "Update..." : "Update password"}</button>
                </form>
            </div>
        </div>
    )
}
export default ChangePassword;