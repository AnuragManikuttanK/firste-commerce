import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice=createSlice({
    name:"wishlist",
    initialState:{
        items:[]
    },
    reducers:{
        addToWishlist:(state,action)=>{
            const ex=state.items.find((item)=>item.id===action.payload.id);
            if(!ex){
                state.items.push(action.payload);
            }
        },
        removeFromWishlist:(state,action)=>{
            state.items=state.items.filter((item)=>item.id!==action.payload);
        },
        clearWishlist:(state)=>{
            state.items=[];
        },
        setWishlist:(state,action)=>{
            state.items=Array.isArray(action.payload) ? action.payload : [];
        }
    }
})

export default wishlistSlice.reducer;
export const {addToWishlist,removeFromWishlist,clearWishlist,setWishlist}=wishlistSlice.actions;