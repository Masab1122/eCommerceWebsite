import React, { useState } from 'react';
import logo from '../../../public/assets/Meubel House_Logos-05.png';
import shop from '../../../public/assets/ant-design_shopping-cart-outlined.svg';
import heart from '../../../public/assets/akar-icons_heart.svg';
import search from '../../../public/assets/akar-icons_search.svg';
import account from '../../../public/assets/mdi_account-alert-outline.svg';
import { NavLink } from 'react-router-dom';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="bg-zinc-50 py-3 shadow-md">
            <div className="flex items-center justify-between w-[90%] mx-auto">
                {/* Logo Section */}
                <div className="flex items-center gap-3">
                    <img src={logo} alt="Furniro Logo" className="h-10" />
                    <h1 className="font-bold text-[24px] md:text-[34px] text-gray-800">Furniro</h1>
                </div>

                {/* Hamburger Menu Button */}
                <button
                    className="lg:hidden block focus:outline-none"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <i className="fa-solid fa-bars"></i>
                </button>

                {/* Navigation Links */}
                <ul
                    className={`lg:flex flex-col lg:flex-row gap-8 lg:items-center absolute lg:static top-[70px] left-0  w-full lg:w-auto bg-zinc-50 lg:bg-transparent z-10 transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : '-translate-y-[43244px]'
                        } lg:translate-y-0`}
                >
                    {[
                        { name: "Home", path: "/" },
                        { name: "Shop", path: "/home/shop" },
                        { name: "Contact", path: "/home/contact" },
                    ].map((item, index) => (
                        <li
                            key={index}
                            className="cursor-pointer font-medium text-gray-600 hover:text-amber-900 transition-all duration-200 text-center py-3 lg:py-0"
                        >
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    isActive ? "text-amber-900 font-semibold" : ""
                                }
                            >
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Icons Section */}
                <ul className="hidden lg:flex items-center gap-6">
                    {[account, search, heart, shop].map((icon, index) => (
                        <li key={index} className="cursor-pointer hover:scale-110 transition-transform duration-200">
                            <img src={icon} alt={`Icon ${index + 1}`} className="h-6 w-6" />
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
