import "./Footer.css";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-brand">
                    <h1>OnlySaloon</h1>

                    <p>Your style. Your barber. Your choice.</p>

                    <p>
                        Making every haircut a better experience.
                    </p>
                </div>

                <div className="footer-column">
                    <h3>Company</h3>

                    <a href="/">Home</a>
                    <a href="/about">About Us</a>
                    <a href="/contact">Contact Us</a>
                    <a href="/partner">Partner with Us</a>
                </div>

                <div className="footer-column">
                    <h3>Explore</h3>

                    <a href="/saloons">Find Saloons</a>
                    <a href="/barbers">Find Barbers</a>
                    <a href="/shop">Grooming Store</a>
                    <a href="/ai-assistant">AI Haircut Assistant</a>
                </div>

                <div className="footer-column">
                    <h3>Support</h3>

                    <a href="/help">Help Center</a>
                    <a href="/faq">FAQs</a>
                    <a href="/privacy">Privacy Policy</a>
                    <a href="/terms">Terms & Conditions</a>
                </div>

                <div className="footer-column">
                    <h3>Follow Us</h3>

                    <div className="social-icons">
                        <a href="https://www.instagram.com/"
                           aria-label="Instagram">
                            <FaInstagram />
                        </a>

                        <a href="https://www.facebook.com/"
                           aria-label="Facebook">
                            <FaFacebookF />
                        </a>

                        <a href="https://www.linkedin.com/"
                           aria-label="LinkedIn">
                            <FaLinkedinIn />
                        </a>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} OnlySaloon.
                    All rights reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;