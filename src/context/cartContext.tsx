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

    // NOTE - This useEffect hook is used to fetch product data from an external API when the component mounts. It sends a GET request to the specified URL, converts the response to JSON, and updates the shop state with the fetched data.
    useEffect(() => {
        (async () => {
            const response = await fetch("https://fakestoreapi.com/products");
            const data = (await response.json()) as Product[];
            setShop(data);
        })();
    }, [])

    const addProduct = (id: number) => {

        setUserCart((pervProducts) => {
            const mainProductsInCart = UserCart.find((product) => product.id === id);

            if(mainProductsInCart) {
                return pervProducts.map((product) => {
                    if(product.id === id) {
                        return {...product, count: product.count + 1};
                    } else {
                        return product;
                    }
                });
            }
                else {
                    const mainProductInShop = shop.find((product) => product.id === id) as Product;
                    return [...pervProducts, {...mainProductInShop, count: 1}];
                }
            return [];
        }); 
    };

    // NOTE - This function is used to remove a product from the cart based on its ID. It filters the UserCart state to exclude the product with the specified ID, effectively removing it from the cart.
    const removeProduct = (id: number)  => {
        setUserCart(prevCart => prevCart.filter(item => item.id !== id));
    }
    // NOTE - This function is used to remove all products from the cart. It sets the UserCart state to an empty array, effectively clearing the cart.
    const removeAllProducts = ()  => setUserCart([])    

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