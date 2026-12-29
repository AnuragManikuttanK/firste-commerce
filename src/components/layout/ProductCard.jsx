import '../../styles/ProductCard.css';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToCart } from '../../redux/slices/cartSlice';
import { Heart } from 'lucide-react';
import { addToWishlist,removeFromWishlist } from '../../redux/slices/wishlistSlice';

function ProductCard({product}){
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const isAuthenticated=useSelector((state)=>state.auth.isAuthenticated);
    const handleAddToCart=()=>{
        if(!isAuthenticated){
            navigate("/login");
            return;
        }
        dispatch(addToCart(product));
    };
    const handleProductClick=()=>{
        navigate(`/products/${product.id}`);
    }
    const wishlistItems=useSelector((state)=>state.wishlist.items);
    const isWishlisted=wishlistItems.some((item)=>item.id===product.id);
    const handleWishlist=(e)=>{
        e.stopPropagation();
        if(!isAuthenticated){
            navigate("/login");
            return;
        }
        if(isWishlisted){
            dispatch(removeFromWishlist(product.id));
        }else{
            dispatch(addToWishlist(product));
        }
    }

    return(
        <div className='product-card'>
            <div 
                 className='product-card-image' 
                 onClick={handleProductClick}
                 role="button"
                 tabIndex={0}
                 onKeyDown={(e)=>{
                    if(e.key==="Enter"){handleProductClick();}
                 }}>
                <img
                src={product.image}
                alt={product.title}
                />
                <span className='product-badge'>Featured</span>
                <button 
                   type='button'
                   className={`product-wishlist-btn ${isWishlisted ? "active" : ""}`}
                   onClick={handleWishlist}
                   aria-label="Toggle wishlist">
                     <Heart size={20} fill={isWishlisted ? "currentColor" : "none"}/>
                   </button>
            </div>
            <div className='product-card-content'>
                <p className='product-category'>{product.category}</p>
                <h3 onClick={handleProductClick}>{product.title}</h3>
                <p className='product-price'>₹{product.price}</p>
                <button className='add-cart-btn' onClick={handleAddToCart}>Add To Cart</button>
            </div>
        </div>
    )
}

export default ProductCard;