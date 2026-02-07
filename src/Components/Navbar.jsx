import React from 'react';
import { IoMenu, IoSearch } from "react-icons/io5";
import { MdOutlineShoppingCart } from 'react-icons/md';
import { NavLink } from 'react-router';


const Navbar = () => {
    const links = (
    <>
    <li>
        <NavLink>

        </NavLink>
    </li>
    <li>
        <NavLink>
            On Sale
        </NavLink>
    </li>
    <li>
        <NavLink>
            New Arrivals
        </NavLink>
    </li>
    <li>
        <NavLink>
            Brands
        </NavLink>
    </li>
    </>
)
    return (
        <div className="bg-base-100 shadow-sm">
            <div className="navbar max-w-7xl mx-auto ">
                <div className="">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn-ghost lg:hidden">
                            <IoMenu className="text-2xl" />
                        </div>
                        <ul tabIndex="-1" className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                </div>
                <div className="flex justify-between w-full">
                    <div className="flex justify-center items-center">
                        <a className="btn-ghost text-2xl font-bold cursor-pointer ml-2">ZYRA.CO</a>
                        <div className="hidden lg:flex">
                            <ul className="menu menu-horizontal px-1">{links}</ul>
                        </div>
                    </div>
                    <div className="flex justify-center items-center">
                        <label className="input input-bordered rounded-full w-122 flex items-center gap-2">
                            <IoSearch className="text-2xl text-gray-400" />
                            <input type="search" required placeholder="Search for products" />
                        </label>
                        <MdOutlineShoppingCart className="text-2xl cursor-pointer ml-2" />

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;