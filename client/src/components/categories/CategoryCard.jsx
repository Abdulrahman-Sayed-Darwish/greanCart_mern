import { useNavigate } from "react-router-dom";

const CategoryCard = ({ text, path, image, bgColor }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/products/${path.toLowerCase()}`)}
      style={{ backgroundColor: bgColor }}
      className="flex flex-col items-center justify-center p-4 rounded-xl cursor-pointer hover:scale-105 transition-transform duration-200 shadow-sm"
    >
      <img src={image} alt={text} className="w-20 h-20 object-contain mb-3" />
      <p className="text-sm font-medium text-gray-800 text-center">{text}</p>
    </div>
  );
};

export default CategoryCard;
