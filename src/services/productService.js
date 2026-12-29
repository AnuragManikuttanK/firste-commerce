import api from "./api";

export const getProducts=async()=>{
    const response=await api.get("/products");
    return response.data;
};

export const getProductById=async(id)=>{
    const response=await api.get(`/products/${id}`);
    return response.data;
};

export const addProduct=async(product)=>{
    const response = await api.get("/products");
    const products = response.data;
    const maxId = products.reduce((max,item)=>{
        const id = Number(item.id);
        return Number.isInteger(id) && id>max ? id: max;
    },0);
    const newProducts={...product,id:String(maxId+1)};
    const result = await api.post("/products",newProducts);
    return result.data;
};
export const updateProduct=async(id,product)=>{
    const response=await api.put(`/products/${id}`,product);
    return response.data;
};
export const deleteProduct=async(id)=>{
    const response=await api.delete(`/products/${id}`);
    return response.data;
}