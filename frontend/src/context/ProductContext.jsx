import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback
} from "react";

const ProductContext = createContext();

export function ProductProvider({ children }) {

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(null);

    const refreshProducts = useCallback(
        async ({ signal, initial = false } = {}) => {

            try {

                const response = await fetch(
                    "http://localhost:8080/api/products",
                    { signal }
                );

                if (!response.ok) {
                    throw new Error("Failed to load products");
                }

                const data = await response.json();

                if (signal?.aborted) {
                    return false;
                }

                setProducts(data);
                setError(null);

                return true;

            } catch (error) {

                if (error.name !== "AbortError" && initial) {
                    setError(error.message);
                }

                return false;

            } finally {

                if (initial && !signal?.aborted) {
                    setLoading(false);
                }
            }
        },
        []
    );

    useEffect(() => {

        const controller = new AbortController();

        refreshProducts({
            signal: controller.signal,
            initial: true
        });

        return () => controller.abort();

    }, [refreshProducts]);

    return (

        <ProductContext.Provider value={{
            products,
            loading,
            error,
            refreshProducts
        }}>

            {children}

        </ProductContext.Provider>
    );
}

export function useProducts() {
    return useContext(ProductContext);
}