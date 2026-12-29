import api from "./api";

export const getUsers=async()=>{
    const response=await api.get("/users");
    return response.data;
};

export const getUserById=async(id)=>{
    const response=await api.get(`/users/${id}`);
    return response.data;
};

export const registerUser=async(user)=>{
    const response=await api.post("/users",user);
    return response.data;
};

export const updateUser=async(id,user)=>{
    const response=await api.put(`/users/${id}`,user);
    return response.data;
};

export const deleteUser=async(id)=>{
    const response=await api.delete(`/users/${id}`);
    return response.data;
};
export const updateUserStatus=async(id,isBlocked)=>{
    const response = await api.patch(`/users/${id}`,{isBlocked:isBlocked});
    return response.data;
}
export const changeUserPassword = async (id,password)=>{
    const response = await api.patch(`/users/${id}`,{password:password});
    return response.data;
};