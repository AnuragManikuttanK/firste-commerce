import { Link, NavLink,Outlet,useNavigate } from "react-router-dom";
import { useDispatch,useSelector } from "react-redux";
import { adminLogout } from "../../redux/slices/adminAuthSlice";
import "../../styles/Admin/AdminLayout.css";
import {
    LayoutDashboard,
    Package,
    Users,
    ShoppingBag,
    Trash2,
    LockKeyhole,
    ChevronDown,
    LogOut
} from "lucide-react";
import { useState,useEffect,useRef } from "react";

function AdminLayout(){
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const [showProfileMenu,setShowProfileMenu]=useState(false);

    const {admin}=useSelector((state)=>state.adminAuth);
    const handleLogout=()=>{
        dispatch(adminLogout());
        setShowProfileMenu(false);
        navigate("/admin/login");
    };
    const profileRef = useRef(null);
    useEffect(()=>{
        const handelClickOutside= (event)=>{
            if(profileRef.current && !profileRef.current.contains(event.target)){
                setShowProfileMenu(false);
            }
        };
        document.addEventListener("mousedown",handelClickOutside);
        return()=>{
            document.removeEventListener("mousedown",handelClickOutside);
        };
    },[]);

    return(
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <h2>Mossora</h2>
                <nav>
                    <NavLink to="/admin/dashboard">
                    <LayoutDashboard/>
                    <span>Dashboard</span>
                    </NavLink>
                    <NavLink to="/admin/products">
                    <Package/>
                    <span>Products</span>
                    </NavLink>
                    <NavLink to="/admin/users">
                    <Users/>
                    <span>Users</span>
                    </NavLink>
                    <NavLink to="/admin/orders">
                    <ShoppingBag/>
                    <span>Orders</span>
                    </NavLink>
                    <NavLink to="/admin/bin">
                    <Trash2/>
                    <span>Bin</span>
                    </NavLink>
                </nav>
            </aside>
            <div className="admin-main">
                <header className="admin-header">
                    <h3>Admin Panel</h3>
                    <div className="admin-profile-dropdown">
                        <button
                           type="button"
                           className="admin-profile-trigger"
                           onClick={()=>setShowProfileMenu(!showProfileMenu)}
                           >
                            <span className="admin-profile-avatar">
                                {(admin?.name)
                                   .charAt(0)
                                   .toUpperCase()}
                            </span>
                            <ChevronDown size={16}/>
                           </button>
                           {showProfileMenu && (
                            <div className="admin-profile-menu" ref={profileRef}>
                                <p className="admin-profile-name">{admin?.name}</p>
                                <Link
                                  to="/admin/change-password"
                                  onClick={()=>setShowProfileMenu(false)}>
                                    <LockKeyhole size={17}/>
                                    Change Password
                                  </Link>
                                  <button
                                    type="button"
                                    onClick={handleLogout}>
                                        <LogOut size={17}/>
                                        Logout
                                    </button>
                            </div>
                           )}
                    </div>
                </header>
                <main className="admin-content">
                    <Outlet/>
                </main>
            </div>
        </div>
    )
}

export default AdminLayout;