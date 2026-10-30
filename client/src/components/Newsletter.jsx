import React from "react";

const Newsletter = () => {
  return (
    <section className="flex flex-col items-center justify-center my-20 px-4">
      <div className="flex flex-col items-center text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 max-w-2xl leading-tight">
          Subscribe to our{" "}
          <span className="text-primary underline decoration-primary/30 underline-offset-8">
            newsletter
          </span>
        </h2>
        <p className="text-gray-500 max-w-md mt-3 text-sm sm:text-base">
          A visual collection of our most recent works - each piece crafted with
          intention, emotion, and style.
        </p>
      </div>

      <div className="flex items-center justify-between mt-8 border border-gray-300 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary bg-white text-sm rounded-full h-14 max-w-xl w-full shadow-sm overflow-hidden px-2 transition-all">
        <input
          className="bg-transparent outline-none px-4 h-full flex-1 placeholder:text-gray-400 text-gray-800"
          placeholder="Enter your email address"
          type="email"
        />
        <button className="bg-primary hover:bg-primary-dull active:scale-95 transition text-white rounded-full h-10 px-8 flex items-center justify-center font-medium cursor-pointer">
          Subscribe
        </button>
      </div>
    </section>
  );
};

export default Newsletter;
