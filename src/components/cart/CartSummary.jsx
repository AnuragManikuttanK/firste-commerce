import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function CartSummary(){
    const {items}=useSelector((state)=>state.cart);
    const subtotal=items.reduce((total,item)=>{
        return total+item.price*item.quantity;
    },0);
    const navigate=useNavigate();


    return(
        <div className="cart-summary-content">
            <h2>Order Summary</h2>
            <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
            </div>
            <div className="summary-row">
                <span>Shipping</span>
                <span>Free</span>
            </div>
            <div className="summary-row">
                <span>Tax</span>
                <span>₹0</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row summary-total">
                <span>Total</span>
                <span>₹{subtotal}</span>
            </div>
            <button className="checkout-btn" disabled={items.length===0} onClick={()=>navigate("/checkout")}>
                Proceed to Checkout
            </button>
            <p className="cart-continue" onClick={()=>navigate("/products")}>Continue Shopping</p>
        </div>
    )
}

export default CartSummary;