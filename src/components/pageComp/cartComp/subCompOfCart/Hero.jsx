import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../../../../public/assets/Meubel House_Logos-05.png'

const Hero = () => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((path) => path);

    return (
        <div>
            {/* Hero Section */}
            <div
                style={{
                    backgroundImage: `url('/assets/Rectangle 1.png')`,
                }}
                className="bg-cover bg-center py-[10rem]"
            >
            <div className='flex justify-center '>
                <img src={logo} className='w-20'/>
            </div>
                <h1 className="text-center text-[48px] font-medium">Cart</h1>

                {/* Breadcrumb Section */}
                <div className=" mt-3">
                    <nav className="breadcrumb text-center">
                        <ul className="flex justify-center text-gray-600 space-x-2">
                            <li>
                                <Link to="/" className="hover:text-amber-600">
                                    Home
                                </Link>
                            </li>
                                        {/* <span className="mx-2 text-gray-400">›</span> */}
                            {pathnames.map((path, index) => {
                                const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                                const isLast = index === pathnames.length - 1;
                                return (
                                    <li key={index} className="flex items-center space-x-2">
                                        {isLast ? (
                                            <span className="font-medium text-gray-800 capitalize">
                                                {decodeURIComponent(path)}
                                            </span>
                                        ) : (
                                            null
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </div>
            </div>
        </div>

    );
};

export default Hero;
