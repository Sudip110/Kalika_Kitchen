import { useAppContext } from "../../hooks/useAppContext";
import { SectionTitle } from "../shared/SectionTitle";
import { DishCard } from "./DishCard";

export const MenuSection: React.FC = () => {
  const { dishes, selectedCategory, setSelectedCategory } = useAppContext();
  const categories = ['Special Meals', 'Mexican', 'Italian', 'Japanese', 'Drinks', 'Juice Menu'];

  return (
    <section className="py-16 md:py-24 bg-[#FFF8E7]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <SectionTitle className="mb-6">Our Regular Menu Pack</SectionTitle>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-[#FF9D00] text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {dishes.map((dish:any) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {dishes.map((dish:any) => (
            <DishCard key={`second-${dish.id}`} dish={dish} />
          ))}
        </div>
      </div>
    </section>
  );
};