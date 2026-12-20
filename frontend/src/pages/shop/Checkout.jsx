import { useState } from "react";
import { Link } from "react-router-dom";

import { useCart } from "../../context/CartContext";
import { useProducts } from "../../context/ProductContext";

import "./Checkout.css";

function Checkout() {

    const { bag, clearBag } = useCart();

    const {
        products,
        loading,
        error,
        refreshProducts
    } = useProducts();

    const [order, setOrder] = useState(null);

    const [submitting, setSubmitting] = useState(false);

    const [submitError, setSubmitError] = useState("");

    if (loading) {
        return <p>Loading products...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    const cartProducts = products.filter(
        product => bag[product.id] > 0
    );

    const total = cartProducts.reduce(
        (sum, product) =>
            sum + product.price * bag[product.id],
        0
    );

    async function placeOrder(e) {

        e.preventDefault();

        if (submitting) {
            return;
        }

        setSubmitting(true);
        setSubmitError("");

        const formData = new FormData(e.currentTarget);

        const orderRequest = {

            fullName: formData.get("fullName"),

            mobileNumber: formData.get("mobileNumber"),

            address: formData.get("address"),

            city: formData.get("city"),

            state: formData.get("state"),

            pinCode: formData.get("pinCode"),

            items: cartProducts.map(product => ({
                productId: product.id,
                quantity: Number(bag[product.id])
            }))
        };

        try {

            // Get CSRF token from Spring Security

            const csrfResponse = await fetch(
                "http://localhost:8080/api/auth/csrf",
                {
                    credentials: "include"
                }
            );

            if (!csrfResponse.ok) {
                throw new Error("Could not initialize checkout");
            }

            const csrf = await csrfResponse.json();

            // Send order request to the backend

            const response = await fetch(
                "http://localhost:8080/api/orders",
                {
                    method: "POST",

                    credentials: "include",

                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-TOKEN": csrf.token
                    },

                    body: JSON.stringify(orderRequest)
                }
            );

            if (response.status === 409) {

                refreshProducts();

                throw new Error(
                    "Some products have insufficient stock. Please check your bag."
                );
            }

            if (!response.ok) {
                throw new Error(
                    `Order failed. HTTP status: ${response.status}`
                );
            }

            const data = await response.json();

            setOrder({
                id: data.orderId,
                total: data.totalAmount,
                status: data.status
            });

            clearBag();

            refreshProducts();

        } catch (error) {

            setSubmitError(error.message);

        } finally {

            setSubmitting(false);
        }
    }

    if (order) {
        return (
            <div className="order-success">

                <h1>✓ Order Placed Successfully!</h1>

                <p>Order ID: OS-{order.id}</p>

                <h3>Total Amount: ₹{order.total}</h3>

                <p>Status: {order.status}</p>

                <p>Your demo order has been saved.</p>

                <Link to="/shop">
                    Continue Shopping
                </Link>

            </div>
        );
    }

    if (cartProducts.length === 0) {
        return (
            <div className="order-success">

                <h2>Your bag is empty</h2>

                <Link to="/shop">
                    Continue Shopping
                </Link>

            </div>
        );
    }

    return (
        <section className="checkout-page">

            <h1>Checkout</h1>

            <form
                className="checkout-layout"
                onSubmit={placeOrder}
            >

                <div className="delivery-form">

                    <h2>Delivery Address</h2>

                    <label htmlFor="fullName">
                        Full Name
                    </label>

                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                    />

                    <label htmlFor="mobileNumber">
                        Mobile Number
                    </label>

                    <input
                        id="mobileNumber"
                        name="mobileNumber"
                        type="tel"
                        pattern="[0-9]{10}"
                        required
                    />

                    <label htmlFor="address">
                        Address
                    </label>

                    <textarea
                        id="address"
                        name="address"
                        rows="4"
                        required
                    />

                    <label htmlFor="city">
                        City
                    </label>

                    <input
                        id="city"
                        name="city"
                        type="text"
                        required
                    />

                    <label htmlFor="state">
                        State
                    </label>

                    <input
                        id="state"
                        name="state"
                        type="text"
                        required
                    />

                    <label htmlFor="pinCode">
                        PIN Code
                    </label>

                    <input
                        id="pinCode"
                        name="pinCode"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]{6}"
                        required
                    />

                    <h2>Payment Method</h2>

                    <label className="payment-option">

                        <input
                            type="radio"
                            name="payment"
                            value="COD"
                            defaultChecked
                        />

                        Cash on Delivery (Demo)

                    </label>

                </div>

                <div className="checkout-summary">

                    <h2>Order Summary</h2>

                    {cartProducts.map(product => (

                        <div
                            className="checkout-product"
                            key={product.id}
                        >

                            <span>
                                {product.name} × {bag[product.id]}
                            </span>

                            <strong>
                                ₹{product.price * bag[product.id]}
                            </strong>

                        </div>

                    ))}

                    <div className="checkout-total">

                        <strong>Total</strong>

                        <strong>₹{total}</strong>

                    </div>

                    {submitError && (
                        <p className="order-error">
                            {submitError}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="place-order-btn"
                        disabled={submitting}
                    >
                        {submitting
                            ? "Placing Order..."
                            : "Place Order"}
                    </button>

                </div>

            </form>

        </section>
    );
}

export default Checkout;