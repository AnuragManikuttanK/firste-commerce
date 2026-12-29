import "../../styles/Admin/AdminDashboard.css";
import { useEffect, useState } from "react";
import { getProducts } from "../../services/productService";
import { getUsers } from "../../services/userService";
import { getOrders } from "../../services/orderService";
import { useNavigate } from "react-router-dom";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
    BarChart,
    Bar
} from "recharts";


function AdminDashboard() {
    const [totalProducts, setTotalProducts] = useState(0);
    const [totalUsers, setTotalUsers] = useState(0);
    const [totalOrders, setTotalOrders] = useState(0);
    const [totalRevenue, setTotalRevenue] = useState(0);
    const [recentOrders, setRecentOrders] = useState([]);
    const [salesOverview, setSalesOverview] = useState({
        daily: [],
        monthly: [],
        yearly: []
    });
    const [salesPeriod, setSalesPeriod] = useState("monthly");
    const [orderStatusData, setOrderStatusData] = useState([]);
    const [allOrders, setAllOrders] = useState([]);
    const [ordersPeriod, setOrdersPeriod] = useState("monthly");
    const [topProducts, setTopProducts] = useState([]);
    const [lowStockProducts, setLowStockProducts] = useState([]);
    const [averageOrderValue, setAverageOrderValue] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const products = await getProducts();
                const users = await getUsers();
                const orders = await getOrders();
                setAllOrders(orders);
                setTotalProducts(products.length);
                setTotalUsers(users.length);
                setTotalOrders(orders.length);
                const statuses = ["Pending", "Shipped", "Delivered", "Cancelled"];
                const statusData = statuses.map((status) => {
                    return {
                        name: status,
                        value: orders.filter((order) => order.status === status).length
                    };
                });
                setOrderStatusData(statusData);

                const recent = [...orders]
                    .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
                    .slice(0, 5);
                setRecentOrders(recent);
                const deliveredOrders = orders.filter((order) => {
                    return order.status === "Delivered";
                });
                const revenue = deliveredOrders.reduce((total, order) => {
                    return total + Number(order.totalAmount || 0);
                }, 0);
                setTotalRevenue(revenue);

                const average = deliveredOrders.length > 0 ? revenue / deliveredOrders.length : 0;
                setAverageOrderValue(average);
                const currentDate = new Date();
                const currentYear = currentDate.getFullYear();
                const currentMonth = currentDate.getMonth();
                const dailyData = Array.from(
                    { length: new Date(currentYear, currentMonth + 1, 0).getDate() },
                    (_, index) => {
                        const day = index + 1;
                        const dayOrders = deliveredOrders.filter((order) => {
                            const date = new Date(order.orderDate);
                            return (
                                date.getFullYear() === currentYear &&
                                date.getMonth() === currentMonth &&
                                date.getDate() === day
                            );
                        });
                        return {
                            label: String(day),
                            revenue: dayOrders.reduce((total, order) => total + Number(order.totalAmount || 0), 0)
                        };
                    }
                );
                const monthlyData = Array.from(
                    { length: 12 },
                    (_, index) => {
                        const monthOrders = deliveredOrders.filter((order) => {
                            const date = new Date(order.orderDate);
                            return (
                                date.getFullYear() === currentYear &&
                                date.getMonth() === index
                            );
                        });
                        return {
                            label: new Date(2000, index).toLocaleString("en-IN", { month: "short" }),
                            revenue: monthOrders.reduce((total, order) => total + Number(order.totalAmount || 0), 0)
                        };
                    }
                );
                const years = [
                    ...new Set(deliveredOrders.map((order) => new Date(order.orderDate).getFullYear()))
                ].sort((a, b) => a - b);
                const yearlyData = years.map((year) => {
                    const yearOrders = deliveredOrders.filter((order) => {
                        return new Date(order.orderDate).getFullYear() === year;
                    });
                    return {
                        label: String(year),
                        revenue: yearOrders.reduce((total, order) => total + Number(order.totalAmount || 0), 0)
                    };
                });
                setSalesOverview({
                    daily: dailyData,
                    monthly: monthlyData,
                    yearly: yearlyData
                });


                const productSales = {};
                orders
                    .filter((order) => order.status === "Delivered")
                    .forEach((order) => {
                        order.items?.forEach((item) => {
                            const productId = item.id;
                            if (!productSales[productId]) {
                                productSales[productId] = {
                                    id: productId,
                                    title: item.title,
                                    image: item.image,
                                    quantity: 0
                                };
                            }
                            productSales[productId].quantity += Number(item.quantity || 0);
                        });
                    });
                const sortedProducts = Object.values(productSales)
                    .sort((a, b) => b.quantity - a.quantity)
                    .slice(0, 5);
                setTopProducts(sortedProducts);
                const lowStock = products
                    .filter((product) => product.isDeleted !== true && Number(product.stock) <= 5)
                    .sort((a, b) => Number(a.stock) - Number(b.stock));
                setLowStockProducts(lowStock);

            } catch (error) {
                console.log("Failed to fetch products", error);
                setError("Failed to load dashboard data.Please try again.");
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();
    const validOrders = allOrders.filter((order) => {
        const date = new Date(order.orderDate);
        return !isNaN(date.getTime());
    });
    let ordersChartData = [];
    if (ordersPeriod === "daily") {
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        ordersChartData = Array.from(
            { length: daysInMonth },
            (_, index) => {
                const day = index + 1;
                const count = validOrders.filter((order) => {
                    const date = new Date(order.orderDate);
                    return (
                        date.getFullYear() === currentYear &&
                        date.getMonth() === currentMonth &&
                        date.getDate() === day);
                }).length;
                return {
                    period: String(day),
                    orders: count
                };
            }
        );
    } else if (ordersPeriod === "monthly") {
        ordersChartData = Array.from(
            { length: 12 },
            (_, index) => {
                const count = validOrders.filter((order) => {
                    const date = new Date(order.orderDate);
                    return (
                        date.getFullYear() === currentYear &&
                        date.getMonth() === index);
                }).length;
                return {
                    period: new Date(2000, index).toLocaleString("en-IN", { month: "short" }), orders: count
                };
            });
    } else if (ordersPeriod === "yearly") {
        const years = [...new Set(validOrders.map((order) => new Date(order.orderDate).getFullYear()
        )
        )
        ];
        if (!years.includes(currentYear)) {
            years.push(currentYear);
        }
        years.sort((a, b) => a - b);
        ordersChartData = years.map((year) => {
            const count = validOrders.filter((order) => {
                const date = new Date(order.orderDate);
                return date.getFullYear() === year;
            }).length;
            return {
                period: String(year),
                orders: count
            };
        });
    }
    if (loading) {
        return (
            <div className="admin-dashboard-message">
                <p>Loading dashboard...</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="admin-dashboard-message">
                <p>{error}</p>
            </div>
        );
    }
    return (
        <div className="admin-dashboard">
            <h2>Dashboard</h2>
            <p>Welcome to Mossora Admin Panel.</p>
            <div className="dashboard-cards">
                <div className="dashboard-card"
                    onClick={() => navigate("/admin/products")}>
                    <h3>Total Products</h3>
                    <h2>{totalProducts}</h2>
                </div>
                <div className="dashboard-card"
                    onClick={() => navigate("/admin/users")}>
                    <h3>Total Users</h3>
                    <h2>{totalUsers}</h2>
                </div>
                <div className="dashboard-card"
                    onClick={() => navigate("/admin/orders")}>
                    <h3>Total Orders</h3>
                    <h2>{totalOrders}</h2>
                </div>
                <div className="dashboard-card">
                    <h3>Total Revenue</h3>
                    <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
                </div>
                {/* <div className="dashboard-card">
                    <h3>Average Order Value</h3>
                    <h2>₹{averageOrderValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</h2>
                </div> */}
            </div>
            <div className="sales-chart">
                <div className="sales-chart-header">
                    <h3>Sales Overview</h3>
                    <select
                        value={salesPeriod}
                        onChange={(e) => setSalesPeriod(e.target.value)}>
                        <option value="daily">Daily</option>
                        <option value="monthly">Monthly</option>
                        <option value="yearly">Yearly</option>
                    </select>
                </div>
                <div className="chart-container">
                    <ResponsiveContainer width="100%" height={300} minWidth={0}>
                        <AreaChart
                            data={salesOverview[salesPeriod] || []}
                            margin={{ top: 15, right: 20, left: 10, bottom: 5 }}>
                            <defs>
                                <linearGradient
                                    id="salesGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop offset="0%" stopColor="#78815A" stopOpacity={0.4} />
                                    <stop offset="95%" stopColor="#78815A" stopOpacity={0.02} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid
                                stroke="#E2DED2"
                                strokeDasharray="4 4"
                                vertical={false}
                            />
                            <XAxis
                                dataKey="label"
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                            />
                            <Tooltip
                                formatter={(value) => [`₹${Number(value).toLocaleString("en-IN")}`, "Revenue"]}
                                contentStyle={{
                                    backgroundColor: "#FAF8F1",
                                    border: "1px solid #E2DED2",
                                    borderRadius: "10px"
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="revenue"
                                stroke="#526B4a"
                                strokeWidth={3}
                                fill="url(#salesGradient)"
                                activeDot={{ r: 6, fill: "#C58F73" }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="dashboard-chart-grid">
                <div className="order-status-chart">
                    <h3>Orders Overview</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300} minWidth={0}>
                            <PieChart>
                                <Pie
                                    data={orderStatusData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={100}
                                    innerRadius={65}
                                    paddingAngle={4}
                                    cornerRadius={6}
                                    stroke="none"
                                    labelLine={false}
                                    label={false}
                                >
                                    {orderStatusData.map((entry, index) => {
                                        return (
                                            <Cell
                                                key={entry.name}
                                                fill={["#C58F73", "#4F684B", "#78816A", "#B9AA8F"][index]}
                                            />
                                        );
                                    })}
                                </Pie>
                                <Tooltip
                                    formatter={(value) => [`${value} orders`, ""]}
                                    labelFormatter={() => ""}
                                />
                                <Legend
                                    verticalAlign="bottom"
                                    height={36}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="monthly-orders-chart">
                    <div className="orders-chart-header">
                        <h3>
                            {ordersPeriod === "daily" ? "Daily Orders" : ordersPeriod === "monthly" ? "Monthly Orders" : "Yearly Orders"}</h3>
                        <select
                            value={ordersPeriod}
                            onChange={(e) => setOrdersPeriod(e.target.value)}>
                            <option value="daily">Daily</option>
                            <option value="monthly">Monthly</option>
                            <option value="yearly">Yearly</option>
                        </select>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart
                                data={ordersChartData}
                                margin={{ top: 15, right: 20, left: 10, bottom: 5 }}
                            >
                                <CartesianGrid
                                    stroke="#E2DED2"
                                    strokeDasharray="4 4"
                                    vertical={false} />
                                <XAxis
                                    dataKey="period"
                                    interval={0}
                                    angle={ordersPeriod === "daily" ? -35 : 0}
                                    textAnchor={ordersPeriod === "daily" ? "end" : "middle"}
                                    height={ordersPeriod === "daily" ? 70 : 40}
                                    tick={{ fontSize: 11 }}
                                    tickMargin={10}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    allowDecimals={false}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <Tooltip
                                    formatter={(value) => [`${value} orders`, "Orders"]}
                                    contentStyle={{
                                        backgroundColor: "#FAF8F1",
                                        border: "1px solid #E2DED2",
                                        borderRadius: "10px"
                                    }}
                                />
                                <Bar
                                    dataKey="orders"
                                    fill="#78816A"
                                    radius={[8, 8, 0, 0]}
                                    maxBarSize={45}
                                />

                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
            <div className="top-selling-products">
                <h3>Top Selling Products</h3>
                {topProducts.length === 0 ? (
                    <p>No Sales data available</p>
                ) : (
                    <div className="top-products-list">
                        {topProducts.map((product) => (
                            <div className="top-product-item" key={product.id}>
                                <img
                                    src={product.image}
                                    alt={product.title}
                                />
                                <div className="top-product-info">
                                    <h4>{product.title}</h4>
                                    <p>Sold: {product.quantity}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div className="low-stock-products">
                <h3>Low Stock Products</h3>
                {lowStockProducts.length === 0 ? (
                    <p>All products have sufficient stock.</p>
                ) : (
                    <div className="low-stock-list">
                        {lowStockProducts.map((product) => (
                            <div className="low-stock-item" key={product.id}>
                                <img
                                    src={product.image}
                                    alt={product.title}
                                />
                                <div className="low-stock-info">
                                    <h4>{product.title}</h4>
                                    <p>Stock: {product.stock}</p>
                                </div>
                                <span className={
                                    Number(product.stock) === 0
                                        ? "low-stock-warning out-of-stock" : "low-stock-warning"}>
                                    {Number(product.stock) === 0 ? "Out of Stock" : "Low Stock"}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div className="recent-orders">
                <h3>Recent Orders</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentOrders.length === 0 ? (
                            <tr>
                                <td colSpan="5">NO recent orders available.</td>
                            </tr>
                        ) : (
                            recentOrders.map((order) => (
                                <tr key={order.id}>
                                    <td>{order.id}</td>
                                    <td>{order.userDetails?.fullName}</td>
                                    <td>₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}</td>
                                    <td>{order.status}</td>
                                    <td>{new Date(order.orderDate).toLocaleDateString("en-IN")}</td>
                                </tr>
                            )))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default AdminDashboard;