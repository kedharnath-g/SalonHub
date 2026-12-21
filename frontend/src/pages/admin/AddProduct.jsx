import { useState } from "react";

import "./AdminDashboard.css";

function AddProduct({ onCreated }) {

    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const categories = [
        "Trimmers",
        "Razors",
        "Scissors",
        "Combs",
        "Styling",
        "Hair Care"
    ];

    async function handleSubmit(e) {

        e.preventDefault();

        if (saving) {
            return;
        }

        const form = e.currentTarget;

        const formData = new FormData(form);

        const imageName = formData.get("imageName").trim();

        setMessage("");
        setError("");

        if (!/^[a-z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(imageName)) {

            setError("Enter a valid image filename.");
            return;
        }

        const product = {

            name: formData.get("name"),

            category: formData.get("category"),

            price: Number(formData.get("price")),

            stockQuantity: Number(
                formData.get("stockQuantity")
            ),

            image: `/products/${imageName}`,

            description: formData.get("description")
        };

        setSaving(true);

        try {

            const csrfResponse = await fetch(
                "http://localhost:8080/api/auth/csrf",
                {
                    credentials: "include"
                }
            );

            if (!csrfResponse.ok) {
                throw new Error("Could not initialize request");
            }

            const csrf = await csrfResponse.json();

            const response = await fetch(
                "http://localhost:8080/api/admin/products",
                {
                    method: "POST",

                    credentials: "include",

                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-TOKEN": csrf.token
                    },

                    body: JSON.stringify(product)
                }
            );

            if (!response.ok) {
                throw new Error(
                    `Failed to add product: ${response.status}`
                );
            }

            const createdProduct = await response.json();

            onCreated(createdProduct);

            form.reset();

            setMessage("Product added successfully!");

        } catch (error) {

            setError(error.message);

        } finally {

            setSaving(false);
        }
    }

    return (

        <form
            className="admin-add-product"
            onSubmit={handleSubmit}
        >

            <h2>Add New Product</h2>

            <div className="admin-fields">

                <label>

                    Product Name

                    <input
                        name="name"
                        type="text"
                        maxLength={255}
                        placeholder="Enter product name"
                        required
                    />

                </label>

                <label>

                    Category

                    <select name="category" required>

                        {categories.map(category => (

                            <option
                                key={category}
                                value={category}
                            >
                                {category}
                            </option>

                        ))}

                    </select>

                </label>

                <label>

                    Price (₹)

                    <input
                        name="price"
                        type="number"
                        min="0.01"
                        max="99999999.99"
                        step="0.01"
                        required
                    />

                </label>

                <label>

                    Initial Stock

                    <input
                        name="stockQuantity"
                        type="number"
                        min="0"
                        max="1000000"
                        step="1"
                        required
                    />

                </label>

                <label className="admin-full-width">

                    Image Filename

                    <input
                        name="imageName"
                        type="text"
                        placeholder="beard-oil.jpg"
                        maxLength={245}
                        required
                    />

                </label>

                <label className="admin-full-width">

                    Description

                    <textarea
                        name="description"
                        placeholder="Enter product description"
                        rows="4"
                        maxLength={1000}
                        required
                    />

                </label>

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

            <button
                type="submit"
                className="admin-save-btn"
                disabled={saving}
            >

                {saving ? "Adding Product..." : "Add Product"}

            </button>

        </form>
    );
}

export default AddProduct;