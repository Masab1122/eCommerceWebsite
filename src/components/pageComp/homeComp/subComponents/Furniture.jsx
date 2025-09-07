import React from 'react';
import fur1 from '../../../../../public/assets/Rectangle 36.png'
import fur2 from '../../../../../public/assets/Rectangle 37.png'
import fur3 from '../../../../../public/assets/Rectangle 38.png'
import fur4 from '../../../../../public/assets/Rectangle 39.png'
import fur5 from '../../../../../public/assets/Rectangle 40.png'
import fur6 from '../../../../../public/assets/Rectangle 41.png'
// import fur7 from '../../../../public/assets/Rectangle 42.png'
import fur8 from '../../../../../public/assets/Rectangle 43.png'
import fur9 from '../../../../../public/assets/Rectangle 44.png'
import fur10 from '../../../../../public/assets/Rectangle 45.png'


function Furniture() {
    const furnitures =[
        fur1,fur2,fur3,fur4,fur5,fur6,fur8,fur9,fur10
    ]
    return (
        <div className='my-[2rem]'>
            <div className=''>
                <div className='text-center'>
                    <h1 className='text-gray-500 font-medium'>Share your setup with</h1>
                    <h1 className='text-[35px] font-bold'>#FuniroFurniture</h1>
                </div>
                <div className="columns-3 gap-4 my-[2rem]">
                    {furnitures.map((fur, index) => (
                        <div key={index} className="mb-4 ">
                            <img
                                src={fur}
                                alt={`Furniture ${index + 1}`}
                                className="w-full h-auto object-cover  "
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Furniture
