import { useAppContext } from "../../hooks/useAppContext";
import { SectionTitle } from "../shared/SectionTitle";
import { ArrowButton } from "../utility/ArrowButton";
import { NavigationDots } from "../utility/NavigationDots";

export const ChefSection: React.FC = () => {
  const { chefs } = useAppContext();

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <SectionTitle >Meet Our Chefs</SectionTitle>
          <div className="hidden md:flex gap-3">
            <ArrowButton direction="left" />
            <ArrowButton direction="right" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {chefs.map((chef:any) => (
            <div key={chef.id} className="text-center group cursor-pointer">
              <div className="aspect-square bg-gray-100 rounded-2xl mb-4 overflow-hidden flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300">
                👨‍🍳
              </div>
              <h4 className="font-semibold text-gray-900">{chef.name}</h4>
            </div>
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <NavigationDots total={4} active={0} />
        </div>
      </div>
    </section>
  );
};
