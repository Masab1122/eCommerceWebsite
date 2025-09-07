import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import slideImg1 from '../../../../../public/assets/Rectangle 24.png';
import slideImg2 from '../../../../../public/assets/Rectangle 25.png';
import slideImg3 from '../../../../../public/assets/Mask Group (1).png';
import slideImg1Alt from '../../../../../public/assets/Rectangle 25.png';
import slideImg2Alt from '../../../../../public/assets/Mask Group (1).png';
import slideImg3Alt from '../../../../../public/assets/Rectangle 24.png';


function ImageSlider() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: true,
    };

    const rooms = [
        {
            title: "Inner Peace",
            subtitle: "01 — Bed Room",
            img: slideImg1,
            altImg: slideImg1Alt,
        },
        {
            title: "Modern Living",
            subtitle: "02 — Living Room",
            img: slideImg2,
            altImg: slideImg2Alt,
        },
        {
            title: "Cozy Corner",
            subtitle: "03 — Dining Room",
            img: slideImg3,
            altImg: slideImg3Alt,
        },
    ];

    return (
        <div className="bg-pink-50 my-[2rem]">
            <div className="w-[90%] mx-auto flex max-md:flex-col justify-center items-center gap-2 py-[6rem]">
                <div className="w-[40%] max-md:w-[90%] max-sm:w-full">
                    <h1 className="text-[35px] text-gray-800 max-sm:text-[30px] font-bold leading-[3rem]">
                        50+ Beautiful rooms inspiration
                    </h1>
                    <p className="py-4 text-gray-500">
                        Our designer already made a lot of beautiful prototype of rooms that inspire you
                    </p>
                    <button className="px-6 py-3 bg-[#B88E2F] text-white">Explore More</button>
                </div>
                <div className="w-[50%] max-md:w-[90%] max-sm:w-full">
                    <Slider {...settings}>
                        {rooms.map((room, index) => (
                            <div key={index} className="relative overflow-hidden">
                                <div className="flex gap-5 ">
                                    <div className='h-[70vh] w-[50%] '>
                                        <img
                                            src={room.img}
                                            alt={room.title}
                                            className="w-full  h-full object-cover bg-cover"
                                        />
                                    </div>
                                    <div className='h-[60vh] w-[50%]'>
                                        <img
                                            src={room.altImg}
                                            alt={`${room.title} Alternate`}
                                            className="w-full  h-full object-cover bg-cover"
                                        />
                                    </div>
                                </div>
                                <div className="absolute bottom-4 left-4 bg-white  bg-opacity-50 text-black p-4 rounded-md">
                                    <h3 className="text-sm">{room.subtitle}</h3>
                                    <h2 className="text-lg font-semibold">{room.title}</h2>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </div>
    );
}

export default ImageSlider;
