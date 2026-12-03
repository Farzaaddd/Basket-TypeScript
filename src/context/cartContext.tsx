import { createContext, useEffect, useState } from "react";
import { Product } from "./Products.types";

type CartContextProviderProps = {
  children: React.ReactNode;
};

type CartContextType = {
    UserCart: Product[];
    addProduct: (id: number) => void;
    removeProduct: (id: number) => void;
    removeAllProducts: () => void;
    shop: Product[];

}

export const CartContext = createContext({} as CartContextType);

const CartContextProvider = ({children} : CartContextProviderProps) => {
    const [UserCart, setUserCart] = useState<Product[]>([]);
    const [shop, setShop] = useState<Product[]>([]);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => setShop(data)
        )
    }, [])

    const addProduct = (id: number) => {}
    const removeProduct = (id: number)  => {}
    const removeAllProducts = ()  => {}    

    return (
        <CartContext.Provider value={{
            addProduct,
            removeProduct,
            removeAllProducts,
            shop,
            UserCart
        }}>
            {children}
        </CartContext.Provider>
    )
}

export default CartContextProvider;