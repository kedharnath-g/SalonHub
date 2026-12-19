import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

import ProductCard from "./ProductCard";
import { useProducts } from "../../context/ProductContext";
import "./ShopPage.css";

function Shop() {

    const [selectedCategory, setSelectedCategory] = useState("All");

    const [search, setSearch] = useState("");

    const { bag, addToBag, bagCount } = useCart();

    const { products, loading, error } = useProducts();

    const categories = [
        "All",
        "Trimmers",
        "Razors",
        "Scissors",
        "Combs",
        "Styling",
        "Hair Care"
    ];

    const filteredProducts = products.filter(product =>
        (selectedCategory === "All" ||
            product.category === selectedCategory)
        &&
        product.name.toLowerCase()
            .includes(search.toLowerCase())
    );

    if (loading) {
        return <p>Loading products...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <section className="shop-page">

            <div className="shop-header">

                <div>
                    <h1>Grooming Store</h1>
                    <p>Everything you need to look your best.</p>
                </div>

                <Link to="/cart" className="bag-count">
                    🛒 Bag ({bagCount})
                </Link>

            </div>

            <input
                className="product-search"
                type="text"
                placeholder="Search grooming products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="shop-categories">

                {categories.map(category => (
                    <button
                        key={category}
                        className={
                            selectedCategory === category
                                ? "category-btn selected"
                                : "category-btn"
                        }
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}

            </div>

            <p className="product-count">
                {filteredProducts.length} products
            </p>

            <div className="products-grid">

                {filteredProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToBag={addToBag}
                        quantity={bag[product.id] || 0}
                    />
                ))}

            </div>

            {filteredProducts.length === 0 && (
                <p>No products found.</p>
            )}

        </section>
    );
}

export default Shop;