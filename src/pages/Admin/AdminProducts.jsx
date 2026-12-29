import { useEffect,useState } from "react";
import { getProducts,addProduct,updateProduct} from "../../services/productService";
import "../../styles/Admin/AdminProducts.css";

function AdminProducts(){
    const [products,setProducts]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [editId,setEditId]=useState(null);
    const [showForm,setShowForm]=useState(false);
    const [currentPage,setCurrentPage]=useState(1);
    const [productsPerPage,setProductsPerPage]=useState(10);
    const [search,setSearch]=useState("");
    const [categoryFilter,setCategoryFilter]=useState("");
    const [stockSort,setStockSort]=useState("");
    const [formData,setFormData]=useState({
        title:"",
        category:"",
        price:"",
        stock:"",
        image:"",
        description:""
    });
    const handleChange=(e)=>{
        const {name,value}=e.target;
        setFormData({...formData,[name]:value});
    };
    const handleEdit=(product)=>{
        setEditId(product.id);
        setFormData({
            title : product.title,
            category : product.category,
            price : product.price,
            stock : product.stock,
            image : product.image,
            description : product.description
        });
        setShowForm(true);
    }
    const handleDelete=async(id)=>{
        const confirmDelete=window.confirm("Aren you sure you want to delete this product?");
        if(!confirmDelete){
            return;
        }
        try{
            const product = products.find((product)=>product.id===id);
            await updateProduct(id,{...product,isDeleted:true});
            setProducts((prevProducts)=>prevProducts.filter((product)=>product.id!==id));
        }catch(error){
            console.log("Failed to move product to Bin",error);
        }
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const productData={
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock)
            };
            if(editId){
                const data=await updateProduct(editId,productData);
                setProducts(
                    products.map((product)=> product.id===editId ? data : product)
                );
            }else{
            const data=await addProduct(productData);
            setProducts([...products,data]);
            }
            setFormData({
                title:"",
                category:"",
                price:"",
                stock:"",
                image:"",
                description:""
            });
            setEditId(null);
            setShowForm(false);
        }catch(error){
            console.log("Failed to add product",error);
        }
    }

    useEffect(()=>{
        const fetchProducts=async()=>{
            try{
                const data=await getProducts();
                setProducts(data.filter((product)=>product.isDeleted!==true));
            }catch(error){
                setError("Failed to load products");
            }finally{
                setLoading(false);
            }
        };
        fetchProducts();
    },[]);
    const filteredProduct = products.filter((product)=>{
        const searchValue = search.toLowerCase();
        const matchesSearch=
            product.title?.toLowerCase().includes(searchValue) || 
            product.category?.toLowerCase().includes(searchValue);
            const matchesCategory = categoryFilter ==="" || product.category === categoryFilter;
            return matchesSearch && matchesCategory;
    });
    const sortedProducts = [...filteredProduct].sort((a,b)=>{
        if(stockSort === "lowToHigh"){
            return Number(a.stock) - Number(b.stock);
        }
        if(stockSort === "highToLow"){
            return Number(b.stock) - Number(a.stock);
        }
        return 0;
    })
    if(loading){
        return<p>Loading products...</p>;
    }
    if(error){
        return <p>{error}</p>;
    }

    const lastIndex=currentPage * productsPerPage
    const firstIndex=lastIndex - productsPerPage;
    const currentProducts = sortedProducts.slice(firstIndex,lastIndex);
    const totalPages=Math.ceil(sortedProducts.length / productsPerPage);
    return (
        <div className="admin-products">
            <div className="admin-products-header">
                <h2>Products</h2>
                <button onClick={()=>{
                    setEditId(null);
                    setFormData({
                        title:"",
                        category:"",
                        price:"",
                        stock:"",
                        image:"",
                        description:""
                    });
                    setShowForm(true);
                }}>Add Products</button>
            </div>
            <div className="admin-products-toolbar">
            <div className="admin-products-search">
                <input
                  type="text"
                  placeholder="Search products by name or category..."
                  value={search}
                  onChange={(e)=>{
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  />
            </div>
            <div className="admin-products-filters">
                <select
                   value={categoryFilter}
                   onChange={(e)=>{
                    setCategoryFilter(e.target.value);
                    setCurrentPage(1);
                   }}
                   >
                    <option value="">All Categories</option>
                    {[...new Set(products.map((product)=>product.category))]
                         .filter(Boolean)
                         .sort()
                         .map((category)=>(
                            <option key={category} value={category}>{category}</option>
                         ))}
                   </select>
                   <select
                      value={stockSort}
                      onChange={(e)=>{
                        setStockSort(e.target.value);
                        setCurrentPage(1);
                      }}
                      >
                        <option value="">Sort by Stock</option>
                        <option value="lowToHigh">Low Stock to High Stock</option>
                        <option value="highToLow">High Stock to Low Stock</option>
                      </select>
            </div>
            </div>
            {showForm && (
                <div className="admin-modal-overlay"
                onClick={()=>{
                    setShowForm(false);
                    setEditId(null);
                }}>
                <form className="admin-product-form" onSubmit={handleSubmit} onClick={(e)=>e.stopPropagation()}>
                    <h3>{editId ? "Edit Product" : "Add New Product"}</h3>
                    <input 
                         type="text" 
                         placeholder="Product Title"
                         name="title"
                         value={formData.title}
                         onChange={handleChange}
                         required
                         />
                    <input 
                        type="text" 
                        placeholder="Category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        />
                    <input 
                        type="number" 
                        placeholder="Price"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                        />
                    <input 
                        type="number" 
                        placeholder="Stock"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        required
                        />
                    <input 
                        type="text" 
                        placeholder="Image URL"
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        required
                        />
                    <textarea 
                        placeholder="Product Description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        />
                        <div className="admin-form-action">
                    <button type="submit">{editId ? "Update Product" : "Save Product"}</button>
                    <button type="button" onClick={()=>{
                                          setShowForm(false);
                                          setEditId(null);}}>Cancel</button>
                        </div> 
                </form>
                </div>
            )}
            <div className="admin-products-table">
                <table>
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentProducts.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="no-products">No products found</td>
                            </tr>
                        ):(
                        currentProducts.map((product)=>(
                            <tr key={product.id}>
                                <td>
                                    <img
                                       src={product.image}
                                       alt={product.title}
                                       />
                                </td>
                                <td>{product.title}</td>
                                <td>{product.category}</td>
                                <td>{product.price}</td>
                                <td>{product.stock}</td>
                                <td>
                                    <button onClick={()=>handleEdit(product)}>Edit</button>
                                    <button onClick={()=>handleDelete(product.id)}>Delete</button>
                                </td>
                            </tr>
                        )))}
                    </tbody>
                </table>
            </div>
            <div className="admin-table-footer">
            <div className="admin-rows-per-page">
                <label>Rows per page:</label>
                <select
                   value={productsPerPage}
                   onChange={(e)=>{
                         setProductsPerPage(Number(e.target.value));
                         setCurrentPage(1);
                   }}>
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                   </select>
            </div>
            <div className="admin-pagination">
                <button
                    disabled={currentPage===1}
                    onClick={()=>setCurrentPage(currentPage - 1)}
                    >Previous</button>
                <span>Page {currentPage} of {totalPages}</span>
                <button
                    disabled={currentPage===totalPages || totalPages===0}
                    onClick={()=>setCurrentPage(currentPage + 1)}
                    >Next</button>    
            </div>
            </div>
        </div>
    );
}

export default AdminProducts;