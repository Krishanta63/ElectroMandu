import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMapPin, FiMenu } from "react-icons/fi";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaOpencart } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import { GiCrossedBones } from "react-icons/gi";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";

import { useCart } from "../context/CartContext";

const Navbar = ({
  location,
  setlocation,
  openDropdown,
  setopenDropdown,
  getlocation,
}) => {
  const { cartItem } = useCart();

  const [mobileMenu, setMobileMenu] = useState(false);

  const toggleDropdown = () => {
    setopenDropdown(!openDropdown);
  };

  const navLinks = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Products",
      path: "/products",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Contact",
      path: "/contact",
    },
    {
      name: "Cart",
      path: "/cart",
    },
  ];

  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex h-16 items-center justify-between">
            {/* Logo + Location */}

            <div className="flex items-center gap-6">
              <Link
                to="/"
                className="text-2xl font-bold text-red-500 whitespace-nowrap"
              >
                ElectroMandu
              </Link>

              {/* Location */}

              <div className="hidden md:flex items-center gap-1 relative">
                <FiMapPin className="text-red-500" />

                <span className="text-gray-700 text-sm">
                  {location?.country || "Add Address"}
                </span>

                <button onClick={toggleDropdown}>
                  <MdKeyboardArrowDown className="text-xl" />
                </button>

                {openDropdown && (
                  <div className="absolute top-12 left-0 w-72 rounded-lg bg-white shadow-xl border p-5">
                    <div className="flex justify-between mb-5">
                      <h2 className="font-semibold text-lg">
                        Change Location
                      </h2>

                      <GiCrossedBones
                        className="cursor-pointer"
                        onClick={toggleDropdown}
                      />
                    </div>

                    <button
                      onClick={getlocation}
                      className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
                    >
                      Find my location
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Desktop Menu */}

            <div className="hidden lg:flex items-center gap-8">
              <ul className="flex items-center gap-8 font-medium">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      isActive
                        ? "text-red-500 border-b-2 border-red-500 pb-1"
                        : "hover:text-red-500 transition"
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </ul>

              {/* Cart */}

              <Link to="/cart" className="relative">
                <FaOpencart className="text-3xl" />

                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {cartItem.length}
                </span>
              </Link>

              {/* Auth */}

              <SignedOut>
                <SignInButton mode="modal">
                  <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg">
                    Login
                  </button>
                </SignInButton>
              </SignedOut>

              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>

            {/* Mobile Menu Button */}

            <button
              className="lg:hidden text-3xl"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? <IoClose /> : <FiMenu />}
            </button>
          </div>

          {/* Mobile Menu */}

          {mobileMenu && (
            <div className="lg:hidden py-5 border-t">
              {/* Location */}

              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <FiMapPin className="text-red-500" />

                  <span>{location?.country || "Add Address"}</span>
                </div>

                <button onClick={toggleDropdown}>
                  <MdKeyboardArrowDown />
                </button>
              </div>

              {openDropdown && (
                <div className="mb-5 rounded-lg border p-4">
                  <button
                    onClick={getlocation}
                    className="bg-red-500 text-white w-full py-2 rounded-lg"
                  >
                    Find my location
                  </button>
                </div>
              )}

              <ul className="flex flex-col gap-4">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenu(false)}
                    className={({ isActive }) =>
                      isActive
                        ? "text-red-500 font-semibold"
                        : "text-gray-700"
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </ul>

              <div className="flex items-center justify-between mt-6">
                <Link
                  to="/cart"
                  className="relative"
                  onClick={() => setMobileMenu(false)}
                >
                  <FaOpencart className="text-3xl" />

                  <span className="absolute -top-2 -right-2 bg-red-500 rounded-full text-white w-5 h-5 flex items-center justify-center text-xs">
                    {cartItem.length}
                  </span>
                </Link>

                <SignedOut>
                  <SignInButton mode="modal">
                    <button className="bg-red-500 text-white px-5 py-2 rounded-lg">
                      Login
                    </button>
                  </SignInButton>
                </SignedOut>

                <SignedIn>
                  <UserButton />
                </SignedIn>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;