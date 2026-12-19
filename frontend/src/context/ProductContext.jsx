import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

const ProductContext = createContext();

export function ProductProvider({ children }) {

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(null);

    useEffect(() => {

        const controller = new AbortController();

        fetch("http://localhost:8080/api/products", {
            signal: controller.signal
        })
            .then(response => {

                if (!response.ok) {
                    throw new Error("Failed to load products");
                }

                return response.json();
            })
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(error => {

                if (error.name !== "AbortError") {
                    setError(error.message);
                    setLoading(false);
                }

            });

        return () => controller.abort();

    }, []);

    return (
        <ProductContext.Provider value={{
            products,
            loading,
            error
        }}>
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    return useContext(ProductContext);
}