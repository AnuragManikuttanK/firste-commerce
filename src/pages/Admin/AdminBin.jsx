import { useEffect,useState } from "react";
import { getProducts,updateProduct,deleteProduct } from "../../services/productService";
import "../../styles/Admin/AdminBin.css";

function AdminBin(){
    const [deletedProducts,setDeletedProducts]=useState([]);
    const [loading,setLoading]=useState(true);
    useEffect(()=>{
        const fetchDeletedProducts= async ()=>{
            try{
                const data=await getProducts();
                setDeletedProducts(data.filter((product)=>product.isDeleted === true));
            }catch(error){
                console.log("Failed to load Bin",error);
            }finally{
                setLoading(false);
            }
        };
        fetchDeletedProducts();
    },[]);
    const handleRestore = async (product)=>{
        try{
            await updateProduct(product.id,{...product,isDeleted:false});
            setDeletedProducts((prevProducts)=>prevProducts.filter((item)=>item.id!==product.id));
        }catch(error){
            console.log("Failed to restore product",error);
        }
    };
    const handlePermanentDelete = async (id)=>{
        const confirmDelete=window.confirm("Are you sure? This product will be permanently deleted.");
        if(!confirmDelete) return;
        try{
            await deleteProduct(id);
            setDeletedProducts((prevProducts)=>prevProducts.filter((product)=>product.id!==id));
        }catch(error){
            console.log("Failed to delete product permanently",error);
        }
    };
    if(loading){
        return <p>Loading Bin...</p>
    }
    return (
        <div className="admin-bin">
            <h2>Recycle Bin</h2>
            {deletedProducts.length === 0 ?(
                <p className="empty-bin">Your Bin is empty.</p>
            ):(
                <div className="admin-bin-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {deletedProducts.map((product)=>(
                                <tr key={product.id}>
                                    <td>
                                        <img
                                           src={product.image}
                                           alt={product.title}
                                           />
                                    </td>
                                    <td>{product.title}</td>
                                    <td>{product.category}</td>
                                    <td>₹{product.price}</td>
                                    <td>
                                        <button
                                         onClick={()=>handleRestore(product)}>Restore</button>
                                         <button onClick={()=>handlePermanentDelete(product.id)}>Delete Permanently</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default AdminBin;