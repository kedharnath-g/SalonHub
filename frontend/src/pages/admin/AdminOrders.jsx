import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import "./AdminOrders.css";

const API = "http://localhost:8080/api";

const nextStatus = {
    PLACED: "PROCESSING",
    PROCESSING: "SHIPPED",
    SHIPPED: "DELIVERED"
};

const actionLabels = {
    PLACED: "Start Processing",
    PROCESSING: "Mark as Shipped",
    SHIPPED: "Mark as Delivered"
};

function AdminOrders() {

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");

    const [savingId, setSavingId] = useState(null);

    const [selectedStatus, setSelectedStatus] = useState("ALL");

    useEffect(() => {

        const controller = new AbortController();

        async function fetchOrders() {

            try {

                const response = await fetch(
                    `${API}/admin/orders`,
                    {
                        credentials: "include",
                        signal: controller.signal
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        `Failed to load orders: ${response.status}`
                    );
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

    async function updateStatus(order) {

        const status = nextStatus[order.status];

        if (!status || savingId !== null) {
            return;
        }

        setSavingId(order.orderId);

        setError("");

        setMessage("");

        try {

            const csrfResponse = await fetch(
                `${API}/auth/csrf`,
                {
                    credentials: "include"
                }
            );

            if (!csrfResponse.ok) {
                throw new Error("Could not initialize request");
            }

            const csrf = await csrfResponse.json();

            const response = await fetch(
                `${API}/admin/orders/${order.orderId}/status`,
                {
                    method: "PATCH",

                    credentials: "include",

                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-TOKEN": csrf.token
                    },

                    body: JSON.stringify({
                        status: status
                    })
                }
            );

            if (response.status === 409) {
                throw new Error(
                    "Order status has changed. Refresh the page and try again."
                );
            }

            if (!response.ok) {
                throw new Error(
                    `Update failed: ${response.status}`
                );
            }

            const updatedOrder = await response.json();

            setOrders(previousOrders =>
                previousOrders.map(item =>

                    item.orderId === updatedOrder.orderId

                        ? {
                            ...item,
                            status: updatedOrder.status
                        }

                        : item

                )
            );

            setMessage(
                `Order OS-${order.orderId} updated successfully.`
            );

        } catch (error) {

            setError(error.message);

        } finally {

            setSavingId(null);
        }
    }

    const filteredOrders = orders.filter(order =>

        selectedStatus === "ALL" ||
        order.status === selectedStatus

    );

    if (loading) {
        return <p>Loading orders...</p>;
    }

    return (

        <section className="admin-orders-page">

            <div className="admin-orders-heading">

                <h1>Manage Orders</h1>

                <Link
                    to="/admin"
                    className="back-dashboard"
                >
                    Back to Dashboard
                </Link>

            </div>

            <div className="order-filters">

                {[
                    "ALL",
                    "PLACED",
                    "PROCESSING",
                    "SHIPPED",
                    "DELIVERED"
                ].map(status => (

                    <button
                        key={status}
                        className={
                            selectedStatus === status
                                ? "order-filter selected"
                                : "order-filter"
                        }
                        onClick={() =>
                            setSelectedStatus(status)
                        }
                    >

                        {status}

                    </button>

                ))}

            </div>

            {message && (
                <p className="admin-success">
                    {message}
                </p>
            )}

            {error && (
                <p className="admin-error" role="alert">
                    {error}
                </p>
            )}

            {!error && filteredOrders.length === 0 && (
                <p>No orders found.</p>
            )}

            <div className="admin-orders-list">

                {filteredOrders.map(order => (

                    <article
                        className="admin-order"
                        key={order.orderId}
                    >

                        <div className="admin-order-top">

                            <div>

                                <h3>
                                    Order #OS-{order.orderId}
                                </h3>

                                <p>
                                    {new Date(order.createdAt)
                                        .toLocaleString("en-IN")}
                                </p>

                            </div>

                            <span className={
                                `admin-order-status ${order.status.toLowerCase()}`
                            }>
                                {order.status}
                            </span>

                        </div>

                        <div className="admin-order-customer">

                            <strong>{order.customerName}</strong>

                            <p>{order.city}, {order.state}</p>

                        </div>

                        {order.items.map(item => (

                            <div
                                className="admin-order-item"
                                key={item.productId}
                            >

                                <span>
                                    {item.productName}
                                    {" × "}
                                    {item.quantity}
                                </span>

                                <strong>
                                    ₹{item.unitPrice * item.quantity}
                                </strong>

                            </div>

                        ))}

                        <div className="admin-order-bottom">

                            <h3>
                                Total: ₹{order.totalAmount}
                            </h3>

                            {nextStatus[order.status] ? (

                                <button
                                    className="update-status-btn"
                                    disabled={savingId !== null}
                                    onClick={() =>
                                        updateStatus(order)
                                    }
                                >

                                    {savingId === order.orderId

                                        ? "Updating..."

                                        : actionLabels[order.status]}

                                </button>

                            ) : (

                                <span className="delivery-completed">

                                    ✓ Delivery Completed

                                </span>

                            )}

                        </div>

                    </article>

                ))}

            </div>

        </section>
    );
}

export default AdminOrders;