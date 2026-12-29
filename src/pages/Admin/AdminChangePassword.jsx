import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateAdminPassword } from "../../services/adminService";
import {Eye,EyeOff} from "lucide-react";
import "../../styles/Admin/AdminChangePassword.css";
import { validatePassword } from "../../utils/passwordValidation";

function AdminChangePassword(){
    const {admin}=useSelector((state)=>state.adminAuth);
    const navigate=useNavigate();
    const [currentPassword,setCurrentPassword]=useState("");
    const [newPassword,setNewPassword]=useState("");
    const [confirmPassword,setConfirmPassword]=useState("");
    const [showCurrent,setShowCurrent]=useState(false);
    const [showNew,setShowNew]=useState(false);
    const [showConfirm,setShowConfirm]=useState(false);

    const [error,setError]=useState("");
    const [success,setSuccess]=useState("");
    const [loading,setLoading]=useState(false);

    const handleSubmit = async(e)=>{
        e.preventDefault();
        setError("");
        setSuccess("");
        if(!currentPassword || !newPassword || !confirmPassword){
            setError("Please fill all fields");
            return;
        }
        if(!validatePassword(newPassword.length)){
            setError("New password must contain at least 8 characters");
            return;
        }
        if(currentPassword === newPassword){
            setError("New password must be different from current password");
            return;
        }
        if(newPassword!==confirmPassword){
            setError("New password and confirm password do not match");
            return;
        }
        try{
            setLoading(true);
            await updateAdminPassword(admin.id,currentPassword,newPassword);
            setSuccess("Password changed successfully!");
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
        }catch(error){
            setError(error.message || "Failed to change password");
        }finally{
            setLoading(false);
        }
    };
    return(
        <div className="admin-change-password">
            <div className="change-password-card">
                <h2>Change Password</h2>
                <p>Update your admin account password.</p>
                <form onSubmit={handleSubmit}>
                    <label>Current Password</label>
                    <div className="change-password-input">
                        <input
                          type={showCurrent ? "text" : "password"}
                          placeholder="Enter current password"
                          value={currentPassword}
                          onChange={(e)=>setCurrentPassword(e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={()=>setShowCurrent(!showCurrent)}>
                                {showCurrent ? <EyeOff size={19}/> : <Eye size={19}/>}
                            </button>
                    </div>
                     <label>New Password</label>

                    <div className="change-password-input">

                        <input
                            type={showNew ? "text" : "password"}
                            placeholder="Enter new password"
                            value={newPassword}
                            onChange={(e) =>
                                setNewPassword(e.target.value)
                            }
                            minLength={8}
                            required
                        />

                        <button
                            type="button"
                            onClick={() => setShowNew(!showNew)}
                        >
                            {showNew ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>

                    </div>
                     <label>Confirm New Password</label>

                    <div className="change-password-input">

                        <input
                            type={showConfirm ? "text" : "password"}
                            placeholder="Confirm new password"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                        />

                        <button
                            type="button"
                            onClick={() => setShowConfirm(!showConfirm)}
                        >
                            {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>

                    </div>
                    {error && (
                        <p className="change-password-error">{error}</p>
                    )}
                    {success&& (
                    <p className="change-password-success">{success}</p>
                    )}
                    <div className="change-password-actions">
                        <button
                           type="button"
                           onClick={()=>navigate("/admin/dashboard")}>Cancel</button>
                           <button
                              type="submit" disabled={loading}>
                                {loading ? "Updating..." : "Update Password"}
                              </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AdminChangePassword;