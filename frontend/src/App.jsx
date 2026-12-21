import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navigation";
import Hero from "./components/HeroSection";
import FeatureCards from "./components/FeatureCards";
import Footer from "./components/Footer";
import Shop from "./pages/shop/ShopPage";
import Cart from "./pages/shop/Cart";
import Checkout from "./pages/shop/Checkout";
import ProductDetails from "./pages/shop/ProductDetails";
import AuthPage from "./pages/auth/AuthPage";
import ProtectedRoute from "./components/ProtectedRoute";
import MyOrders from "./pages/shop/MyOrders";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminOrders from "./pages/admin/AdminOrders";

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

                <Route
                    path="/checkout"
                    element={
                        <ProtectedRoute>
                            <Checkout />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/shop/:productId"
                    element={<ProductDetails />}
                />

                <Route
                    path="/signin"
                    element={<AuthPage key="signin" mode="signin" />}
                />

                <Route
                    path="/signup"
                    element={<AuthPage key="signup" mode="signup" />}
                />
                
                <Route
                    path="/my-orders"
                    element={
                        <ProtectedRoute>
                            <MyOrders />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute requiredRole="ADMIN">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/orders"
                    element={
                        <ProtectedRoute requiredRole="ADMIN">
                            <AdminOrders />
                        </ProtectedRoute>
                    }
                />
                
            </Routes>

            <Footer />
        </>
    );
}

export default App;