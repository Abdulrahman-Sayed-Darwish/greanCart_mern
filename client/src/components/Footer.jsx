import React from "react";
import { assets, footerLinks } from "../assets/assets"; // استبدلناه باللوجو المحلي

const Footer = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 bg-white border-t border-gray-200 mt-20">
      <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-12 border-b border-gray-500/30 text-gray-500">
        <div>
          {/* استخدام اللوجو المحلي للمشروع */}
          <img className="w-32 md:w-36" src={assets.logo} alt="Logo" />
          <p className="max-w-[410px] mt-6 text-sm text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rerum unde
            quaerat eveniet cumque accusamus atque qui error quo enim fugiat?
          </p>
        </div>

        <div className="flex flex-wrap justify-between w-full md:w-[50%] gap-5">
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">
                {section.title}
              </h3>
              <ul className="text-sm space-y-2">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.url}
                      className="hover:text-primary transition-colors"
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p className="py-4 text-center text-sm md:text-base text-gray-500/80">
        Copyright {new Date().getFullYear()} © Store. All Right Reserved.
      </p>
    </div>
  );
};

export default Footer;
