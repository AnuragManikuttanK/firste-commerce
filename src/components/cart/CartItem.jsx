import { useDispatch } from "react-redux";
import { removeFromCart,increaseQuantity,decreaseQuantity } from "../../redux/slices/cartSlice";
import { useNavigate } from "react-router-dom";

function CartItem({item}){
    const dispatch=useDispatch();
    const navigate=useNavigate();
    return(
    <div className="cart-item">
        <div className="cart-item-image">
            <img
            src={item.image}
            alt={item.title}
            onClick={()=>navigate(`/products/${item.id}`)}
            />
        </div>
        <div className="cart-item-details">
            <h3 onClick={()=>navigate(`/products/${item.id}`)}>{item.title}</h3>
            <p>{item.category}</p>
            <h4>₹{item.price}</h4>
            <div className="cart-quantity">
                <button 
                       type="button"
                       onClick={()=>dispatch(decreaseQuantity(item.id))}>-</button>
                <span>{item.quantity}</span>
                <button 
                       type="button"
                       disabled={item.quantity>=item.stock}
                       onClick={()=>dispatch(increaseQuantity(item.id))}>+</button>
            </div>
        </div>
        <button 
                type="button" 
                className="remove-cart-btn"
                onClick={()=>dispatch(removeFromCart(item.id))}>Remove</button>
    </div>
    )
}

export default CartItem;