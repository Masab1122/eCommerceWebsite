import React, { useState,useEffect } from 'react';
import filter from '../../../../../public/assets/system-uicons_filtering.png';
import grid from '../../../../../public/assets/ci_grid-big-round.png';
import view from '../../../../../public/assets/bi_view-list.png';
import Acheivement from '../../../reuseableComp/Acheivement';
import {  useNavigate } from 'react-router-dom';
import { products2 } from '../../../../Data';

function Product() {
    const [productData , setProductData] = useState([]);
        useEffect(()=>{
            setProductData(products2);
        },[])

    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 8;

    const totalPages = Math.ceil(productData.length / productsPerPage);
    const currentProducts = productData.slice(
        (currentPage - 1) * productsPerPage,
        currentPage * productsPerPage
    );

    const handleNextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const handlePrevPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    const navigate = useNavigate();
    const handleProduct = (productId)=>{
        navigate(`/home/shop/${productId}`)
    }
    


    return (
        <>
            <section className="bg-pink-50">
                <div className="w-[90%] mx-auto flex max-lg:flex-col max-lg:gap-5 justify-between py-3">
                    <div className="flex items-center gap-7">
                        <div className="flex items-center gap-1">
                            <img src={filter} alt="Filter" />
                            <h1>Filter</h1>
                        </div>
                        <img src={grid} alt="Grid View" className='cursor-pointer' />
                        <img src={view} alt="List View" className='cursor-pointer' />
                        <hr className="bg-gray-400 h-7 px-[1px]" />
                        <h1>Showing {currentProducts.length} of {productData.length} results</h1>
                    </div>
                    <div className="flex items-center gap-7">
                        <div className="flex items-center gap-2">
                            <h1>Show</h1>
                            <div className="bg-white p-3">{productData.length}</div>
                        </div>
                        <div className="flex items-center gap-2">
                            <h1>Sort by</h1>
                            <div className="bg-white py-3 pl-3 pr-[3rem]">Default</div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="w-[90%] mx-auto">
                <div className="flex flex-wrap gap-8 justify-center my-[2rem]">
                    {currentProducts.map((product, index) => (
                        <div
                            key={index}
                            onClick={()=> handleProduct(index)}
                            className="relative group w-[23%] max-lg:w-[30%] max-md:w-[40%] max-sm:w-[90%] flex flex-col cursor-pointer overflow-hidden rounded-md"
                        >
                            <img
                                src={product.img}
                                alt={product.productTitle}
                                className="transition-transform duration-300 ease-in-out group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
                                <div className="text-white text-center space-y-2">
                                    <button  className="px-8 font-semibold py-3 bg-white text-[#B88E2F]">
                                        Add to cart
                                    </button>
                                    <div className="flex justify-center ">
                                        <div className="text-white flex gap-1 items-center px-3 py-1 rounded-full">
                                            <div>
                                                <i className="fa-solid fa-share-nodes"></i>
                                            </div>
                                            <p>Share</p>
                                        </div>
                                        <div className="text-white flex gap-1 px-3 py-1 rounded-full">
                                            <div>
                                                <i className="fa-solid fa-code-compare"></i>
                                            </div>
                                            <p>Compare</p>
                                        </div>
                                        <div className="flex gap-1 text-white px-3 py-1 rounded-full">
                                            <div>
                                                <i className="fa-solid fa-heart"></i>
                                            </div>
                                            <p>Like</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-200 px-3 py-6">
                                <h1 className="font-semibold text-[20px]">{product.productTitle}</h1>
                                <p className="text-gray-500 text-[12px]">{product.para}</p>
                                <p className="font-semibold">Rp. {product.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
                {/* Pagination Controls */}
                <div className="flex justify-center gap-4 mb-4">
                    <button
                        onClick={handlePrevPage}
                        disabled={currentPage === 1}
                        className={`px-4 py-2 rounded bg-gray-300 ${currentPage === 1 ? 'cursor-not-allowed' : 'hover:bg-gray-400'
                            }`}
                    >
                        Previous
                    </button>
                    <span className="px-4 py-2">{currentPage} of {totalPages}</span>
                    <button
                        onClick={handleNextPage}
                        disabled={currentPage === totalPages}
                        className={`px-4 py-2 rounded bg-gray-300 ${currentPage === totalPages ? 'cursor-not-allowed' : 'hover:bg-gray-400'
                            }`}
                    >
                        Next
                    </button>
                </div>

            </div>
            <Acheivement />

        </>
    );
}

export default Product;
