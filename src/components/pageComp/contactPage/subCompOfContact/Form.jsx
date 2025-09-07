import React from 'react'

function Form() {


    const contactDetails = [
        {
            iconClass: "fa-solid fa-location-dot",
            title: "Address",
            details: "236 5th SE Avenue, New York NY10000, United States"
        },
        {
            iconClass: "fa-solid fa-phone",
            title: "Phone",
            details: "Mobile: +(84) 546-6789\nHotline: +(84) 456-6789"
        },
        {
            iconClass: "fa-solid fa-clock",
            title: "Working Time",
            details: "Monday-Friday: 9:00 - 22:00\nSaturday-Sunday: 9:00 - 21:00"
        }
    ];

    return (
        <div className='mt-[2rem]'>
            <div className='w-[90%] mx-auto'>
                <div className='text-center px-[14rem] max-lg:px-[2rem]'>
                    <h1 className='text-[35px] max-md:text-[25px] font-bold'>Get In Touch With Us</h1>
                    <p className='text-gray-400 max-md:text-[12px]'>For More Information About Our Product & Services. Please Feel Free To Drop Us An Email. Our Staff Always Be There To Help You Out. Do Not Hesitate!</p>
                </div>
                <div className='flex justify-center gap-[14rem] max-md:flex-col  max-lg:gap-6 mt-[3rem]'>
                    <div className='w-[20%] max-md:flex max-md:flex-wrap max-md:gap-x-7  max-md:w-[90%] max-lg:w-[40%]'>
                        {contactDetails.map((contact, index) => (
                            <div key={index} className="flex  gap-2 mb-[4rem]">
                                <div>
                                    <i className={`${contact.iconClass} text-[22px]`}></i>
                                </div>
                                <div>
                                    <h1 className="font-bold">{contact.title}</h1>
                                    <p className="text-gray-600 whitespace-pre-line">{contact.details}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className='w-[50%] max-md:w-full '>
                        <div className='flex flex-col gap-y-[2rem]'>
                            <div>
                                <h1 className='font-medium py-3'>Your Name</h1>
                                <div >
                                    <input type='text ' placeholder='Abc' className='outline-none text-gray-400 w-full border p-5 border-gray-300 rounded-md' />
                                </div>
                            </div>
                            <div>
                                <h1 className='font-medium py-3'>Email address</h1>
                                <div >
                                    <input type='text ' placeholder='Abc@gmail.com' className='outline-none text-gray-400 w-full border p-5 border-gray-300 rounded-md' />
                                </div>
                            </div>
                            <div>
                                <h1 className='font-medium py-4'>Subject</h1>
                                <div >
                                    <input type='text ' placeholder='This is an optional' className='outline-none text-gray-400 w-full border p-5 border-gray-300 rounded-md' />
                                </div>
                            </div>
                            <div>
                                <h1 className='font-medium py-3'>Message</h1>
                                <div >
                                    <textarea rows={2} type='text ' placeholder='Hi! i’d like to ask about' className='outline-none text-gray-400 w-full border p-5 border-gray-300 rounded-md' />
                                </div>
                            </div>
                        </div>
                        <div className=' my-[2rem]'>
                            <button className='bg-[#B88E2F] text-white px-[4rem] rounded-md py-3 '>Submit</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Form;
