export const NavigationDots: React.FC<{ total: number; active: number }> = ({ total, active }) => {
  return (
    <div className="flex gap-2 justify-center">
      {[...Array(total)].map((_, i) => (
        <div
          key={i}
          className={`w-2 h-2 rounded-full ${i === active ? 'bg-[#FF9D00]' : 'bg-gray-300'}`}
        />
      ))}
    </div>
  );
};