import { BrowserRouter} from "react-router-dom";
import { useEffect } from "react";
import { useSelector,useDispatch } from "react-redux";

import AppRoutes from "./routes/AppRoutes";

import { getCartByUserId } from "./services/cartService";
import { setCart } from "./redux/slices/cartSlice";
import { getWishlistByUserId } from "./services/wishlistService";
import { setWishlist } from "./redux/slices/wishlistSlice";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ScrollToTop from "./components/layout/ScrollToTop";

function App(){

    const dispatch=useDispatch();
    const user=useSelector((state)=>state.auth.user);

    useEffect(()=>{
        if(user){
            getCartByUserId(user.id)
               .then((savedCart)=>{
               dispatch(setCart(savedCart?.items || []));
               })
               .catch((error)=>{
                console.error("Failed to load cart:",error);
               });

               getWishlistByUserId(user.id)
                 .then((savedWishlist)=>{
                    dispatch(setWishlist(savedWishlist?.items || []));
                 })
                 .catch((error)=>{
                    console.log("Failed to load wishlist:",error);
                 });
        }
    },[dispatch,user]);
    return(
        <BrowserRouter>
        <ScrollToTop/>
        <AppRoutes/>
        <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
        />
        </BrowserRouter>
    )
}

export default App;