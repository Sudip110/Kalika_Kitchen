export const ArrowButton: React.FC<{ direction: 'left' | 'right'; onClick?: () => void }> = ({ direction, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-[#FF9D00] hover:bg-[#FF9D00] hover:text-white transition-all duration-300 flex items-center justify-center"
    >
      {direction === 'left' ? '←' : '→'}
    </button>
  );
};