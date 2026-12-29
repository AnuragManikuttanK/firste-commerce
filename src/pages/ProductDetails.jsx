import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import '../styles/ProductDetails.css';
import {useParams,useNavigate} from "react-router-dom";
import { useEffect,useState } from "react";
import { getProductById } from "../services/productService";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import { addToWishlist,removeFromWishlist } from "../redux/slices/wishlistSlice";
import { Heart } from "lucide-react";

function ProductDetails(){

    const {id}=useParams();
    const [product,setProduct]=useState(null);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState(null);
    const [quantity,setQuantity]=useState(1);
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const isAuthenticated=useSelector((state)=>state.auth.isAuthenticated);

    const wishlistItems=useSelector((state)=>state.wishlist.items);

    const isWishlisted=wishlistItems.some((item)=>item.id===product?.id);
    const handleWishlist=()=>{
        if(!isAuthenticated){
            navigate("/login");
            return
        }
        if(isWishlisted){
            dispatch(removeFromWishlist(product.id));
        }else{
            dispatch(addToWishlist(product));
        }
    }

    const handleAddToCart=()=>{
        if(!isAuthenticated){
            navigate("/login");
            return;
        }
        dispatch(addToCart({...product,quantity}));
    }
    const handleBuyNow=()=>{
        if(!isAuthenticated){
            navigate("/login");
            return
        }
        if(quantity>Number(product.stock)){
            toast.warning("Not enough stock available");
            return;
        }
        navigate("/checkout",{
            state:{
                buyNowItem:{...product,quantity}
            }
        });
    };
    useEffect(()=>{
        const fetchProduct=async()=>{
            try{
                const data=await getProductById(id);
                setProduct(data);
            }catch(err){
                setError(err.message);
            }finally{
                setLoading(false);
            }
        };
        fetchProduct();
    },[id]);

    if(loading) return <h2>Loading...</h2>;
    if(error) return <h2>{error}</h2>;
    if(!product) return <h2>Product not found</h2>
    
    return(
        <div className="product-details-page">
            <Navbar/>
            <section className="product-details">
                <div className="details-image">
                    <img
                    src={product.image}
                    alt={product.title}
                    />
                    <button 
                      type="button"
                      className={`details-wishlist-btn ${isWishlisted ? "active" : ""}`}
                      onClick={handleWishlist}
                      aria-label="Toggle wishlist"
                      >
                        <Heart size={23} fill={isWishlisted ? "currentColor" : "none"}/>
                      </button>
                </div>
                <div className="details-content">
                    <p className="details-category">{product.category}</p>
                    <h1>{product.title}</h1>
                    <h2>₹{product.price}</h2>
                    <p className="details-description">{product.description}</p>
                    <p className="stock-status">{product.stock >0 ?    (product.stock <5 ? product.stock+" left" : "InStock"):"Out Of Stock"}</p>
                    <div className="quantity-section">
                        <label>Quantity:</label>
                        <div className="quantity-control">
                            <button onClick={()=>setQuantity(prev=>Math.max(1,prev-1))}>-</button>
                            <span>{quantity}</span>
                            <button onClick={()=>setQuantity(prev=>Math.min(product.stock,prev+1))}>+</button>
                        </div>
                    </div>
                    <button 
                         className="details-cart-btn" 
                         disabled={product.stock===0}
                         onClick={handleAddToCart}>Add To Cart</button>
                         <button 
                            type="button"
                            className="buy-now-btn"
                            disabled={product.stock===0}
                            onClick={handleBuyNow}
                            >Buy Now</button>
                </div>
            </section>
            <Footer/>
        </div>
    )
}

export default ProductDetails;