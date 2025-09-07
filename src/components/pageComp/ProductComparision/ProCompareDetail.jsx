import React from "react";
import image1 from "../../../../public/assets/Group 156.png";
import image2 from "../../../../public/assets/Group 157.png";

const ProCompareDetail = () => {
    const products = [
        {
            name: "Asgaard Sofa",
            price: "Rs. 250,000.00",
            rating: 4.7,
            reviews: 254,
            image: image1,
            details: {
                "Sales Package": "1 sectional sofa",
                "Model Number": "TFCLBUBRL68SRHS",
                "Secondary Material": "Solid Wood",
                Configuration: "L-shaped",
                "Upholstery Material": "Fabric + Cotton",
                "Upholstery Color": "Bright Grey & Lion",
                "Filling Material": "Foam",
                "Finish Type": "Bright Grey & Lion",
                "Adjustable Headrest": "No",
                "Maximum Load Capacity": "280 KG",
                "Origin of Manufacture": "India",
                Width: "265.32 cm",
                Height: "76 cm",
                Depth: "167.76 cm",
                Weight: "45 KG",
                "Seat Height": "41.52 cm",
                "Leg Height": "5.46 cm",
                "Warranty Summary": "1 Year Manufacturing Warranty",
                "Warranty Service Type": "Email at operations@truefurnitures.com",
                "Covered in Warranty": "Warranty Against Manufacturing Defect",
                "Not Covered in Warranty":
                    "The warranty does not cover damages due to misuse or wear & tear.",
                "Domestic Warranty": "1 Year",
            },
        },
        {
            name: "Outdoor Sofa Set",
            image: image2,
            price: "Rs. 224,000.00",
            rating: 4.2,
            reviews: 212,
            details: {
                "Sales Package": "1 Three Seater, 2 Single Seaters",
                "Model Number": "DTUUBGRAL68",
                "Secondary Material": "Solid Wood",
                Configuration: "L-shaped",
                "Upholstery Material": "Fabric + Cotton",
                "Upholstery Color": "Bright Grey & Lion",
                "Filling Material": "Matte",
                "Finish Type": "Bright Grey & Lion",
                "Adjustable Headrest": "Yes",
                "Maximum Load Capacity": "300 KG",
                "Origin of Manufacture": "India",
                Width: "265.32 cm",
                Height: "76 cm",
                Depth: "167.76 cm",
                Weight: "85 KG",
                "Seat Height": "41.52 cm",
                "Leg Height": "5.46 cm",
                "Warranty Summary": "1 Year Manufacturing Warranty",
                "Warranty Service Type": "Email at support@xyz.com",
                "Covered in Warranty":
                    "Warranty of the product is limited to manufacturing defects only.",
                "Not Covered in Warranty":
                    "The warranty does not cover damages due to misuse or wear & tear.",
                "Domestic Warranty": "3 Months",
            },
        },
    ];

    const categories = [
        "General",
        "Product",
        "Dimensions",
        "Warranty",
    ];

    return (
        <div className="w-[85%] mx-auto bg-white rounded-lg p-6">
            {/* Header */}
            <div className="overflow-x-auto scrollbar-hide flex lg:justify-between sm:gap-4 whitespace-nowrap">
                <div className="flex flex-col justify-center items-start min-w-[200px]">
                    <p className="text-[25px] font-medium">
                        Go to Product page for more Products
                    </p>
                    <button className="underline font-thin">View More</button>
                </div>
                {products.map((product, index) => (
                    <div
                        key={index}
                        className="text-center p-4 min-w-[250px] flex-shrink-0"
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full object-cover mb-2"
                        />
                        <p className="font-bold">{product.name}</p>
                        <p className="text-yellow-600 font-bold">{product.price}</p>
                        <p className="text-gray-500 text-sm">
                            {product.rating} ★ ({product.reviews} reviews)
                        </p>
                    </div>
                ))}
                <div className="flex flex-col justify-center items-start p-4 min-w-[200px]">
                    <p className="text-[25px] font-medium">Add a Product</p>
                    <select className="mt-2 p-2 rounded">
                        <option>Choose a Product</option>
                    </select>
                </div>
            </div>

            {/* Categories and Details */}
            {categories.map((category) => (
                <div key={category} className="mb-6">
                    <h2 className="text-[25px] font-medium text-gray-800 pb-2">
                        {category}
                    </h2>
                    <div className="overflow-x-auto scrollbar-hide whitespace-nowrap flex">
                        {Object.keys(products[0].details)
                            .filter((key) =>
                                category === "General"
                                    ? [
                                        "Sales Package",
                                        "Model Number",
                                        "Secondary Material",
                                        "Configuration",
                                        "Upholstery Material",
                                        "Upholstery Color",
                                    ].includes(key)
                                    : category === "Product"
                                        ? [
                                            "Filling Material",
                                            "Finish Type",
                                            "Adjustable Headrest",
                                            "Maximum Load Capacity",
                                            "Origin of Manufacture",
                                        ].includes(key)
                                        : category === "Dimensions"
                                            ? [
                                                "Width",
                                                "Height",
                                                "Depth",
                                                "Weight",
                                                "Seat Height",
                                                "Leg Height",
                                            ].includes(key)
                                            : ["Warranty Summary", "Domestic Warranty"].includes(key)
                            )
                            .map((detailKey) => (
                                <div key={detailKey} className="grid grid-cols-4 min-w-[600px] py-2">
                                    <p className="p-4 text-gray-600 font-medium border-r">
                                        {detailKey}
                                    </p>
                                    {products.map((product) => (
                                        <p
                                            key={product.name + detailKey}
                                            className="p-4 text-gray-800 border-r"
                                        >
                                            {product.details[detailKey]}
                                        </p>
                                    ))}
                                </div>
                            ))}
                    </div>
                </div>
            ))}
        </div>

    );
};

export default ProCompareDetail;
