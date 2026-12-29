import { createSlice } from "@reduxjs/toolkit";


const cartSlice=createSlice({
    name:"cart",
    initialState:{
        items:[]
    },
    reducers:{
        addToCart:(state,action)=>{
            const ex=state.items.find((item)=>item.id===action.payload.id);
            const quantity=action.payload.quantity ?? 1;
            if(ex){
                ex.quantity+=quantity;
            }else{
                state.items.push({...action.payload,quantity});
            }
        },
        removeFromCart:(state,action)=>{
            state.items=state.items.filter((item)=>item.id!==action.payload);
        },
        increaseQuantity:(state,action)=>{
            const re=state.items.find((item)=>item.id===action.payload);
            if(re && re.quantity<re.stock){
                re.quantity+=1;
            }
        },
        decreaseQuantity:(state,action)=>{
            const re=state.items.find((item)=>item.id===action.payload);
            if(re && re.quantity>1){
                re.quantity-=1;
            }
        },
        clearCart:(state)=>{
            state.items=[];
        },
        setCart:(state,action)=>{
            state.items=Array.isArray(action.payload) ? action.payload : [];
        }
    }
});


export default cartSlice.reducer;
export const {addToCart,removeFromCart,increaseQuantity,decreaseQuantity,clearCart,setCart}=cartSlice.actions;