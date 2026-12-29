import { useEffect, useState } from "react";
import { getOrders, updateOrder } from "../../services/orderService";
import "../../styles/Admin/AdminOrders.css";

function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [statusError, setStatusError] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [ordersPerPage, setOrdersPerPage] = useState(5);
    const [showStatusModal,setShowStatusModal]=useState(false);
    const [newStatus,setNewStatus]=useState("");
    const [statusOrder,setStatusOrder]=useState(null);
    const [sortOrder,setSortOrder]=useState("newest");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await getOrders();
                setOrders(data);
            } catch (error) {
                setError("Failed to load orders");
                console.log(error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            setStatusError("");
            const updatedOrder = await updateOrder(orderId, { status: newStatus });
            setOrders((prevOrders) =>
                prevOrders.map((order) => order.id === orderId ? updatedOrder : order));
            if (selectedOrder?.id === orderId) {
                setSelectedOrder(updatedOrder);
            }
            return true;
        } catch (error) {
            console.log("Failed to update order status", error);
            setStatusError("Failed to update order status");
            return false;
        }
    };
    const filteredOrders = orders.filter((order) => {
        const searchMatch =
            String(order.id).toLowerCase().includes(search.toLowerCase()) ||
            order.userDetails?.fullName?.toLowerCase().includes(search.toLowerCase());

        const statusMatch = statusFilter === "All" || order.status === statusFilter;
        return searchMatch && statusMatch;
    });

    const sortedOrders=[...filteredOrders].sort((a,b)=>{
        const dateA = new Date(a.orderDate).getTime();
        const dateB = new Date(b.orderDate).getTime();
        if(sortOrder === "newest"){
            return dateB-dateA;
        }
        return dateA-dateB;
    })

    const indexOfLastOrder = currentPage * ordersPerPage;
    const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
    const currentOrders = sortedOrders.slice(indexOfFirstOrder, indexOfLastOrder);
    const totalPages = Math.ceil(sortedOrders.length / ordersPerPage);

   
    if (loading) return <p>Loading orders...</p>;
    if (error) return <p>{error}</p>;
    return (
        <div className="admin-orders">
            <div className="admin-orders-header">
                {statusError && <p className="admin-error">{statusError}</p>}
                <h2>Orders Management</h2>
                <p>Total Orders: {orders.length}</p>
            </div>
            <div className="admin-orders-filters">
                <input
                    type="text"
                    placeholder="Search by Order ID or Customer..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value)
                        setCurrentPage(1)
                    }}
                />
                <select
                    value={statusFilter}
                    onChange={(e) => {
                        setStatusFilter(e.target.value)
                        setCurrentPage(1)
                    }}
                >
                    <option value="All">All Orders</option>
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                </select>
                <select
                    value={sortOrder}
                    onChange={(e)=>{
                        setSortOrder(e.target.value);
                        setCurrentPage(1);
                    }}>
                        <option value="newest">Newest to Oldest</option>
                        <option value="oldest">Oldest to Newest</option>
                    </select>
            </div>
            <div className="admin-orders-table-wrapper">
                <table className="admin-orders-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Payment</th>
                            <th>date</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.length === 0 ? (
                            <tr>
                                <td colSpan="8">NO Orders found</td>
                            </tr>
                        ) : (
                            currentOrders.map((order) => (
                                <tr key={order.id}>
                                    <td>{order.id}</td>
                                    <td>{order.userDetails?.fullName}</td>
                                    <td>{order.items?.length || 0}</td>
                                    <td>₹{order.totalAmount}</td>
                                    <td>{order.userDetails?.payment}</td>
                                    <td>{new Date(order.orderDate).toLocaleDateString("en-IN")}</td>
                                    <td>
                                       <span className={`status-badge ${order.status.toLowerCase()}`}>
                                        {order.status}
                                       </span>
                                    </td>
                                    <td className="order-actions">
                                        <button
                                          className="change-status-btn"
                                          onClick={()=>{
                                            setStatusOrder(order);
                                            setNewStatus(order.status);
                                            setStatusError("");
                                            setShowStatusModal(true);
                                          }}>Change Status</button>

                                        <button
                                            className="view-order-btn"
                                            onClick={() => setSelectedOrder(order)}>View</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
                <div className="admin-orders-pagination">
                    <div className="orders-per-page">
                        <label>Rows per page:</label>
                        <select
                            value={ordersPerPage}
                            onChange={(e) => {
                                setOrdersPerPage(Number(e.target.value));
                                setCurrentPage(1);
                            }}>
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                        </select>
                    </div>
                    <div className="orders-page-controls">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>
                        <span>
                            Page {currentPage} of {totalPages || 1}
                        </span>
                        <button
                            disabled={currentPage >= totalPages}
                            onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
                    </div>
                </div>
                {showStatusModal && statusOrder && (
                    <div
                      className="order-modal-overlay"
                      onClick={()=>setShowStatusModal(false)}>
                        <div
                           className="order-modal"
                           onClick={(e)=>e.stopPropagation()}>
                            <div
                               className="order-modal-header">
                                <h3>Change Order status</h3>
                                <button onClick={()=>setShowStatusModal(false)}>×</button>
                               </div>
                               <p>Order ID: {statusOrder.id}</p>
                               <label>New Status</label>
                               <select
                                  value={newStatus}
                                  onChange={(e)=>setNewStatus(e.target.value)}>
                                    <option value="Pending">Pending</option>
                                    <option value="Processing">Processing</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Delivered">Delivered</option>
                                    <option value="Cancelled">Cancelled</option>
                                  </select>
                                  <button
                                     onClick={async ()=>{
                                       const success= await handleStatusChange(statusOrder.id,newStatus);
                                        
                                        if(success){
                                            setShowStatusModal(false);
                                            setStatusOrder(null);
                                        }
                                     }}>Update Status</button>
                           </div>
                      </div>
                )}
                {selectedOrder && (
                    <div className="order-modal-overlay"
                        onClick={() => setSelectedOrder(null)}>
                        <div className="order-modal" onClick={(e) => e.stopPropagation()}>
                            <div className="order-modal-header">
                                <h3>Order Details</h3>
                                <button onClick={() => setSelectedOrder(null)}>×</button>
                            </div>
                            <h4>Customer Details</h4>
                            <p>Name: {selectedOrder.userDetails?.fullName}</p>
                            <p>Email: {selectedOrder.userDetails?.email}</p>
                            <p>Phone: {selectedOrder.userDetails?.phone}</p>
                            <p>Address: {selectedOrder.userDetails?.address}</p>
                            <p>City: {selectedOrder.userDetails?.city}</p>
                            <p>Pincode: {selectedOrder.userDetails?.pincode}</p>
                            <p>Payment: {selectedOrder.userDetails?.payment}</p>
                            <h4>Products</h4>
                            {selectedOrder.items?.map((item) => (
                                <div className="order-product" key={item.id}>
                                    <img src={item.image} alt={item.title} />
                                    <div>
                                        <p>{item.title}</p>
                                        <p>Price: ₹{item.price}</p>
                                        <p>Quantity: {item.quantity}</p>
                                    </div>
                                </div>
                            ))}
                            <h4>Total: ₹{selectedOrder.totalAmount}</h4>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default AdminOrders;