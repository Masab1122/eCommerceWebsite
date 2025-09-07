import React, { useEffect, useState } from 'react';

import { products } from '../../../../Data';
import { useNavigate } from 'react-router-dom';

function Product() {
    const navigate= useNavigate();
    const [productData , setProductData] = useState([]);
    useEffect(()=>{
        setProductData(products);
    },[]);
const handleProduct =(productId)=>{
    navigate(`/home/shop/${productId}`)
}
    return (
        <div className="my-3">
            <div className="w-[90%] mx-auto">
                <div className="text-center">
                    <p className="text-[32px] font-bold">Our Products</p>
                </div>
                <div className="flex flex-wrap gap-5 justify-center my-[2rem]">
                    {productData.map((product, index) => (
                        <div
                            key={index}
                            onClick={()=> handleProduct(index)}
                            className="relative group w-[23%] max-lg:w-[30%] max-md:w-[40%] max-sm:w-[90%] flex flex-col  cursor-pointer overflow-hidden rounded-md"
                        >
                            <img
                                src={product.img}
                                alt={product.productTitle}
                                className="transition-transform duration-300 ease-in-out group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
                                <div className="text-white text-center space-y-2">
                                    <button  className=" px-8 font-semibold py-3  bg-white text-[#B88E2F]">Add to cart</button>
                                    <div className="flex justify-center ">
                                        <div className=" text-white flex gap-1 items-center px-3 py-1 rounded-full">
                                            <div>
                                                <i className="fa-solid fa-share-nodes"></i>
                                            </div>
                                            <p>Share</p>
                                        </div>
                                        <div className=" text-white flex gap-1 px-3 py-1 rounded-full">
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
                                <p className="font-semibold">Rp {product.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center">
                    <button className="border border-[#B88E2F] hover:bg-[#B88E2F] hover:text-white transition-all duration-500 font-medium py-3 px-[3rem] text-[#B88E2F]">
                        Show More
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Product;
