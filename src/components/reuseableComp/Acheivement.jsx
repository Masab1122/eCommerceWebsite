import React from 'react'
import trophy from '../../../public/assets/trophy 1.png';
import shipping from '../../../public/assets/shipping.png';
import customer from '../../../public/assets/customer-support.png';
// import gurruntee from '../../../../../../public/assets/guarantee.png';
import gurruntee from '../../../public/assets/guarantee.png'

function Acheivement() {
    const features = [
        {
            img: trophy,
            title: "High Quality",
            description: "crafted from top materials"
        },
        {
            img: gurruntee,
            title: "Warranty Protection",
            description: "Over 2 years"
        },
        {
            img: shipping,
            title: "Free Shipping",
            description: "Order over 150 $"
        },
        {
            img: customer,
            title: "24 / 7 Support",
            description: "Dedicated support"
        }
    ];
    return (
        <div>
            <div className='bg-pink-50 py-[4rem] mt-[3rem]'>
                <div className='w-[90%] mx-auto flex flex-wrap max-lg:gap-9 justify-between gap-2 items-center'>
                    {features.map((feature, index) => (
                        <div key={index} className='flex  items-center gap-3'>
                            <div>
                                <img src={feature.img} alt={feature.title} />
                            </div>
                            <div>
                                <h1 className='text-[20px] font-bold'>{feature.title}</h1>
                                <p className='text-gray-400'>{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>


        </div>
    )
}

export default Acheivement
