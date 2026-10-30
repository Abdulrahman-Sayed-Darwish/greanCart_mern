import { categories } from "../../assets/assets";
import CategoryCard from "./CategoryCard";

const Categories = () => {
  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Categories</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5">
        {categories.map((item, index) => (
          <CategoryCard
            key={index}
            text={item.text}
            path={item.path}
            image={item.image}
            bgColor={item.bgColor}
          />
        ))}
      </div>
    </div>
  );
};

export default Categories;
