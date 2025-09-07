import React, { useState } from "react";
import { useCart } from "../../../../context/CartContext";
import { useNavigate } from "react-router-dom";

function CartDetail() {
    const cartItem = useCart();
    const {handleRemoveCart} = useCart();

    // Maintain individual quantities for each cart item
    const [quantities, setQuantities] = useState(
        cartItem?.cart.reduce((acc, item, index) => {
            acc[index] = 1; // Initialize quantity as 1 for each item
            return acc;
        }, {})
    );

    const handleInputChange = (index, e) => {
        const value = parseInt(e.target.value) || 1; // Default to 1 if input is invalid
        setQuantities((prevQuantities) => ({
            ...prevQuantities,
            [index]: value, // Update only the specific item's quantity
        }));
    };

    const navigate = useNavigate();
    const handleCheckOut=()=>{
        navigate(`/cart/checkout`)
    }


    return (
        <div className="w-[90%] mx-auto mt-10">
            {/* Cart Table */}
            <div className="flex max-lg:flex-col justify-center gap-4">
                <div className="w-[70%] max-lg:w-[100%]">
                    <div className="grid grid-cols-[3fr_1fr_1fr_1fr_1fr] items-center text-center bg-pink-100 py-3 rounded-md mb-5">
                        <div className="text-left pl-5 font-semibold">Product</div>
                        <div className="font-semibold">Price</div>
                        <div className="font-semibold">Quantity</div>
                        <div className="font-semibold">Subtotal</div>
                        <div className="font-semibold">Delete</div>
                    </div>

                    {/* Cart Items */}
                    {cartItem?.cart.map((item, index) => {
                        return(
                        <div
                            key={index}
                            className="grid grid-cols-[3fr_1fr_1fr_1fr_1fr] items-center text-center border-b py-5"
                        >
                            {/* Product Info */}
                            <div className="flex items-center gap-5 pl-5">
                                <img
                                    src={item?.img} // Replace `item?.image` with the correct image path
                                    alt={item?.name}
                                    className="w-20 h-20 rounded-md object-cover"
                                />
                                <span className="text-left font-medium">{item?.productTitle}</span>
                            </div>

                            {/* Price */}
                            <div className="text-gray-600 font-semibold">Rs. {item?.price}</div>

                            {/* Quantity */}
                            <div>
                                <input
                                    type="number"
                                    min={1}
                                    value={quantities[index]} // Bind the value to the specific item's quantity
                                    onChange={(e) => handleInputChange(index, e)} // Pass the index to identify the item
                                    className="border text-center w-12 rounded-md py-1"
                                />
                            </div>

                            {/* Subtotal */}
                            <div className="text-gray-800 font-semibold">
                                Rs. {Math.floor(item?.price * quantities[index])}
                            </div>

                            {/* Delete Icon */}
                            <div>
                                <i onClick={()=> handleRemoveCart(index)} className="fa-solid fa-trash text-red-500 cursor-pointer"></i>
                            </div>
                        </div>
                    )})}
                </div>
                <div className="w-[25%] max-lg:w-[40%] max-md:w-[60%]">
                    <div className="w-[300px] max-lg:w-[100%] max-md:w-[100%] bg-pink-100 p-5 rounded-md shadow">
                        <h2 className="text-xl font-semibold mb-5">Cart Totals</h2>

                        <div className="flex justify-between text-gray-600 mb-3">
                            <span>Subtotal:</span>
                            <span>
                                Rs.{" "}
                                {cartItem?.cart.reduce((total, item, index) => {
                                    const price = parseFloat(item.price) || 0;
                                    const quantity = quantities[index];
                                    return total + Math.ceil(price * quantity);
                                }, 0)}
                            </span>
                        </div>

                        <div className="flex justify-between text-gray-800 font-semibold mb-5">
                            <span>Total:</span>
                            <span>
                                Rs.{" "}
                                {cartItem?.cart.reduce((total, item, index) => {
                                    const price = parseFloat(item.price) || 0;
                                    const quantity = quantities[index];
                                    return total + Math.ceil(price * quantity);
                                }, 0)}
                            </span>
                        </div>

                        <button onClick={()=> handleCheckOut()} className="w-full py-3 bg-black text-white rounded-md font-medium hover:bg-gray-800 transition">
                            Check Out
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CartDetail;
