import { useState } from "react";
import "./Hero.css";
import { FiSearch, FiNavigation } from "react-icons/fi";

function Hero() {

    const [location, setLocation] = useState("");

    return (
        <section className="hero">
            
            <div className="hero-headings">
                <h1>Find the best saloons nearby</h1>
                <h2>Get your desired haircut</h2>
            </div>

            <div className="search-bar">

                <div className="location-box">

                    <FiSearch className="search-icon" />

                    <input
                        type="text"
                        placeholder="Enter your location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />

                    <button className="nearby-btn">
                        <FiNavigation /> Nearby
                    </button>

                </div>

                <button className="search-btn">
                    Search
                </button>

            </div>

        </section>
    );
}

export default Hero;