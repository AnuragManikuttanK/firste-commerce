import api from "./api";

export const getAdminByEmail=async(email)=>{
    const response=await api.get(`/admin?email=${encodeURIComponent(email)}`);
    return response.data[0] || null;
}

export const loginAdmin=async(email,password)=>{
    const admin =await getAdminByEmail(email);
    if(!admin || admin.password !==password){
        return null;
    }
    const {password:adminPassword,...adminData}=admin;
    return adminData;
};

export const updateAdminPassword = async(adminId,currentPassword,newPassword)=>{
    const response = await api.get(`/admin/${adminId}`);
    const admin = response.data;
    if(admin.password !== currentPassword){
        throw new Error("Current password is incorrect");
    }
    const updatedResponse = await api.patch(`/admin/${adminId}`,{password:newPassword});
    const {password,...adminData}=updatedResponse.data;
    return adminData;
}