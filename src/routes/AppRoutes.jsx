import {Routes,Route} from "react-router-dom";

import Home from "../pages/Home";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Wishlist from "../pages/Wishlist";
import Orders from "../pages/Orders"
import ChangePassword from "../pages/ChangePassword";

import ProtecteRoute,{GuestRoute} from "./ProtecteRoute";

import AdminLogin from "../pages/Admin/AdminLogin";
import AdminProtectedRoute from "./AdminProtectedRoute";
import AdminLayout from "../components/admin/AdminLayout";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import AdminProducts from "../pages/Admin/AdminProducts";
import AdminUsers from "../pages/Admin/AdminUsers";
import AdminOrders from "../pages/Admin/AdminOrders";
import AdminBin from "../pages/Admin/AdminBin";
import AdminChangePassword from "../pages/Admin/AdminChangePassword";

function AppRoutes(){
    return (
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/products" element={<Products/>}/>
            <Route path="/products/:id" element={<ProductDetails/>}/>
            <Route path="/admin/login" element={<AdminLogin/>}/>

            <Route element={<AdminProtectedRoute/>}>
            <Route path="/admin" element={<AdminLayout/>}>
            <Route path="dashboard" element={<AdminDashboard/>}/>
            <Route path="products" element={<AdminProducts/>}/>
            <Route path="bin" element={<AdminBin/>}/>
            <Route path="users" element={<AdminUsers/>}/>
            <Route path="orders" element={<AdminOrders/>}/>
            <Route path="change-password" element={<AdminChangePassword/>}/>
            </Route>
            </Route>

            <Route element={<GuestRoute/>}>
            <Route path="/login" element={<Login/>}/>
            <Route path="/register" element={<Register/>}/>
            </Route>

            <Route element={<ProtecteRoute/>}>
            <Route path="/wishlist" element={<Wishlist/>}/>
            <Route path="/orders" element={<Orders/>}/>
            <Route path="/cart" element={<Cart/>}/>
            <Route path="/checkout" element={<Checkout/>}/>
            <Route path="/change-password" element={<ChangePassword/>}/>
            </Route>
        </Routes>
    )
}

export default AppRoutes;