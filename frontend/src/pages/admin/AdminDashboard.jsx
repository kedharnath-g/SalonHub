import { useState, useEffect } from "react";
import { useProducts } from "../../context/ProductContext";

import "./AdminDashboard.css";

import { Link } from "react-router-dom";

import AddProduct from "./AddProduct";

const API = "http://localhost:8080/api";

function ProductEditor({ product, onUpdated }) {

    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    async function updateProduct(e) {

        e.preventDefault();

        if (saving) {
            return;
        }

        const form = e.currentTarget;

        const formData = new FormData(form);

        const price = formData.get("price");

        const stockAdjustment = formData.get("stockAdjustment");

        const updates = {};

        if (price !== "") {
            updates.price = Number(price);
        }

        if (stockAdjustment !== "") {
            updates.stockAdjustment = Number(stockAdjustment);
        }

        if (Object.keys(updates).length === 0) {
            setError("Enter a price or stock adjustment.");
            return;
        }

        setSaving(true);
        setError("");
        setMessage("");

        try {

            // Get Spring Security CSRF token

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

            // Update product in backend

            const response = await fetch(
                `${API}/admin/products/${product.id}`,
                {
                    method: "PATCH",

                    credentials: "include",

                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-TOKEN": csrf.token
                    },

                    body: JSON.stringify(updates)
                }
            );

            if (!response.ok) {
                throw new Error(
                    `Update failed. HTTP status: ${response.status}`
                );
            }

            const updatedProduct = await response.json();

            onUpdated(updatedProduct);

            form.reset();

            setMessage("Product updated successfully.");

        } catch (error) {

            setError(error.message);

        } finally {

            setSaving(false);
        }
    }

    return (

        <form
            className="admin-product-card"
            onSubmit={updateProduct}
        >

            <div className="admin-product-header">

                <img
                    src={product.image}
                    alt={product.name}
                />

                <div>

                    <h3>{product.name}</h3>

                    <p>{product.category}</p>

                    <p>Current price: ₹{product.price}</p>

                    <p>Available stock: {product.stockQuantity}</p>

                </div>

            </div>

            <div className="admin-fields">

                <label>

                    New Price (₹)

                    <input
                        name="price"
                        type="number"
                        min="0.01"
                        max="99999999.99"
                        step="0.01"
                        placeholder={product.price}
                    />

                </label>

                <label>

                    Stock Adjustment

                    <input
                        name="stockAdjustment"
                        type="number"
                        step="1"
                        placeholder="e.g. 10 or -5"
                    />

                </label>

            </div>

            {message && (
                <p className="admin-success">
                    {message}
                </p>
            )}

            {error && (
                <p className="admin-error">
                    {error}
                </p>
            )}

            <button
                type="submit"
                className="admin-save-btn"
                disabled={saving}
            >

                {saving ? "Saving..." : "Save Changes"}

            </button>

        </form>
    );
}

function AdminDashboard() {

    const { refreshProducts } = useProducts();

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const controller = new AbortController();

        async function fetchProducts() {

            try {

                const response = await fetch(
                    `${API}/admin/products`,
                    {
                        credentials: "include",
                        signal: controller.signal
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        `Unable to load products. HTTP ${response.status}`
                    );
                }

                const data = await response.json();

                setProducts(data);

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

        fetchProducts();

        return () => controller.abort();

    }, []);

    function handleProductUpdated(updatedProduct) {

        setProducts(previousProducts =>
            previousProducts.map(product =>

                product.id === updatedProduct.id
                    ? updatedProduct
                    : product
            )
        );

        refreshProducts();
    }

    function handleProductCreated(newProduct) {

    setProducts(previousProducts => [
        ...previousProducts,
        newProduct
    ]);

    refreshProducts();
}

    const totalStock = products.reduce(
        (total, product) =>
            total + product.stockQuantity,
        0
    );

    const outOfStock = products.filter(
        product => product.stockQuantity === 0
    ).length;

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (

        <section className="admin-dashboard">

            <h1>Admin Dashboard</h1>

            <Link
                to="/admin/orders"
                className="manage-orders-btn"
            >
                Manage Orders →
            </Link>

            <div className="admin-stats">

                <div className="admin-stat-card">
                    <p>Total Products</p>
                    <h2>{products.length}</h2>
                </div>

                <div className="admin-stat-card">
                    <p>Total Stock</p>
                    <h2>{totalStock}</h2>
                </div>

                <div className="admin-stat-card">
                    <p>Out of Stock</p>
                    <h2>{outOfStock}</h2>
                </div>

            </div>

            <AddProduct onCreated={handleProductCreated} />

            <h2 className="admin-section-title">
                Manage Products
            </h2>

            <div className="admin-products-grid">

                {products.map(product => (

                    <ProductEditor
                        key={product.id}
                        product={product}
                        onUpdated={handleProductUpdated}
                    />

                ))}

            </div>

        </section>
    );
}

export default AdminDashboard;