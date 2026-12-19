import { useParams, Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useProducts } from "../../context/ProductContext";
import "./ProductDetails.css";

function ProductDetails() {

    const { productId } = useParams();

    const { addToBag, bag } = useCart();

    const { products, loading, error } = useProducts();

    if (loading) {
        return <p>Loading products...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    const product = products.find(
        item => item.id === Number(productId)
    );

    if (!product) {
        return <h2>Product not found</h2>;
    }

    return (
        <section className="product-details-page">

            <Link to="/shop" className="back-to-shop">
                ← Back to Store
            </Link>

            <div className="product-details-container">

                <img
                    className="details-image"
                    src={product.image}
                    alt={product.name}
                />

                <div className="details-content">

                    <p>{product.category}</p>

                    <h1>{product.name}</h1>

                    <p className="product-rating">
                        ★ {product.rating}
                    </p>

                    <h2>₹{product.price}</h2>

                    <p className="product-description">
                        {product.description || "Explore this grooming essential."}
                    </p>

                    <button
                        className="add-to-bag"
                        onClick={() => addToBag(product)}
                    >
                        Add to Bag ({bag[product.id] || 0})
                    </button>

                    <Link to="/cart" className="view-bag-btn">
                        View Bag
                    </Link>

                </div>

            </div>

        </section>
    );
}

export default ProductDetails;