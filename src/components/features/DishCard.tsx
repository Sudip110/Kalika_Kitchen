import type { Dish } from "../../types";
import { Button } from "../shared/Button";
import { StarRating } from "../shared/StarRating";

export const DishCard: React.FC<{ dish: Dish }> = ({ dish }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="aspect-square bg-gray-100 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
        🍽️
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{dish.name}</h3>
        <div className="mb-3">
          <StarRating rating={dish.rating} />
        </div>
        <p className="text-gray-600 text-sm mb-4">{dish.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">${dish.price.toFixed(2)}</span>
          <Button size="sm">Add to Cart</Button>
        </div>
      </div>
    </div>
  );
};
