import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const getLocalCart = () => JSON.parse(localStorage.getItem('amazonCart')) || [];

const initialState = { items: getLocalCart(), loading: false };

function cartReducer(state, action) {
  let newItems;
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = state.items.find(i => i._id === action.payload._id);
      if (exists) {
        newItems = state.items.map(i => i._id === action.payload._id ? { ...i, quantity: i.quantity + (action.payload.quantity || 1) } : i);
      } else {
        newItems = [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }];
      }
      localStorage.setItem('amazonCart', JSON.stringify(newItems));
      return { ...state, items: newItems };
    }
    case 'REMOVE_ITEM':
      newItems = state.items.filter(i => i._id !== action.payload);
      localStorage.setItem('amazonCart', JSON.stringify(newItems));
      return { ...state, items: newItems };
    case 'UPDATE_QTY':
      newItems = state.items.map(i => i._id === action.payload.id ? { ...i, quantity: action.payload.quantity } : i);
      localStorage.setItem('amazonCart', JSON.stringify(newItems));
      return { ...state, items: newItems };
    case 'CLEAR_CART':
      localStorage.removeItem('amazonCart');
      return { ...state, items: [] };
    case 'SET_CART':
      localStorage.setItem('amazonCart', JSON.stringify(action.payload));
      return { ...state, items: action.payload };
    default: return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = (product, quantity = 1) => dispatch({ type: 'ADD_ITEM', payload: { ...product, quantity } });
  const removeFromCart = (id) => dispatch({ type: 'REMOVE_ITEM', payload: id });
  const updateQuantity = (id, quantity) => dispatch({ type: 'UPDATE_QTY', payload: { id, quantity } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const cartTotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const cartCount = state.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ ...state, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
