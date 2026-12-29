import {createSlice} from "@reduxjs/toolkit";
const adminAuthSlice=createSlice({
    name:"adminAuth",
    initialState:{
        admin:JSON.parse(localStorage.getItem("admin")) || null,
        isAuthenticated:!!localStorage.getItem("admin")
    },
    reducers:{
        adminLogin:(state,action)=>{
            state.admin=action.payload;
            state.isAuthenticated=true;
            localStorage.setItem("admin",JSON.stringify(action.payload));
        },
        adminLogout:(state)=>{
            state.admin=null;
            state.isAuthenticated=false;
            localStorage.removeItem("admin");
        }
    }
});
export const {adminLogin,adminLogout}=adminAuthSlice.actions;
export default adminAuthSlice.reducer;