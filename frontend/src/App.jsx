import Navbar from "./components/Navigation";
import Hero from "./components/HeroSection";
import FeatureCards from "./components/FeatureCards";
import Footer from "./components/Footer";
import HaircutSearch from "./components/HaircutSearch";

function App() {
    return (
        <>
            <Navbar />
            <Hero />
            <FeatureCards/>
            <Footer />
        </>
    );
}

export default App;