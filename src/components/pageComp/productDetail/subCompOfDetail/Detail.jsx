import { Link, useParams } from 'react-router-dom';
import { products } from '../../../../Data';
import { useEffect, useState } from 'react';
import { useCart } from '../../../../context/CartContext'
import { useNavigate } from 'react-router-dom';


function Detail() {
    const { productId } = useParams();
    const handleCart = useCart();
    const product = products.find((_, p) => p === parseInt(productId));
    const [selectedImage, setSelectedImage] = useState(product?.img);
    const [activeTab, setActiveTab] = useState("Description");
    const [currentProduct, setCurrentProduct] = useState(4);
    const [value, setValue] = useState(null);
    const [selectColor, setSelectColor] = useState(null);

    const productRange = products.length;

    useEffect(() => {
        window.scrollTo(0, 0)
    }, []);

    // const handleValue = (id) => {
    //         setValue(true);
    // }

    const showMore = () => {
        if (currentProduct >= 4) {
            return setCurrentProduct(Math.ceil(currentProduct + productRange));
        }
    }

    const showLess = () => {
        console.log("Hello every one ")
        if (currentProduct >= 8) {
            return setCurrentProduct(Math.ceil(productRange / 2));
        }
    }

    const navigate = useNavigate();
    const handleProduct = (productId) => {
        navigate(`/home/shop/${productId}`)
    }
    const handleComparsion = () => {
        navigate('/shop/Comparision')
    }
    if (!product) {
        return <div className="text-center mt-10 text-gray-600">Product not found</div>;
    }

    return (
        <div className="my-10">
            <div className="flex  justify-center gap-10 w-[90%] mx-auto max-lg:flex-col ">
                {/* Image Section */}
                <div className="w-[40%] max-h-[500px] max-lg:w-[100%] max-md:w-[100%] max-sm:w-[100%] flex gap-5">
                    {/* Related Images */}
                    <div className="flex flex-col gap-y-9  h-full ">
                        {product.relatedImages.map((img, index) => (
                            <img
                                loading='lazy'
                                key={index}
                                src={img}
                                alt={`Related ${index}`}
                                className={`w-16 h-15 rounded-lg  cursor-pointer object-cover border ${selectedImage === img ? 'border-gray-800' : 'border-gray-300'
                                    }`}
                                onClick={() => setSelectedImage(img)}
                            />
                        ))}
                    </div>

                    {/* Main Image */}
                    <div className="rounded-xl max-lg:w-[80%]  overflow-hidden">
                        <img
                            src={selectedImage}
                            alt={product.productTitle}
                            className="w-full h-full overflow-hidden object-cover"
                        />
                    </div>
                </div>
                {/* Details Section */}
                <div className="w-[50%] flex flex-col max-lg:w-[100%] gap-6">
                    <h1 className="text-4xl font-medium">{product.productTitle}</h1>
                    <p className="text-2xl font-semibold text-gray-500"> {product.price}</p>

                    {/* Star Ratings */}
                    <div className="flex items-center gap-3">
                        <div className="flex gap-1">
                            {[...Array(product.rating)].map((_, index) => (
                                <i key={index} className="fa-solid fa-star text-yellow-500"></i>
                            ))}
                            {[...Array(5 - product.rating)].map((_, index) => (
                                <i key={index} className="fa-regular fa-star text-gray-400"></i>
                            ))}
                        </div>
                        <hr className='bg-gray-400 w-[1px] h-5' />
                        <span className="text-sm text-gray-500">{product.reviews} Customer Reviews</span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-[13px]">{product.Detail}</p>

                    {/* Size Selection */}
                    <div>
                        <h2 className="text-sm text-gray-500 mb-2">Size</h2>
                        <div className="flex gap-3">
                            {['XS', 'L', 'XL'].map((size, index) => (
                                <button
                                    key={index}
                                    onClick={() => setValue(index)}
                                    className={value === index ? `px-4 py-2 border rounded-lg bg-amber-700 text-white` : `px-4 py-2 border rounded-lg hover:bg-amber-700 hover:text-white transition`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Color Selection */}
                    <div>
                        <h2 className="text-sm text-gray-500 mb-2">Color</h2>
                        <div className="flex gap-3">
                            {product.colors.map((color, index) => (
                                <div
                                    key={index}
                                    className={selectColor === index ? `border-4 border-gray-900 w-10 h-10 rounded-full cursor-pointer` : `w-10 h-10 rounded-full cursor-pointer`}
                                    style={{ backgroundColor: color }}
                                    onClick={() => setSelectColor(index)}
                                ></div>
                            ))}
                        </div>
                    </div>

                    {/* Add to Cart and Compare */}
                    <div className="flex gap-4 max-md:flex-wrap items-center">
                        <input
                            type="number"
                            min={1}
                            defaultValue={1}
                            className="border rounded-lg px-4 py-3 w-20 text-center outline-none"
                        />
                        <Link to='/shop/cart'>
                            <button onClick={() => handleCart.addToCart(product)} className="px-10 py-3   rounded-lg border-2 text-gray-700  border-gray-500">
                                Add to Cart
                            </button>
                        </Link>
                        <button onClick={handleComparsion} className="px-10 py-3 border-2 border-gray-500 text-gray-700 rounded-lg ">
                            Compare
                        </button>
                    </div>

                    {/* <hr className='bg-gray-400 w-full' /> */}
                    <div className="border-t pt-4 flex flex-col gap-4 text-gray-500 text-sm">
                        <div className='flex justify-between w-[25%]'>
                            <h1 className="font-bold">SKU</h1><p><span className='px-2'>:</span>{product?.sku}</p>
                        </div>
                        <div className='flex justify-between w-[25%]'>
                            <h1 className="font-bold">Category</h1><p><span className='px-2'>:</span>{product?.category}</p>
                        </div>
                        <div className='flex justify-between w-[46%]'>
                            <p className="font-bold">Tags</p><p><span className='px-2'>:</span>{product?.tags.join(', ')}</p>
                        </div>
                        <div className='flex justify-between  w-[29%]'>
                            <h1 className='font-bold'>Share  </h1><p className='flex gap-[7px]'><span className='px-2'>:</span>{
                                [<i className="fa-brands fa-facebook"></i>, <i className="fa-brands fa-twitter"></i>, <i className="fa-brands fa-linkedin"></i>].map((icon, index) =>
                                    <span className='hover:text-gray-900' key={index}>{icon}</span>
                                )}
                            </p>

                        </div>
                    </div>

                    {/* Share Section */}

                </div>

            </div>
            <hr className='w-full bg-gray-400 my-9' />
            <div className="w-[90%] mx-auto my-10">
                <div className="flex justify-center mb-6">
                    {["Description", "Additional Information", `Reviews [${product.reviews}]`].map((tab, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-3 text-lg font-medium ${activeTab === tab
                                ? "border-b-2 border-black text-black"
                                : "text-gray-500"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
                {activeTab === "Description" && (
                    <p className="text-gray-600">
                        {product.longDescription || "No additional description available."}
                    </p>
                )}
                {activeTab === "Additional Information" && (
                    <p className="text-gray-600">Additional product information will go here.</p>
                )}
                {activeTab.includes("Reviews") && (
                    <p className="text-gray-600">{product.reviews} Customer Reviews.</p>
                )}
                <div className='flex max-md:flex-col justify-between my-5'>
                    {
                        product.relatedImages.slice(0, 2).map((img, index) =>
                            <div key={index} className='w-[48%] max-md:w-[100%] max-md:my-3 '>
                                <img src={img} className='w-full h-full  ' />
                            </div>
                        )
                    }
                </div>
            </div>

            <div className="w-[90%] mx-auto border-t  pt-4">
                <h2 className="text-4xl font-medium text-center mb-6 ">Related Products</h2>
                <div className="flex flex-wrap gap-3 justify-between">
                    {products.slice(0, currentProduct).map((product, index) => (
                        <div
                            key={index}
                            onClick={() => handleProduct(index)}
                            className="relative group w-[23%] max-lg:w-[30%] max-md:w-[40%] max-sm:w-[90%] flex flex-col cursor-pointer overflow-hidden rounded-md"
                        >
                            <img
                                loading='lazy'
                                src={product.img}
                                alt={product.productTitle}
                                className="transition-transform duration-300 ease-in-out group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
                                <div className="text-white text-center space-y-2">
                                    <button className="px-8 font-semibold py-3 bg-white text-[#B88E2F]">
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
                                <p className="font-semibold">{product.price}</p>
                            </div>
                        </div>
                    ))}
                    <div className='text-center w-full my-6'>
                        {
                            currentProduct <= 4 ? <button className='text-[#B88E2F] py-2 px-7 border-2  border-[#B88E2F]' onClick={showMore}>Show More</button> : <button className='text-[#B88E2F] py-2 px-7 border-2  border-[#B88E2F]' onClick={showLess}>Show Less</button>
                        }
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Detail;
