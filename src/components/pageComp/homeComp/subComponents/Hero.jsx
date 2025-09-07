import React from 'react';
import heroBg from '../../../../../public/assets/scandinavian-interior-mockup-wall-decal-background 1 (1).png';

function Hero() {
    return (
        <div>
            <div
                style={{
                    backgroundImage: `url('/assets/scandinavian-interior-mockup-wall-decal-background 1 (1).png')`,
                }}
                className="bg-cover bg-center py-[10rem]"
            >
                <div className="flex justify-end w-[90%] mx-auto">
                    <div className="bg-[#FFF3EF] w-[40%] max-lg:w-[60%] max-md:w-[80%] max-sm:w-[90%] p-7">
                        <h1 className="text-[12px] tracking-[3px] font-medium">New Arrival</h1>
                        <h1 className="text-[#B88E2F] font-bold max-sm:text-[20px] text-[40px]">
                            Discover Our <br /> New Collection
                        </h1>
                        <p className="text-[12px]">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
                            luctus nec ullamcorper mattis.
                        </p>
                        <button className="py-3 px-[2rem] mt-6 font-medium bg-[#B88E2F] text-white text-[12px]">
                            BUY NOW
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;
