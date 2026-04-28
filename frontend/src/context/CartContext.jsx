import React, { createContext, useContext, useReducer } from "react";
import { DAILY_LIMIT } from "../data/products";

const CartContext = createContext(null);

const initialState = {
  items:      [],
  dailyUsed:  2150,
  dailyLimit: DAILY_LIMIT, // kişiselleştirilebilir (diyagramdan: users.dailyLimit)
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find((i) => i.id === action.product.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.product.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.product, quantity: 1 }] };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    case "UPDATE_QTY":
      return {
        ...state,
        items: state.items
          .map((i) => (i.id === action.id ? { ...i, quantity: action.qty } : i))
          .filter((i) => i.quantity > 0),
      };
    case "CLEAR_CART":
      return { ...state, items: [] };
    case "SET_DAILY":
      return { ...state, dailyUsed: action.value };
    case "SET_LIMIT":  // yeni: kullanıcı kendi limitini ayarlayabilir
      return { ...state, dailyLimit: Math.max(100, action.value) };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const cartTotal    = state.items.reduce((sum, i) => sum + i.waterLiters * i.quantity, 0);
  const totalUsage   = state.dailyUsed + cartTotal;
  const usagePercent = Math.min((totalUsage / state.dailyLimit) * 100, 150);

  const getStatus = () => {
    if (usagePercent <= 70)  return "safe";
    if (usagePercent <= 100) return "warn";
    return "danger";
  };

  const getSuggestions = () =>
    state.items
      .filter((i) => i.risk === "high" && i.alt)
      .map((i) => ({
        from:   i.name,
        to:     i.alt,
        saving: Math.round(i.waterLiters * i.quantity * 0.6),
      }));

  return (
    <CartContext.Provider
      value={{
        items:        state.items,
        dailyUsed:    state.dailyUsed,
        dailyLimit:   state.dailyLimit,
        cartTotal,
        totalUsage,
        usagePercent,
        status:       getStatus(),
        suggestions:  getSuggestions(),
        itemCount:    state.items.reduce((s, i) => s + i.quantity, 0),
        dispatch,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
};
