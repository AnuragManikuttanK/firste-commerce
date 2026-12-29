import api from "./api";

export const getCartByUserId=async (userId)=>{
    const response=await api.get(`/carts?userId=${userId}`);
    return response.data[0] || null;
};

export const saveCart=async (userId,items)=>{
    const existingCart=await getCartByUserId(userId);
    const cartData={
        userId,
        items
    };

    if(existingCart){
        const response=await api.put(`/carts/${existingCart.id}`,cartData);
        return response.data;
    }else{
        const response=await api.post("/carts",cartData);
        return response.data;
    }
}