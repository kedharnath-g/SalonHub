import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../../context/ProductContext";

import "./MyOrders.css";

const formatPrice = (price) =>
    Number(price).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });

function MyOrders() {

    const { products } = useProducts();

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const controller = new AbortController();

        async function fetchOrders() {

            try {

                const response = await fetch(
                    "http://localhost:8080/api/orders/my",
                    {
                        credentials: "include",
                        signal: controller.signal
                    }
                );

                if (response.status === 401) {
                    throw new Error(
                        "Your session has expired. Refresh the page and sign in again."
                    );
                }

                if (!response.ok) {
                    throw new Error("Failed to load orders");
                }

                const data = await response.json();

                setOrders(data);

            } catch (error) {

                if (error.name !== "AbortError") {
                    setError(error.message);
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchOrders();

        return () => controller.abort();

    }, []);

    if (loading) {
        return <p className="history-message">Loading orders...</p>;
    }

    if (error) {
        return <p className="history-message">{error}</p>;
    }

    return (

        <section className="my-orders-page">

            <h1>My Orders</h1>

            <p className="orders-subtitle">
                View your purchase history
            </p>

            {orders.length === 0 ? (

                <div className="no-orders">

                    <h2>You haven't placed any orders yet</h2>

                    <Link to="/shop">
                        Start Shopping
                    </Link>

                </div>

            ) : (

                <div className="orders-list">

                    {orders.map(order => (

                        <article
                            className="history-order-card"
                            key={order.orderId}
                        >

                            <div className="history-order-header">

                                <div>

                                    <h3>Order #OS-{order.orderId}</h3>

                                    <p>
                                        {new Date(order.createdAt)
                                            .toLocaleString("en-IN")}
                                    </p>

                                </div>

                                <span className="history-status">
                                    {order.status}
                                </span>

                            </div>

                            <div className="history-order-items">

                                {order.items.map(item => {

                                    const product = products.find(
                                        p => p.id === item.productId
                                    );

                                    return (

                                        <div
                                            className="history-order-item"
                                            key={item.productId}
                                        >

                                            {product?.image && (
                                                <img
                                                    src={product.image}
                                                    alt={item.productName}
                                                />
                                            )}

                                            <div className="history-item-info">

                                                <h3>
                                                    {item.productName}
                                                </h3>

                                                <p>
                                                    Quantity: {item.quantity}
                                                </p>

                                                <p>
                                                    {formatPrice(item.unitPrice)}
                                                    {" per item"}
                                                </p>

                                            </div>

                                            <strong>
                                                {formatPrice(
                                                    item.unitPrice *
                                                    item.quantity
                                                )}
                                            </strong>

                                        </div>
                                    );

                                })}

                            </div>

                            <div className="history-order-footer">

                                <p>
                                    Payment: {
                                        order.paymentMethod === "COD"
                                            ? "Cash on Delivery"
                                            : order.paymentMethod
                                    }
                                </p>

                                <h3>
                                    Total: {formatPrice(order.totalAmount)}
                                </h3>

                            </div>

                        </article>

                    ))}

                </div>

            )}

        </section>
    );
}

export default MyOrders;