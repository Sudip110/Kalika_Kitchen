import { useState } from "react";
import type {ReactNode} from "react"
import type { AppContextType } from "../types";
import {AppContext} from "./AppContext"
import {mockDishes, mockChefs,mockTestimonials} from "../data/mockdata"

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedCategory, setSelectedCategory] = useState('Special Meals');

  const value: AppContextType = {
    dishes: mockDishes,
    chefs: mockChefs,
    testimonials: mockTestimonials,
    selectedCategory,
    setSelectedCategory,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};