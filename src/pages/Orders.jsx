
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "../styles/Orders.css";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { fetchOrders, cancelOrder, updateOrderAddress } from "../redux/slices/orderSlice";
import { MapPin, Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Orders() {
    const dispatch = useDispatch();
    const navigate=useNavigate();

    const { orders, loading, error } = useSelector(
        (state) => state.orders
    );

    const { user } = useSelector((state) => state.auth);
    const [addressData, setAddressData] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        pincode: ""
    });
    const [editingOrder,setEditingOrder]=useState(null);
    const [addressError, setAddressError] = useState("");
    const [addressLoading, setAddressLoading] = useState(false);

    useEffect(() => {
        dispatch(fetchOrders());
    }, [dispatch]);

    const myOrders = orders.filter(
        (order) => String(order.userId) === String(user?.id)
    );

    const handleCancelOrder = async (id) => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );
 
        if (!confirmCancel) return;

        try {
            await dispatch(cancelOrder(id)).unwrap();
            toast.success("Order cancelled successfully");
        } catch (error) {
            toast.error("Failed to cancel order. Please try again.");
        }
    };

    const handleEditAddress = (order) => {
        setEditingOrder(order.id);
        setAddressData({
            fullName: order.userDetails.fullName || "",
            email: order.userDetails.email || "",
            phone: order.userDetails.phone || "",
            address: order.userDetails.address || "",
            city: order.userDetails.city || "",
            pincode: order.userDetails.pincode || ""
        });
        setAddressError("");
    };

    const handleAddressChange = (e) =>{
        const {name,value}=e.target;
        setAddressData({...addressData,[name]: value});
    };
    const handleSaveAddress = async (order)=>{
        setAddressError("");
        if(addressData.phone.length !==10){
            setAddressError("Enter a valid 10-digit phone number");
            return;
        }
        if(addressData.pincode.length!==6){
            setAddressError("Enter a valid 6-digit pincode");
            return;
        }
        try{
            setAddressLoading(true);
            await dispatch(
                updateOrderAddress({
                    id:order.id,
                    userDetails:{...order.userDetails,...addressData}
                })
            ).unwrap();
            setEditingOrder(null);
            toast.success("Delivery address updated successfully!");
        }catch(error){
            setAddressError("Failed to update address.Please try again.");
        }finally{
            setAddressLoading(false);
        }
    };

    return (
        <div className="orders-page">
            <Navbar />

            <section className="orders-section">

                <div className="orders-heading">
                    <p>YOUR PURCHASES</p>
                    <h1>My Orders</h1>
                    <span>
                        Track your orders and view your purchase history.
                    </span>
                </div>

                {loading ? (
                    <p>Loading Orders...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : myOrders.length === 0 ? (
                    <p className="no-orders">
                        You have no orders yet.
                    </p>
                ) : (
                    <div className="orders-list">

                        {myOrders.map((order) => (
                            <div className="order-card" key={order.id}>

                                <div className="order-card-header">
                                    <h3>Order #{order.id}</h3>

                                    <span>{order.status}</span>

                                    {order.status === "Pending" && (
                                        <button
                                            className="cancel-order-btn"
                                            onClick={() =>
                                                handleCancelOrder(order.id)
                                            }
                                        >
                                            Cancel Order
                                        </button>
                                    )}
                                </div>

                                <p>
                                    Date:{" "}
                                    {new Date(
                                        order.orderDate
                                    ).toLocaleDateString()}
                                </p>

                                {order.items?.map((item) => (
                                    <div
                                        className="order-product"
                                        key={item.id}
                                    >

                                        {item.image && (
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                onClick={()=>navigate(`/products/${item.id}`)}
                                            />
                                        )}

                                        <div>
                                            <h4 onClick={()=>navigate(`/products/${item.id}`)}>{item.title}</h4>

                                            {item.category && (
                                                <p>
                                                    Category: {item.category}
                                                </p>
                                            )}

                                            {item.description && (
                                                <p>
                                                    {item.description}
                                                </p>
                                            )}

                                            <p>
                                                Price: ₹{item.price}
                                            </p>

                                            <p>
                                                Quantity: {item.quantity}
                                            </p>

                                            <p>
                                                Subtotal: ₹
                                                {item.price * item.quantity}
                                            </p>
                                        </div>

                                    </div>
                                ))}
                                <div className="order-address-section">
                                    <h4>
                                        <MapPin size={17}/>
                                        Delivery Address
                                    </h4>
                                    {editingOrder === order.id ? (
                                        <div className="edit-address-form">
                                            <input
                                              name="fullName"
                                              value={addressData.fullName}
                                              onChange={handleAddressChange}
                                              placeholder="FullName"
                                              required
                                              />
                                              <input
                                                 type="email"
                                                 name="email"
                                                 value={addressData.email}
                                                 onChange={handleAddressChange}
                                                 placeholder="Email"
                                                 required
                                                 />
                                                 <input
                                                 name="phone"
                                                 type="tel"
                                                 value={addressData.phone}
                                                 onChange={handleAddressChange}
                                                 placeholder="Phone"
                                                 maxLength={10}
                                                 required
                                                 />
                                                 <textarea
                                                    name="address"
                                                    value={addressData.address}
                                                    onChange={handleAddressChange}
                                                    placeholder="Address"
                                                    required
                                                    />
                                                    <input
                                                      type="text"
                                                      name="city"
                                                      value={addressData.city}
                                                      onChange={handleAddressChange}
                                                      placeholder="City"
                                                      required
                                                      />
                                                    <input
                                                      value={addressData.pincode}
                                                      type="text"
                                                      name="pincode"
                                                      onChange={handleAddressChange}
                                                      placeholder="Pincode"
                                                      maxLength={6}
                                                      required
                                                      />
                                                      {addressError && (
                                                        <p className="address-error">{addressError}</p>
                                                      )}
                                                      <button
                                                        onClick={()=>handleSaveAddress(order)}
                                                        disabled={addressLoading}>
                                                            {addressLoading ? "Saving..." : "Save Address"}
                                                        </button>
                                                        <button
                                                           onClick={()=>setEditingOrder(null)}
                                                           type="button">Cancel</button>
                                        </div>
                                    ):(
                                        <>
                                        <p>{order.userDetails.fullName}</p>
                                        <p>{order.userDetails.email}</p>
                                        <p>{order.userDetails.phone}</p>
                                        <p>{order.userDetails.address}</p>
                                        <p>
                                            {order.userDetails.city} - {order.userDetails.pincode}
                                        </p>
                                        {order.status === "Pending" && (
                                            <button
                                              className="edit-address-btn"
                                              onClick={()=>handleEditAddress(order)}>
                                                <Pencil size={15}/>
                                                Edit Address
                                              </button>
                                        )}
                                        </>
                                    )}
                                </div>

                                <h3 className="order-total">
                                    Total: ₹{order.totalAmount}
                                </h3>

                            </div>
                        ))}

                    </div>
                )}

            </section>

            <Footer />
        </div>
    );
}

export default Orders;
