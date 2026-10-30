import { assets, features } from "../assets/assets";

const BottomBanner = () => {
  return (
    <div className="relative mt-24 overflow-hidden rounded-xl">
      {/* Background Images for Desktop & Mobile */}
      <img
        src={assets.bottom_banner_image}
        alt="banner"
        className="w-full hidden md:block object-cover"
      />
      <img
        src={assets.bottom_banner_image_sm}
        alt="banner"
        className="w-full md:hidden object-cover"
      />

      {/* Content Container*/}
      <div className="absolute inset-0 flex flex-col justify-center items-end px-6 md:px-16 lg:px-24 text-right">
        {/* Section Title */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Why We Are the Best?
        </h2>

        <div className="flex flex-col gap-4 max-w-md w-full">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center justify-end gap-4 bg-white/90 backdrop-blur-sm p-3.5 rounded-lg shadow-sm"
            >
              <div className="text-right">
                <h3 className="font-semibold text-gray-800 text-base">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                  {feature.description}
                </p>
              </div>
              <img
                src={feature.icon}
                alt={feature.title}
                className="w-9 h-9 object-contain flex-shrink-0"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BottomBanner;
