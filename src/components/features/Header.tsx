import { Button } from "../shared/Button";
export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FF9D00] rounded-full flex items-center justify-center text-white font-bold">
            🍔
          </div>
          <span className="text-xl font-bold">Bites</span>
        </div>
        
        <nav className="hidden lg:flex items-center gap-8">
          <a href="#about" className="text-gray-700 hover:text-[#FF9D00] transition-colors">About Us</a>
          <a href="#menu" className="text-gray-700 hover:text-[#FF9D00] transition-colors">Menu</a>
          <a href="#reviews" className="text-gray-700 hover:text-[#FF9D00] transition-colors">Reviews</a>
          <a href="#blog" className="text-gray-700 hover:text-[#FF9D00] transition-colors">Blog</a>
          <a href="#contacts" className="text-gray-700 hover:text-[#FF9D00] transition-colors">Contacts</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#FF9D00] transition-colors">
            🛒
          </button>
          <Button size="sm" className="hidden md:block">Reserve Table</Button>
          <button className="lg:hidden w-10 h-10 flex items-center justify-center">
            <div className="w-6 flex flex-col gap-1">
              <div className="h-0.5 bg-gray-800"></div>
              <div className="h-0.5 bg-gray-800"></div>
              <div className="h-0.5 bg-gray-800"></div>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};