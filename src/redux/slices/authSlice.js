import { createSlice } from "@reduxjs/toolkit";


const savedUser=JSON.parse(localStorage.getItem("user") || "null");
const authSlice=createSlice({
    name:'auth',
    initialState:{
        user:savedUser,
        isAuthenticated:!!savedUser
    },
    reducers:{
        login:(state,action)=>{
            state.user=action.payload;
            state.isAuthenticated=true;
            localStorage.setItem("user",JSON.stringify(action.payload));
        },
        logout:(state)=>{
            state.user=null;
            state.isAuthenticated=false;
            localStorage.removeItem("user");
        },
        // register:(state,action)=>{
        //     state.user=action.payload;
        //     state.isAuthenticated=false;
        //     localStorage.setItem("user",JSON.stringify(action.payload));
        // },
        updateAuthUser:(state,action)=>{
            state.user={...state.user,...action.payload};
            localStorage.setItem("user",JSON.stringify(state.user));
        }
    }
})

export default authSlice.reducer;
export const {login,logout,updateAuthUser}=authSlice.actions;