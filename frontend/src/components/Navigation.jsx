import logo from "../assets/images/mainLogo.png";
import "./Navbar.css";
import { useState } from "react";

function Navbar() {

    const [activePage, setActivePage] = useState("home");

    return (
        <nav className = "navbar">
            <img className = "logo" src={logo} alt="OnlySaloon" />
            <div className="nav-links">

                    <a href="#home"
                        className={activePage === "home" ? "active" : ""}
                        onClick={() => setActivePage("home")}>
                        Home
                    </a>

                    <a href="#about"
                        className={activePage === "about" ? "active" : ""}
                        onClick={() => setActivePage("about")}>
                        About Us
                    </a>

                    <a href="#contact"
                        className={activePage === "contact" ? "active" : ""}
                        onClick={() => setActivePage("contact")}>
                        Contact Us
                    </a>

                    <button className="signin">Sign In</button>
            </div>
        </nav>
    );
}

export default Navbar;