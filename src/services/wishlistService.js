import api from "./api";

export const getWishlistByUserId=async (userId)=>{
    const response = await api.get(`/wishlists?userId=${userId}`);
    return response.data[0] || null;
};

export const saveWishlist = async (userId,items)=>{
    const existingWishlist = await getWishlistByUserId(userId);

    const wishlistData = {userId,items};
    if(existingWishlist){
        const response = await api.put(`/wishlists/${existingWishlist.id}`,wishlistData);
        return response.data;
    }else{
        const response = await api.post("/wishlists",wishlistData);
        return response.data;
    }
}