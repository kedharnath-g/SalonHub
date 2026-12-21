import { useState } from "react";
import "./Hero.css";
import { FiSearch, FiNavigation } from "react-icons/fi";
import top from "../assets/images/top.png";
import bottom from "../assets/images/bottom.png";

function Hero() {

    const [location, setLocation] = useState("");

    return (
        <section className="hero">
            
            <img
                src={top}
                alt=""
                className="top"
            />

            <div className="hero-headings">
                <h1>Find the best salons nearby</h1>
                <h2>Get your desired haircut</h2>
            </div>

            <img
                src={bottom}
                alt=""
                className="bottom"
            />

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