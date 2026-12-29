import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import { getOrders ,updateOrder} from "../../services/orderService";
import { getProductById,updateProduct } from "../../services/productService";

export const fetchOrders=createAsyncThunk(
    "order/fetchOrders",
    async()=>{
        const data =await  getOrders();
        return data;
    }
);

export const cancelOrder=createAsyncThunk(
    "order/cancelOrder", 
    async(id)=>{
        const orders=await getOrders();
        const order = orders.find((item)=>String(item.id)===String(id));
        if(!order){
            throw new Error("Order not found");
        }
        if(order.status!=="Pending"){
            throw new Error("This order cannot be cancelled");
        }
        for(const item of order.items){
            const product = await getProductById(item.id);
            await updateProduct(item.id,{...product,stock:Number(product.stock)+Number(item.quantity)});
        }
        const updatedOrder=await updateOrder(id,{status:"Cancelled"});
        return updatedOrder;
    }
);

export const updateOrderAddress = createAsyncThunk(
    "order/updateOrderAddress",
    async({id,userDetails})=>{
        const updatedOrder = await updateOrder(id,{userDetails});
        return updatedOrder;
    }
);

const orderSlice=createSlice({
    name:"order",
    initialState:{
        orders:[],
        loading:false,
        error:null
    },
    reducers:{
        addOrder:(state,action)=>{
            const ex=state.orders.find((item)=>item.id===action.payload.id);
            if(!ex){
                state.orders.push(action.payload);
            }
        },
        clearOrders:(state)=>{
            state.orders=[];
        }
    },
    extraReducers:(buld)=>{
        buld
        .addCase(fetchOrders.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(fetchOrders.fulfilled,(state,action)=>{
            state.loading=false;
            state.orders=action.payload;
        })
        .addCase(fetchOrders.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.error.message;
        })
        .addCase(cancelOrder.pending,(state)=>{
            state.error=null;
        })
        .addCase(cancelOrder.fulfilled,(state,action)=>{
            const index=state.orders.findIndex((order)=>order.id===action.payload.id);
            if(index!==-1){
                state.orders[index]=action.payload;
            }
        })
        .addCase(cancelOrder.rejected,(state,action)=>{
            state.error=action.error.message;
        })
        .addCase(updateOrderAddress.pending,(state)=>{
            state.error=null;
        })
        .addCase(updateOrderAddress.fulfilled,(state,action)=>{
            const index = state.orders.findIndex((order)=>String(order.id) === String(action.payload.id));
            if(index !==-1){
                state.orders[index]=action.payload;
            }
        })
        .addCase(updateOrderAddress.rejected,(state,action)=>{
            state.error = action.error.message;
        })
    }
})

export default orderSlice.reducer;
export const {addOrder,clearOrders}=orderSlice.actions;