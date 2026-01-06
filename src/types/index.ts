

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export interface Dish {
  id: string;
  name: string;
  rating: number;
  description: string;
  price: number;
  image?: string;
}

export interface Chef {
  id: string;
  name: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
  image?: string;
}

export interface AppContextType {
  dishes: Dish[];
  chefs: Chef[];
  testimonials: Testimonial[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}