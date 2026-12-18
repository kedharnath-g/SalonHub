import "./ProductCard.css";
import { Link } from "react-router-dom";

function ProductCard({ product, onAddToBag, quantity }) {
    return (
        <div className="product-card">

            <div className="product-image">
                <span>Product Image</span>

                <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                    }}
                />
            </div>

            <div className="product-info">

                <p className="product-category">
                    {product.category}
                </p>

                <Link
                    to={`/shop/${product.id}`}
                    className="product-link"
                >
                    <h3>{product.name}</h3>
                </Link>

                <p className="product-rating">
                    ★ {product.rating}
                </p>

                <h2 className="product-price">
                    ₹{product.price}
                </h2>

                <button
                    className="add-to-bag"
                    onClick={() => onAddToBag(product)}
                >
                    {quantity > 0
                        ? `Add to Bag (${quantity})`
                        : "Add to Bag"}
                </button>

            </div>
        </div>
    );
}

export default ProductCard;