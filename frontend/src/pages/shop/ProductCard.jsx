import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product, onAddToBag, quantity }) {

    const stock = product.stockQuantity;

    const limit = Math.min(stock, 99);

    return (

        <div className="product-card">

            <div className="product-image">

                <img
                    src={product.image}
                    alt={product.name}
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
                    {product.rating > 0
                        ? `★ ${product.rating}`
                        : "No ratings yet"}
                </p>

                <h2 className="product-price">
                    ₹{product.price}
                </h2>

                <p className={
                    stock === 0
                        ? "stock-out"
                        : stock <= 5
                            ? "stock-low"
                            : "stock-available"
                }>

                    {stock === 0
                        ? "Out of stock"
                        : stock <= 5
                            ? `Only ${stock} left!`
                            : `${stock} in stock`}

                </p>

                <button
                    className="add-to-bag"
                    disabled={quantity >= limit}
                    onClick={() => onAddToBag(product)}
                >

                    {stock === 0
                        ? "Out of Stock"
                        : quantity >= limit
                            ? "Limit Reached"
                            : quantity > 0
                                ? `Add to Bag (${quantity})`
                                : "Add to Bag"}

                </button>

            </div>

        </div>
    );
}

export default ProductCard;