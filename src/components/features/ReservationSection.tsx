import { Button } from "../shared/Button";
import { SectionTitle } from "../shared/SectionTitle";

export const ReservationSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionTitle className="mb-6">
              Do You Have Any Dinner<br />Plan Today? Reserve<br />Your Table
            </SectionTitle>
            <p className="text-gray-600 text-lg mb-8">
              Make online reservations, read restaurant reviews from diners, and earn points towards free meals. OpenTable is a real-time online reservation network.
            </p>
            <Button size="lg">Make Reservation</Button>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-orange-100 to-orange-50 rounded-full flex items-center justify-center shadow-2xl">
              <div className="w-4/5 aspect-square bg-gray-800 rounded-full flex items-center justify-center text-white text-6xl">
                🍲
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};