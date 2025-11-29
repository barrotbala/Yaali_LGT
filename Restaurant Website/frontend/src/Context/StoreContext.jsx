// src/Context/StoreContext.jsx
import { createContext, useState } from "react";
import { food_list as staticFoodList, menu_list } from "../assets/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  // use the static food list from assets (no backend)
  const [food_list] = useState(staticFoodList);

  // cart, token, orders all stay on frontend using localStorage
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : {};
  });

  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : [];
  });

  const currency = "₹";
  const deliveryCharge = 50;

  const saveCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  };

  const addToCart = (itemId) => {
    const updated = {
      ...cartItems,
      [itemId]: (cartItems[itemId] || 0) + 1,
    };
    saveCart(updated);
  };

  const removeFromCart = (itemId) => {
    const current = cartItems[itemId] || 0;
    const updated = { ...cartItems };

    if (current <= 1) {
      delete updated[itemId];
    } else {
      updated[itemId] = current - 1;
    }
    saveCart(updated);
  };

  const clearCart = () => {
    saveCart({});
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const itemId in cartItems) {
      const quantity = cartItems[itemId];
      if (quantity > 0) {
        const itemInfo = food_list.find((product) => product._id === itemId);
        if (itemInfo) {
          totalAmount += itemInfo.price * quantity;
        }
      }
    }
    return totalAmount;
  };

  const placeOrder = (orderData) => {
    const newOrder = {
      id: Date.now().toString(),
      status: "Food Processing",
      ...orderData,
    };
    const updated = [newOrder, ...orders];
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  // sync token with localStorage
  const setTokenAndSave = (value) => {
    setToken(value);
    if (value) {
      localStorage.setItem("token", value);
    } else {
      localStorage.removeItem("token");
    }
  };

  const contextValue = {
    food_list,
    menu_list,
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    getTotalCartAmount,
    token,
    setToken: setTokenAndSave,
    orders,
    placeOrder,
    currency,
    deliveryCharge,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
