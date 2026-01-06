import { useAppContext } from "../../hooks/useAppContext";
import { SectionTitle } from "../shared/SectionTitle";
import { ArrowButton } from "../utility/ArrowButton";
import { NavigationDots } from "../utility/NavigationDots";
import { DishCard } from "./DishCard";

export const PopularDishesSection: React.FC = () => {
  const { dishes } = useAppContext();

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <SectionTitle>Popular Dishes</SectionTitle>
          <div className="hidden md:flex gap-3">
            <ArrowButton direction="left" />
            <ArrowButton direction="right" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {dishes.map((dish:any) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <NavigationDots total={4} active={0} />
        </div>
      </div>
    </section>
  );
};
