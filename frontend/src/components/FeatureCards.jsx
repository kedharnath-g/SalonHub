import "./FeatureCards.css";
import groomingImage from "../assets/images/Tools.png";
import aiImage from "../assets/images/AiAssistence.png";
import HaircutSearch from "./HaircutSearch";
import { Link } from "react-router-dom";

function FeatureCards() {
    return (
        <section className="features-section">

            <div className="features-container">

                <HaircutSearch />

                

                <div className="feature-card">
                    <img
                        src={groomingImage}
                        alt="Grooming products"
                    />

                    <div className="feature-content">
                        <h2>Grooming Store</h2>

                        <p>
                            Discover grooming essentials,
                            professional trimmers and styling
                            products to look your best.
                        </p>

                        <Link to="/shop" className="feature-button">
                            Shop Now →
                        </Link>
                    </div>
                </div>

                <div className="feature-card">
                    <img
                        src={aiImage}
                        alt="AI Haircut Assistant"
                    />

                    <div className="feature-content">
                        <h2>AI Haircut Assistant</h2>

                        <p>
                            Describe your desired haircut and
                            generate clear instructions for your
                            barber in their preferred language.
                        </p>

                        <a href="/ai-assistant" className="feature-button">
                            Try AI Assistant →
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default FeatureCards;