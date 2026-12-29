import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import '../styles/Cart.css';
import { useSelector } from "react-redux";


function Cart(){
    const {items}=useSelector((state)=>state.cart);
    return(
        <div className="cart-page">
            <Navbar/>
            <section className="cart-section">
                <div className="cart-heading">
                    <p>YOUR SHOPPING BAG</p>
                    <h1>Shopping Cart</h1>
                </div>
                {items.length===0 ? (
                    <div className="empty-cart">
                        <h2>Your Cart is Empty</h2>
                        <p>You haven't added any products to your cart yet.</p>
                    </div>
                    ):(
                <div className="cart-content">
                    <div className="cart-items-list">
                        {
                            items.map((item)=>(<CartItem key={item.id} item={item}/>))
                        }
                    </div>
                    <div className="cart-summary">
                        <CartSummary/>
                    </div>
                </div>
                    )}
            </section>
            <Footer/>
        </div>
    )
}

export default Cart;