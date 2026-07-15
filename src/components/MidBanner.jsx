import React from "react";
import banner from "../assets/midbanner.jpg";
import { Link} from "react-router-dom";

const MidBanner = () => {
  return (
    <section className="bg-gray-100 py-12 md:py-20 px-4">
      <div
        className="relative max-w-7xl mx-auto overflow-hidden rounded-3xl bg-cover bg-center"
        style={{
          backgroundImage: `url(${banner})`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30"></div>

        {/* Content */}
        <div className="relative z-10 flex items-center min-h-[450px] md:min-h-[550px] px-6 md:px-16">

          <div className="max-w-2xl text-white">

            <span className="inline-block bg-red-600 px-4 py-1 rounded-full text-sm font-semibold mb-5">
              🔥 Summer Sale 2026
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Next-Gen Electronics at Your Fingertips
            </h1>

            <p className="mt-6 text-gray-200 text-base sm:text-lg md:text-xl leading-8">
              Discover premium smartphones, laptops, gaming gear,
              accessories and smart home devices with exclusive discounts,
              fast delivery and trusted quality.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <Link to="/products" className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-semibold transition duration-300">
                Shop Now
              </Link>

              <button className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-lg font-semibold transition duration-300">
                Explore Deals
              </button>

            </div>

            {/* Stats */}

            <div className="flex flex-wrap gap-8 mt-10">

              <div>
                <h2 className="text-3xl font-bold">50K+</h2>
                <p className="text-gray-300">Happy Customers</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold">500+</h2>
                <p className="text-gray-300">Products</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold">24/7</h2>
                <p className="text-gray-300">Customer Support</p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default MidBanner;