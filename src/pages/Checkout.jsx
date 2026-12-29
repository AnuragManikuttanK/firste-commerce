import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "../styles/Checkout.css";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { clearCart } from '../redux/slices/cartSlice';
import { createOrder } from '../services/orderService';
import { useNavigate, useLocation } from "react-router-dom";
import { getProductById, updateProduct } from "../services/productService";
import { getUserById } from "../services/userService";
import { toast } from "react-toastify";

function Checkout() {

    const { items } = useSelector((state => state.cart));

    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const navigate = useNavigate();
    const location = useLocation();
    const buyNowItem = location.state?.buyNowItem;
    const checkoutItems = buyNowItem ? [buyNowItem] : items;

    const subtotal = checkoutItems.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0)
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        pincode: "",
        payment: "COD"
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };
    const handlePlaceOrder = async () => {
        if (checkoutItems.length === 0) {
            toast.warning("Your cart is empty");
            return;
        }

        if (!formData.fullName ||
            !formData.email ||
            !formData.phone ||
            !formData.address ||
            !formData.city ||
            !formData.pincode
        ) {
            toast.warning("Please fill all fields");
            return;
        }

        try {

            const latestUser = await getUserById(user.id);
            if (latestUser.isBlocked === true) {
                toast.error("Your account has been blocked.You cannot place an order.");
                setTimeout(()=>{
                    navigate("/");
                },3000);
                return;
            }

            const latestProducts = [];
            for (const item of checkoutItems) {
                const product = await getProductById(item.id);
                if (Number(product.stock) < item.quantity) {
                    toast.warning(`${product.title} has only ${product.stock} items in stock`);
                    return;
                }
                latestProducts.push({ ...product, orderedQuantity: item.quantity });
            }
            for (const product of latestProducts) {
                const updatedProduct = { ...product, stock: Number(product.stock) - product.orderedQuantity };
                delete updatedProduct.orderedQuantity;
                await updateProduct(product.id, updatedProduct);
            }
            const orderData = {
                id: Date.now(),
                userId: user.id,
                userDetails: formData,
                items: latestProducts.map((product) => ({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    category: product.category,
                    quantity: product.orderedQuantity,
                    description: product.description
                })),
                totalAmount: subtotal,
                status: "Pending",
                orderDate: new Date().toISOString()
            };
            await createOrder(orderData);
            if (!buyNowItem) {
                dispatch(clearCart());
            }
            setFormData({
                fullName: "",
                email: "",
                phone: "",
                address: "",
                city: "",
                pincode: "",
                payment: "COD"
            })
            toast.success("Order placed successfully!");
            navigate("/orders");
        } catch (error) {
            toast.error("Failed to place order.Please try again");
        }
    };
    return (
        <div className="checkout-page">
            <Navbar />
            <section className="checkout-section">
                <div className="checkout-heading">
                    <p>ALMOST THERE</p>
                    <h1>Checkout</h1>
                    <span>Complete your order and bring nature home.</span>
                </div>
                <div className="checkout-content">

                    <div className="shipping-details">
                        <h2>Shipping Information</h2>
                        <form className="shipping-form">
                            <div className="checkout-form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="checkout-form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="checkout-form-group">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="checkout-form-group">
                                <label>Address</label>
                                <textarea
                                    placeholder="Enter your full address"
                                    rows="3"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange} required
                                ></textarea>
                            </div>
                            <div className="checkout-form-row">
                                <div className="checkout-form-group">
                                    <label>City</label>
                                    <input
                                        type="text"
                                        placeholder="City"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="checkout-form-group">
                                    <label>PIN Code</label>
                                    <input
                                        type="text"
                                        placeholder="PIN Code"
                                        name="pincode"
                                        value={formData.pincode}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <h2 className="payment-heading">Payment Method</h2>

                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="payment"
                                    value="COD"
                                    checked={formData.payment === "COD"}
                                    onChange={handleChange}
                                />
                                Cash on Delivery
                            </label>
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="payment"
                                    value="Online"
                                    checked={formData.payment === "Online"}
                                    onChange={handleChange}
                                />
                                Online Payment
                            </label>
                        </form>
                    </div>

                    <div className="checkout-summary">
                        <h2>Order Summary</h2>

                        {checkoutItems.map((item) => (
                            <div className="checkout-product" key={item.id}>
                                <img src={item.image} alt={item.title} />
                                <div>
                                    <h3>{item.title}</h3>
                                    <p>Quantity: {item.quantity}</p>
                                    <h4>₹{item.price * item.quantity}</h4>
                                </div>
                            </div>
                        ))}
                        <div className="checkout-summary-row">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className="checkout-summary-row checkout-total">
                            <span>Total</span>
                            <span>₹{subtotal}</span>
                        </div>
                        <button
                            className=" place-order-btn"
                            type="button"
                            onClick={handlePlaceOrder}
                            disabled={checkoutItems.length === 0}>Place Order</button>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    )
}

export default Checkout;