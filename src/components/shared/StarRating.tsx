export const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={i < rating ? 'text-[#FF9D00]' : 'text-gray-300'}>
          ★
        </span>
      ))}
    </div>
  );
};