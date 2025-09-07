import React from "react";

const CartContext = React.createContext();


export const CartProvider = ({ children }) => {
    const [cart, setCart] = React.useState([]);

    const addToCart = (product) => {
        setCart([...cart, product]);
    };
    const handleRemoveCart = (id) =>{
        const updateCart = cart.filter((_,i)=> i !== id);
        setCart(updateCart);
    }


    return (
        <CartContext.Provider value={{ cart, addToCart,handleRemoveCart}}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => React.useContext(CartContext);
