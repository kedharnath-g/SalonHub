import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import products from "./products";
import "./Checkout.css";

function Checkout() {

    const { bag, clearBag } = useCart();

    const [order, setOrder] = useState(null);

    const cartProducts = products.filter(
        product => bag[product.id] > 0
    );

    const total = cartProducts.reduce(
        (sum, product) => sum + product.price * bag[product.id],
        0
    );

    function placeOrder(e) {

        e.preventDefault();

        setOrder({
            id: "OS-" + Date.now(),
            total: total
        });

        clearBag();
    }

    if (order) {
        return (
            <div className="order-success">

                <h1>✓ Order Placed Successfully!</h1>

                <p>Order ID: {order.id}</p>

                <h3>Total Amount: ₹{order.total}</h3>

                <p>Your demo order has been placed.</p>

                <Link to="/shop">Continue Shopping</Link>

            </div>
        );
    }

    if (cartProducts.length === 0) {
        return (
            <div className="order-success">
                <h2>Your bag is empty</h2>
                <Link to="/shop">Continue Shopping</Link>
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

                    <label>Full Name</label>
                    <input type="text" required />

                    <label>Mobile Number</label>
                    <input
                        type="tel"
                        pattern="[0-9]{10}"
                        required
                    />

                    <label>Address</label>
                    <textarea rows="4" required />

                    <label>City</label>
                    <input type="text" required />

                    <label>State</label>
                    <input type="text" required />

                    <label>PIN Code</label>
                    <input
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

                    <button
                        type="submit"
                        className="place-order-btn"
                    >
                        Place Order
                    </button>

                </div>

            </form>

        </section>
    );
}

export default Checkout;