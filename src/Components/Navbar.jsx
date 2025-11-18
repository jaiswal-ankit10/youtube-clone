import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ setSidebar }) => {
  return (
    <nav className="bg-white fixed top-0 left-0 right-0 z-10 flex w-full justify-between items-center pl-6 pr-15 py-3 shadow-2xl ">
      <div className="flex items-center gap-4">
        <img
          src="./menu.png"
          alt=""
          width={25}
          onClick={() => setSidebar((prev) => !prev)}
          className="cursor-pointer"
        />

        <Link to={"/"}>
          <img src="./logo.png" alt="" width={150} className="cursor-pointer" />
        </Link>
      </div>
      <div className="flex items-center gap-70 bg-white border border-gray-300 px-3 py-1 justify-between rounded-2xl">
        <input
          type="text"
          placeholder="search"
          className="border-none outline-0 "
        />
        <img src="./search.png" alt="" width={15} className="cursor-pointer" />
      </div>
      <div className="flex items-center gap-6">
        <img src="./upload.png" alt="" width={30} className="cursor-pointer" />
        <img src="./more.png" alt="" width={30} className="cursor-pointer" />
        <img
          src="./notification.png"
          alt=""
          width={30}
          className="cursor-pointer"
        />
        <img
          src="./jack.png"
          alt=""
          width={40}
          className="rounded-full cursor-pointer"
        />
      </div>
    </nav>
  );
};

export default Navbar;
