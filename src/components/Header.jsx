
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = (insideHome) => {
    const userWishlist=useSelector(state=>state.wishlistReducer)

  return (
    <nav className="flex items-center justify-between bg-blue-400 fixed w-full p-5 text-white shadow-md">
      {/* Logo / Brand */}
      <div className="flex items-center gap-6">
        <i className="fa-solid fa-truck-fast text-xl"></i>
        <Link to="/" className="font-bold text-lg">
          Daily Cart
        </Link>
      </div>

      {/* Search Bar */}
      <div className="flex-1 mx-5 ">
       {insideHome && <li className="list-none inline-block px-5"> <input
          type="text"
          style={{ width: "300px" }}
          className="rounded border p-2 text-black w-full max-w-md"
          placeholder="Search product name"
        /></li>}
      </div>

      {/* Right Side Icons */}
      <ul className="flex items-center gap-6">
        <li className="list-none">
          <Link to={"/wishlist"} className="flex items-center gap-1">
            <i className="fa-solid fa-heart text-red-700"></i>
            Wishlist
            <span className="bg-black text-white rounded px-2 py-0.5 text-sm ml-1">
              {userWishlist?.length}
            </span>
          </Link>
        </li>

        <li className="list-none">
          <Link to={"/cart"} className="flex items-center gap-1">
            <i className="fa-solid fa-cart-shopping text-yellow-300"></i>
            Cart
            <span className="bg-black text-white rounded px-2 py-0.5 text-sm ml-1">
              20
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Header;
