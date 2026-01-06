import { useAppContext } from "../../hooks/useAppContext";
import { SectionTitle } from "../shared/SectionTitle";
import { ArrowButton } from "../utility/ArrowButton";
import { NavigationDots } from "../utility/NavigationDots";

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = useAppContext();

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <SectionTitle >What Our Customer Says?</SectionTitle>
          <div className="hidden md:flex gap-3">
            <ArrowButton direction="left" />
            <ArrowButton direction="right" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial:any) => (
            <div key={testimonial.id} className="bg-white rounded-2xl shadow-lg p-8">
              <p className="text-gray-600 mb-6">{testimonial.text}</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                  👤
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.author}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <NavigationDots total={3} active={0} />
        </div>
      </div>
    </section>
  );
};
