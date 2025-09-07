import React from 'react'

function CheckOutForm() {
    return (
        <div >
            <div className='w-[85%] mx-auto  mt-9'>
                <h1 className='text-[30px] font-bold py-5'>Billing Details</h1>
                <div className='flex'>
                    <form className='w-[60%] flex flex-col gap-7'>
                        <div className='flex gap-2'>
                            <div className='flex flex-col gap-3'>
                                <h1 className='font-medium'>First Name</h1>
                                <input type='text' className='border border-gray-400 rounded-md py-4 px-2' />
                            </div>
                            <div className='flex flex-col gap-3'>
                                <h1 className='font-medium'>Last Name</h1>
                                <input type='text' className='border border-gray-400 rounded-md py-4 px-2' />
                            </div>
                        </div>
                        <div className='w-[65%] flex flex-col gap-4'>
                            <h1 className='font-medium'>Company Name (Optional)</h1>
                            <input type='text' className='border w-full border-gray-400 rounded-md py-4 px-2' />
                        </div>
                        <div className='w-[65%] flex flex-col gap-4'>
                            <h1 className='font-medium'>Country / Region</h1>
                            <input type='text' className='border w-full border-gray-400 rounded-md py-4 px-2' />
                        </div>
                        <div className='w-[65%] flex flex-col gap-4'>
                            <h1 className='font-medium'>Street Address</h1>
                            <input type='text' className='border w-full border-gray-400 rounded-md py-4 px-2' />
                        </div>
                        <div className='w-[65%] flex flex-col gap-4'>
                            <h1 className='font-medium'>Town / City</h1>
                            <input type='text' className='border w-full border-gray-400 rounded-md py-4 px-2' />
                        </div>
                        <div className='w-[65%] flex flex-col gap-4'>
                            <h1 className='font-medium'>Province</h1>
                            <input type='text' className='border w-full border-gray-400 rounded-md py-4 px-2' />
                        </div>
                        <div className='w-[65%] flex flex-col gap-4'>
                            <h1 className='font-medium'>Zip</h1>
                            <input type='text' className='border w-full border-gray-400 rounded-md py-4 px-2' />
                        </div>
                        <div className='w-[65%] flex flex-col gap-4'>
                            <h1 className='font-medium'>Phone</h1>
                            <input type='number' className='border w-full border-gray-400 rounded-md py-4 px-2' />
                        </div>
                        <div className='w-[65%] flex flex-col gap-4'>
                            <h1 className='font-medium'>Email Address</h1>
                            <input type='email' className='border w-full border-gray-400 rounded-md py-4 px-2' />
                        </div>
                        <div className='w-[65%] flex flex-col gap-4'>
                            <input type='text' className='border w-full border-gray-400 rounded-md py-4 px-2' placeholder='Additional Information' />
                        </div>
                    </form>
                    <div className='w-[40%]'>
                        <div className="w-full">
                            <h2 className="text-xl font-bold mb-6">Product</h2>
                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <span>Asgard Sofa x 1</span>
                                    <span>Rs. 250,000.00</span>
                                </div>
                                <div className="flex justify-between font-medium">
                                    <span>Subtotal</span>
                                    <span>Rs. 250,000.00</span>
                                </div>
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span className="text-[#B88E2F]">Rs. 250,000.00</span>
                                </div>
                            </div>
                            <div className="mt-6 border-t">
                                <h3 className="text-sm font-semibold mb-2">Payment Methods</h3>
                                <div className="space-y-2">
                                    <label className="flex items-center space-x-2">
                                        <input type="radio" name="payment" className="text-indigo-600 focus:ring-indigo-500" defaultChecked />
                                        <span>Direct Bank Transfer</span>
                                    </label>
                                    <label className="flex items-center space-x-2">
                                        <input type="radio" name="payment" className="text-indigo-600 focus:ring-indigo-500" />
                                        <span>Cash on Delivery</span>
                                    </label>
                                </div>
                            </div>
                            <p className="text-xs text-gray-600 mt-4">
                                Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our <a href="#" className="text-indigo-600 underline">privacy policy</a>.
                            </p>
                            <div className='text-center'>
                                <button
                                    type="submit"
                                    className="mt-6 w-[60%] text-gray-600 py-2 hover:bg-[#B88E2F] hover:text-white transition-all duration-300 rounded-lg border  border-gray-400 "
                                >
                                    Place Order
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CheckOutForm
