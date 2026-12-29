import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "../styles/wishlist.css";
import { useSelector,useDispatch } from "react-redux";
import { removeFromWishlist } from "../redux/slices/wishlistSlice";
import { addToCart } from "../redux/slices/cartSlice";
import { useNavigate } from "react-router-dom";

function Wishlist(){
    const {items}=useSelector((state)=>state.wishlist);
    const dispatch=useDispatch();
    const navigate=useNavigate();
    return(
        <div className="wishlist-page">
            <Navbar/>
            <section className="wishlist-section">
                <div className="wishlist-heading">
                    <p>YOUR FAVORITES</p>
                    <h1>My Wishlist</h1>
                    <span>Your favorite little gardens,all in one place.</span>
                </div>
                <div className="wishlist-container">
                    {items.length===0 ? (
                        <p>Your wishlist is empty.</p>
                    ):(
                        items.map((item)=>(
                    <div className="wishlist-item" key={item.id}>
                        <div className="wishlist-image">
                            <img
                            src={item.image}
                            alt={item.title}
                            onClick={()=>navigate(`/products/${item.id}`)}
                            />
                        </div>
                        <div className="wishlist-details">
                            <p>{item.category}</p>
                            <h3 onClick={()=>navigate(`/products/${item.id}`)}>{item.title}</h3>
                            <h4>₹{item.price}</h4>
                            <span className={`wishlist-stock ${item.stock >0 ? "In-Stock" : "Out-Stock"}`}>
                                {item.stock >0 ? "In Stock" :"Out of Stock"}
                            </span>
                            <div className="wishlist-actions">
                                <button 
                                      className="wishlist-cart-btn" 
                                      disabled={item.stock<=0} 
                                      onClick={()=>{
                                        dispatch(addToCart(item));
                                        dispatch(removeFromWishlist(item.id));
                                      }}>Add To Cart</button>
                                <button 
                                      className="wishlist-remove-btn"
                                      onClick={()=>dispatch(removeFromWishlist(item.id))}>Remove</button>
                            </div>
                        </div>
                    </div>
                        )))}
                </div>
            </section>
            <Footer/>
        </div>
    )
}

export default Wishlist;