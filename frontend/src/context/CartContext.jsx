import {
    createContext,
    useState,
    useContext,
    useEffect
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

    const [bag, setBag] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("bag")) || {};
        } catch {
            return {};
        }
    });

    useEffect(() => {
        localStorage.setItem("bag", JSON.stringify(bag));
    }, [bag]);

    function addToBag(product) {
        setBag(previousBag => ({
            ...previousBag,
            [product.id]: (previousBag[product.id] || 0) + 1
        }));
    }

    function removeFromBag(productId) {
        setBag(previousBag => {
            const updatedBag = { ...previousBag };
            delete updatedBag[productId];
            return updatedBag;
        });
    }

    function updateQuantity(productId, quantity) {

        if (quantity <= 0) {
            removeFromBag(productId);
            return;
        }

        setBag(previousBag => ({
            ...previousBag,
            [productId]: quantity
        }));
    }

    function clearBag() {
    setBag({});
    }

    const bagCount = Object.values(bag)
        .reduce((total, quantity) => total + quantity, 0);

    return (
        <CartContext.Provider value={{
            bag,
            bagCount,
            addToBag,
            removeFromBag,
            updateQuantity,
            clearBag
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}