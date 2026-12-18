import React from "react";
import "./HaircutSearch.css";

function HaircutSearch() {
    return (
        <section className="haircut-search-section">

            <h2>Get the haircut you actually want.</h2>

            <p>
                Find barbers near you who specialise in your desired hairstyle.
            </p>

            <div className="haircut-search-container">
                <input
                    type="text"
                    placeholder="Enter hairstyle, e.g. Flow Haircut"
                    aria-label="Desired hairstyle"
                />

                <button type="button">
                    Find Barbers →
                </button>
            </div>

        </section>
    );
}

export default HaircutSearch;