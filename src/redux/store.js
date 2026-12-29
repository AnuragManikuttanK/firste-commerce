import {configureStore} from '@reduxjs/toolkit';
import orderReducer from './slices/orderSlice';
import wishlistReducer from './slices/wishlistSlice';
import cartReducer from './slices/cartSlice';
import authReducer from './slices/authSlice';
import productReducer from './slices/productSlice'
import { saveCart } from '../services/cartService';
import { saveWishlist } from '../services/wishlistService';
import adminAuthReducer from "./slices/adminAuthSlice";




const store=configureStore({
    reducer:{
        orders:orderReducer,
        wishlist:wishlistReducer,
        cart:cartReducer,
        auth:authReducer,
        products:productReducer,
        adminAuth:adminAuthReducer
    }
})

let previousCart=store.getState().cart;
store.subscribe(()=>{
    const state=store.getState();
    const currentCart=state.cart;
    const user=state.auth.user;

    if(currentCart !==previousCart){
        previousCart=currentCart;

        if(user){
          

            saveCart(user.id,currentCart.items).catch((error)=>{
                console.error("Failed to save cart:", error)
            });
        }
    }
});

let previousWishlist = store.getState().wishlist;
store.subscribe(()=>{
    const state=store.getState();
    const currentWishlist=state.wishlist;
    const user=state.auth.user;

    if(currentWishlist!==previousWishlist){
        previousWishlist=currentWishlist;

        if(user){
            saveWishlist(user.id, currentWishlist.items)
            .catch((error)=>{
                console.error("Failed to save wishlist:",error);
            });
        }
    }
});

export default store;