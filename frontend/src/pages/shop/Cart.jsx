import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useProducts } from "../../context/ProductContext";
import "./Cart.css";

function Cart() {

    const {
        bag,
        removeFromBag,
        updateQuantity,
        clearBag
    } = useCart();
    const { products, loading, error } = useProducts();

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
        (sum, product) => sum + product.price * bag[product.id],
        0
    );

    return (
        <section className="cart-page">

            <h1>Shopping Bag</h1>

            {cartProducts.length === 0 ? (

                <div className="empty-cart">
                    <h2>Your bag is empty</h2>
                    <Link to="/shop">Continue Shopping</Link>
                </div>

            ) : (

                <div className="cart-layout">

                    <div className="cart-items">

                        {cartProducts.map(product => (

                            <div className="cart-item" key={product.id}>

                                <img
                                    src={product.image}
                                    alt={product.name}
                                />

                                <div className="cart-item-info">

                                    <h3>{product.name}</h3>

                                    <p>₹{product.price}</p>

                                    <div className="quantity-controls">

                                        <button onClick={() =>
                                            updateQuantity(
                                                product.id,
                                                bag[product.id] - 1
                                            )
                                        }>
                                            −
                                        </button>

                                        <span>{bag[product.id]}</span>

                                        <button
                                            disabled={
                                                bag[product.id] >= Math.min(product.stockQuantity, 99)
                                            }
                                            onClick={() =>
                                                updateQuantity(
                                                    product.id,
                                                    bag[product.id] + 1,
                                                    product.stockQuantity
                                                )
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        className="remove-btn"
                                        onClick={() =>
                                            removeFromBag(product.id)
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>

                                <strong>
                                    ₹{product.price * bag[product.id]}
                                </strong>

                            </div>

                        ))}

                    </div>

                    <div className="order-summary">

                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>₹{total}</span>
                        </div>

                        <div className="summary-row">
                            <strong>Total</strong>
                            <strong>₹{total}</strong>
                        </div>

                        <Link
                            to="/checkout"
                            className="continue-shopping"
                        >
                            Proceed to Checkout
                        </Link>

                        <Link
                            to="/shop"
                            className="continue-shopping"
                        >
                            Continue Shopping
                        </Link>

                        <button
                            className="clear-bag-btn"
                            onClick={() => {
                                if (window.confirm("Do you want to empty your bag?")) {
                                    clearBag();
                                }
                            }}
                        >
                            Clear Bag
                        </button>

                    </div>

                </div>

            )}

        </section>
    );
}

export default Cart;