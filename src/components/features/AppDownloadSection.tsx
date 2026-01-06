import { SectionTitle } from "../shared/SectionTitle";

export const AppDownloadSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionTitle className="mb-6">
              Never Feel Hungry!<br />Download Our Mobile App<br />Enjoy Delicious Foods
            </SectionTitle >
            <p className="text-gray-600 text-lg mb-8">
              Make online reservations, read restaurant reviews from diners, and earn points towards free meals. OpenTable is a real-time online reservation.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white rounded-xl px-6 py-4 shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
                <div className="text-sm text-gray-600">Get it on</div>
                <div className="font-bold text-xl">App Store</div>
              </div>
              <div className="bg-white rounded-xl px-6 py-4 shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
                <div className="text-sm text-gray-600">Get it on</div>
                <div className="font-bold text-xl">Google Play</div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="w-64 h-[500px] bg-white rounded-[3rem] shadow-2xl p-4 relative">
              <div className="w-full h-full bg-gradient-to-br from-[#FFF8E7] to-white rounded-[2.5rem] flex items-center justify-center text-6xl">
                📱
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
