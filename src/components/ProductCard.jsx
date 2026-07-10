import React from "react";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const Navigate = useNavigate();
  const { addToCart, cartItem } = useCart();
  console.log(cartItem);

  return (
    <div className="group border border-gray-200 rounded-2xl bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <div
        onClick={() => Navigate(`/products/${product.id}`)}
        className="bg-gray-100 cursor-pointer overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.title}
          className="aspect-square w-full object-contain p-5 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col h-[170px]">
        <h2 className="line-clamp-2 text-gray-800 font-semibold text-base">
          {product.title}
        </h2>

        <div className="mt-auto">
          <p className="text-2xl font-bold text-red-500 mb-4">
            ${product.price}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-red-500 py-3 text-white font-medium transition hover:bg-red-600 active:scale-95"
          >
            <IoCartOutline size={20} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
