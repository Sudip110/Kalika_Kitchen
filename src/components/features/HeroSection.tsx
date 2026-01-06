import { Button } from "../shared/Button";

export const HeroSection: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-6">
              <div className="inline-block bg-white rounded-lg p-3 mb-4">
                🍽️
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              We Serve The Test<br />You Love 😋
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-lg">
              This is a type of restaurant which typically serves food and drinks, in addition to light refreshments such as baked goods or snacks. The term comes from the much word meaning food.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg">Explore Food</Button>
              <Button variant="secondary" size="lg">
                🔍 Search
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative bg-white rounded-full p-8 shadow-2xl">
              <div className="w-full aspect-square bg-gray-200 rounded-full flex items-center justify-center text-6xl">
                🍽️
              </div>
            </div>
            
            <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-white rounded-2xl shadow-lg p-4 space-y-3">
              <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                <div className="w-10 h-10 bg-[#FF9D00] rounded-full flex items-center justify-center text-white">
                  🍕
                </div>
                <span className="font-medium">Dishes</span>
              </div>
              <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                <div className="w-10 h-10 bg-[#FF9D00] rounded-full flex items-center justify-center text-white">
                  🍰
                </div>
                <span className="font-medium">Dessert</span>
              </div>
              <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white">
                  🥤
                </div>
                <span className="font-medium">Drinks</span>
              </div>
              <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                <div className="w-10 h-10 bg-[#4CAF50] rounded-full flex items-center justify-center text-white">
                  🍽️
                </div>
                <span className="font-medium">Platter</span>
              </div>
              <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                <div className="w-10 h-10 bg-[#FF9D00] rounded-full flex items-center justify-center text-white">
                  🍿
                </div>
                <span className="font-medium">Snacks</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
