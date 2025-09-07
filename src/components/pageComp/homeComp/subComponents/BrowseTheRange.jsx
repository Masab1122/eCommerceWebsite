import React from 'react';
import Dining from '../../../../../public/assets/Mask Group (1).png'
import bedroom from '../../../../../public/assets/Mask Group (2).png'
import living from '../../../../../public/assets/Image-living room.png'



function BrowseTheRange() {
    const cardArray = [
        { src: Dining, title: "Dining" },
        { src: bedroom , title: "living" },
        { src:  living , title: "Bedroom" },
    ];
    
    return (
        <div className='mt-[3rem]'>
            <div className='w-[90%] mx-auto'>
                <div className='text-center'>
                    <h1 className='font-bold text-[32px]'>Browse The Range</h1>
                    <p className='text-[20px] max-sm:text-[16px] text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>
                <div className='flex justify-center  max-sm:flex-wrap   gap-4  my-6'>
                    {
                        cardArray.map((card, index) => 
                            (
                                <div key={index} className='w-[30%] max-sm:w-full flex flex-col  text-center'>
                                    <img className='hover:scale-95 cursor-pointer transition-all duration-500 ' src={card.src}/>
                                    <h1 className='text-[25px] max-md:text-[16px] font-medium py-4'>{card.title}</h1>
                                </div>
                            ))
                        }
                    
            </div>
        </div>
        </div >
    )
}

export default BrowseTheRange
