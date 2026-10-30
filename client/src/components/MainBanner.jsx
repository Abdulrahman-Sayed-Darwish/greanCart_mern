import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const MainBanner = () => {
  return (
    <div className="relative overflow-hidden rounded-xl">
      {/* Background Images for Desktop & Mobile */}
      <img
        src={assets.main_banner_bg}
        alt="main-banner"
        className="w-full hidden md:block object-cover"
      />
      <img
        src={assets.main_banner_bg_sm}
        alt="main-banner"
        className="w-full md:hidden object-cover"
      />

      {/* Content Container Over The Image */}
      <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-16 lg:px-24">
        {/* Banner Heading */}
        <div className="max-w-xl mb-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900  leading-tight">
            Freshness You Can Trust, Savings You Will Love!
          </h1>
        </div>

        {/* Buttons Container */}
        <div className="flex items-center gap-4">
          {/* Shop Now Button */}
          <Link
            to={"/products"}
            className="group flex items-center gap-2 px-7 md:px-9 py-3 bg-primary hover:bg-primary-dull transition rounded-full text-white font-medium cursor-pointer shadow-md"
          >
            Shop Now
            <img
              src={assets.white_arrow_icon}
              alt="arrow"
              className="transition group-hover:translate-x-1"
            />
          </Link>

          {/* Explore Deals Button (Visible on medium screens and up) */}
          <Link
            to={"/products"}
            className="group hidden items-center md:flex gap-2 px-9 py-3 bg-white/80 backdrop-blur-sm hover:bg-white transition text-gray-800 font-medium rounded-full cursor-pointer shadow-sm"
          >
            Explore deals
            <img
              src={assets.black_arrow_icon}
              alt="arrow"
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainBanner;
