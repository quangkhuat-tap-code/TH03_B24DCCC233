import React, { createContext, useReducer, ReactNode, useEffect } from "react";
import { Product, Action, productReducer } from "./productReducer";
import { initialProducts } from "../data/initialProducts";

type ContextType = {
  products: Product[];
  dispatch: React.Dispatch<Action>;
};

export const ProductContext = createContext<ContextType>({
  products: [],
  dispatch: () => {}
});

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, dispatch] = useReducer(productReducer, initialProducts);

  useEffect(() => {
    const stored = localStorage.getItem("products");
    if (stored) dispatch({ type: 'init', payload: JSON.parse(stored) });
  }, []);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  return (
    <ProductContext.Provider value={{ products, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};
