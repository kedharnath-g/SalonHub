import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navigation";
import Hero from "./components/HeroSection";
import FeatureCards from "./components/FeatureCards";
import Footer from "./components/Footer";
import Shop from "./pages/shop/ShopPage";
import Cart from "./pages/shop/Cart";
import Checkout from "./pages/shop/Checkout";
import ProductDetails from "./pages/shop/ProductDetails";

function App() {
    return (
        <>
            <Navbar />

            <Routes>

                <Route path="/" element={
                    <>
                        <Hero />
                        <FeatureCards />
                    </>
                } />

                <Route path="/cart" element={<Cart />} />

                <Route path="/shop" element={<Shop />} />

                <Route path="/checkout" element={<Checkout />} />

                <Route
                    path="/shop/:productId"
                    element={<ProductDetails />}
                />

            </Routes>

            <Footer />
        </>
    );
}

export default App;