import type {Dish, Chef,Testimonial} from "../types/index"
export const mockDishes: Dish[] = [
  {
    id: '1',
    name: 'Pasta',
    rating: 5,
    description: 'Pasta is a type of food typically made from an unsweetened dough.',
    price: 35.00,
  },
  {
    id: '2',
    name: 'French Fries',
    rating: 5,
    description: 'Pasta is a type of food typically made from an unsweetened dough.',
    price: 55.00,
  },
  {
    id: '3',
    name: 'Chicken Shawarma',
    rating: 5,
    description: 'Pasta is a type of food typically made from an unsweetened dough.',
    price: 35.00,
  },
  {
    id: '4',
    name: 'Fish Curry',
    rating: 5,
    description: 'Pasta is a type of food typically made from an unsweetened dough.',
    price: 35.00,
  },
];

export const mockChefs: Chef[] = [
  { id: '1', name: 'Savannah Nguyen' },
  { id: '2', name: 'Esther Howard' },
  { id: '3', name: 'Marvin McKinney' },
  { id: '4', name: 'Albert Flores' },
];

export const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    text: '"This place is great! Atmosphere is chill and cool but the staff is also really friendly. They know what they\'re doing and what they\'re talking about, and you can tell making the customers happy is their main priority."',
    author: 'Savannah Nguyen',
  },
  {
    id: '2',
    text: '"This place is great! Atmosphere is chill and cool but the staff is also really friendly. They know what they\'re doing and what they\'re talking about, and you can tell making the customers happy is their main priority."',
    author: 'Savannah Nguyen',
  },
  {
    id: '3',
    text: '"This place is great! Atmosphere is chill and cool but the staff is also really friendly. They know what they\'re doing and what they\'re talking about, and you can tell making the customers happy is their main priority."',
    author: 'Savannah Nguyen',
  },
];
