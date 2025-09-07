import React from "react";

const Footer = () => {
    return (
        <footer className="bg-gray-100 py-10">
            <div className="container mx-auto px-4">
                {/* Footer Content */}
                <div className="flex justify-center max-lg:flex-wrap  gap-8">
                    {/* Address Section */}
                    <div className="w-[25%] max-md:w-[40%] max-lg:w-[40%] max-sm:w-full ">
                        <h1 className="text-[25px] font-bold">Funiro.</h1>
                        <p className="text-gray-600 mt-5 ">
                            400 University Drive Suite 200 Coral Gables, <br />
                            FL 33134 USA
                        </p>
                    </div>

                    {/* Links Section */}
                    <div className="w-[20%] max-sm:w-[50%]">
                        <h2 className="text-gray-500 ">Links</h2>
                        <ul className=" leading-[3rem]  mt-5 space-y-2">
                            <li>
                                <a href="#" className="hover:underline">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:underline">
                                    Shop
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:underline">
                                    About
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:underline">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Help and Newsletter Section */}
                    <div className="w-[20%]">
                        <h2 className="text-gray-500">Help</h2>
                        <ul className=" mt-5 leading-[3rem] space-y-2">
                            <li>
                                <a href="#" className="hover:underline">
                                    Payment Options
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:underline">
                                    Returns
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:underline">
                                Privacy Policies
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className="w-[35%] max-md:w-[60%] max-sm:w-full max-lg:w-[50%]">
                        <h2 className="text-gray-500 ">Newsletter</h2>
                        <form className="mt-2 flex gap-3 items-center">
                            <input
                                type="email"
                                placeholder="Enter Your Email Address"
                                className="border-b-2 border-gray-500 bg-transparent py-2 px-4 w-full"
                            />
                            <button
                                type="submit"
                                className="border-b-2 border-gray-500 px-4 py-2 "
                            >
                                SUBSCRIBE
                            </button>
                        </form>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="mt-10 border-t border-gray-300 pt-6 text-left text-gray-600">
                    <p>2023 Funiro. All rights reserved</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
