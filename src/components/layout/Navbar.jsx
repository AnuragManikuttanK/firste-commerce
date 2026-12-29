import '../../styles/Navbar.css';
import { useDispatch,useSelector } from 'react-redux';
import { useNavigate,NavLink,Link,useSearchParams} from 'react-router-dom';
import {logout} from "../../redux/slices/authSlice";
import { clearCart } from '../../redux/slices/cartSlice';
import { clearWishlist } from '../../redux/slices/wishlistSlice';
import {
     Heart,
     ShoppingCart,
     UserRound,
     LogOut,
     Search,
     LockKeyhole,
     ChevronDown
} from "lucide-react";
import { useState,useEffect,useRef } from 'react';

function Navbar(){
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const [searchParams]=useSearchParams();
    const [showProfileMenu,setShowProfileMenu]=useState(false);
    const profileRef=useRef(null);
    const [search,setSearch]=useState(
        searchParams.get("search") || ""
    );
    const {isAuthenticated,user}=useSelector((state)=>state.auth);
    const {items:cartItems}=useSelector((state)=>state.cart);
    const {items:wishlistItems}=useSelector((state)=>state.wishlist);
    const cartCount=cartItems.reduce((total,item)=>{
        return total+item.quantity;
    },0);
    const wishlistCount=wishlistItems.length;
    const handleLogout=()=>{
        dispatch(logout());
        dispatch(clearCart());
        dispatch(clearWishlist());
        navigate("/",{replace:true});
    };
    useEffect(()=>{
        setSearch(searchParams.get("search") || "");
    },[searchParams]);
    useEffect(()=>{
        const handelClickOutside = (event)=>{
            if(profileRef.current && !profileRef.current.contains(event.target)){
                setShowProfileMenu(false);
            }
        };
        document.addEventListener("mousedown",handelClickOutside);
        return()=>{
            document.removeEventListener("mousedown",handelClickOutside);
        };
    },[]);
    const handleSearch=(e)=>{
        const value=e.target.value;
        setSearch(value);
        navigate(`/products?search=${encodeURIComponent(value)}`);
    }
    const handleSearchFocus=()=>{
        navigate("/products");
    }
    return(
        <nav className='navbar'>
            <div className='navbar-logo'>
                <Link to="/">
                <img
                   src="/images/mossora .png"
                   alt='Mossora Logo'
                   className='navbar-logo-img'
                   />
                {/* <h2>Mossora</h2> */}
                </Link>
            </div>
            <ul className='nav-links'>
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/products">Shop</NavLink></li>
                <li><a href="#about">About</a></li>
                <li><NavLink to="/orders">My Orders</NavLink></li>
            </ul>
            <div className='navbar-search'>
                <Search size={18} className='search-icon'/>
            <input 
            type='text'
            placeholder='Search products...'
            value={search}
            onChange={handleSearch}
            onFocus={handleSearchFocus}
            />
            </div>
            <div className='nav-actions'>
                {isAuthenticated && (
                    <>
                    
                    <NavLink to="/wishlist" className='nav-icon-link'>
                    <Heart size={20} strokeWidth={1.8}/>
                        {wishlistCount>0 && (
                            <span className='nav-count'>{wishlistCount}</span>
                        )}
                    </NavLink>
                    <NavLink to="/cart" className='nav-icon-link'>
                    <ShoppingCart size={20}/>
                    {cartCount>0 && (
                        <span className='nav-count'>{cartCount}</span>
                    )}
                    </NavLink>
                   <div className='profile-dropdown' ref={profileRef}>
                    <button
                       type='button'
                       className='profile-trigger'
                       onClick={()=>setShowProfileMenu(!showProfileMenu)}>
                        <span className='profile-avatar'>
                            {(user?.fullName || user?.name || "U")
                            .charAt(0)
                            .toUpperCase()}
                        </span>
                        <ChevronDown size={16}/>
                       </button>
                       {showProfileMenu && (
                        <div className='profile-menu'>
                            <p className='profile-name'>
                                {user?.fullName || user?.name}
                            </p>
                            <Link
                                to="/change-password"
                                onClick={()=>setShowProfileMenu(false)}
                                >
                                    <LockKeyhole size={17}/> Change Password
                                </Link>
                                <button
                                   type='button'
                                   onClick={handleLogout}>
                                    <LogOut size={17}/> Logout
                                   </button>
                                   </div>
                       )}
                   </div>
                    </>
                )}
                {!isAuthenticated &&(
                    <>
                    <Link to="/login" className='nav-login-btn'><UserRound size={16} strokeWidth={1.8}/></Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;