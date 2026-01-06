export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#FF9D00] rounded-full flex items-center justify-center text-white font-bold">
                🍔
              </div>
              <span className="text-xl font-bold">Bites</span>
            </div>
            <p className="text-gray-400 text-sm">
              Delicious food delivered to your doorstep.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-[#FF9D00] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#FF9D00] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[#FF9D00] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-[#FF9D00] transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-[#FF9D00] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#FF9D00] transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#FF9D00] transition-colors">
                f
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#FF9D00] transition-colors">
                t
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#FF9D00] transition-colors">
                in
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2025 Bites. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
