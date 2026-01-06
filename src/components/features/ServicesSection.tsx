import { Button } from "../shared/Button";
import { SectionTitle } from "../shared/SectionTitle";

export const ServicesSection: React.FC = () => {
  const services = [
    { icon: '📦', title: 'Online Order', description: '' },
    { icon: '📅', title: 'Pre-Reservation', description: '' },
    { icon: '🏪', title: '24/7 Service', description: '' },
    { icon: '🍱', title: 'Organised Foodie Place', description: '' },
    { icon: '🧹', title: 'Clean Kitchen', description: '' },
    { icon: '👨‍🍳', title: 'Super Chefs', description: '' },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square bg-white rounded-full shadow-2xl flex items-center justify-center text-8xl">
              👨‍🍳
            </div>
          </div>

          <div>
            <SectionTitle className="mb-6">
              We Are More Than<br />Multiple Service
            </SectionTitle>
            <p className="text-gray-600 text-lg mb-8">
              This is a type of restaurant which typically serves food and drinks, in addition to light refreshments such as baked goods or snacks. The term comes from the much word meaning food.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="text-2xl">{service.icon}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{service.title}</h4>
                  </div>
                </div>
              ))}
            </div>

            <Button size="lg">About Us</Button>
          </div>
        </div>
      </div>
    </section>
  );
};