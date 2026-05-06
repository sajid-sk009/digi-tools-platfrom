import React from 'react';
import { FaShoppingCart } from "react-icons/fa";
import {  toast } from 'react-toastify';

const Cart = ({ cardData, setCardData }) => {
    const handleDelete = (id) => {
        const updateCardData = cardData.filter(data => data.id !== id)
        setCardData(updateCardData);
        toast.error('Deleted Successfully');
    }

    const handleProceed=()=>{
        setCardData([])
        toast('Proceed successfully');
    }

    const totalPrice = cardData.reduce((total, item) => total + item.price, 0);
    return (
        <div className='w-11/12 mx-auto mt-10'>
            <div className='border border-[#F2F2F2] rounded-2xl p-10 space-y-3'>
                <h4 className='text-[20px] lg:text-[24px] font-bold'>Your Cart</h4>
                {
                    cardData.length > 0 ?
                        <div className='flex flex-col gap-5'>
                            {
                                cardData.map(data => <div
                                    key={data.id}
                                    className='bg-[#F9FAFC] rounded-2xl p-5 flex items-center justify-center lg:justify-between flex-wrap gap-5'>
                                    <div className='flex items-center gap-5'>
                                        <div className='border border-[#F2F2F2] rounded-[50%] w-12.5 h-12.5 flex items-center justify-center' >
                                            <img className='w-8 h-8 object-contain' src={data.icon} alt="" />
                                        </div>
                                        <div>
                                            <h6 className='text-[16px] lg:text-[20px] font-semibold text-[#101727]'>{data.name}</h6>
                                            <p className='text-[12px] lg:text-[16px] font-medium text-[#627382]'>${data.price}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <span
                                            onClick={() => handleDelete(data.id)}
                                            className='text-[12px] lg:text-[16px] font-bold text-[#FF3980] cursor-pointer'>Remove</span>
                                    </div>

                                </div>)
                            }
                            <div className='flex flex-wrap items-center justify-center lg:justify-between gap-5 mt-5'>
                                <p className='text-[12px] lg:text-[16px] text-[#627382]' >Total:</p>
                                <p className='text-[20px] lg:text-[24px] font-bold text-[#101727] '>${totalPrice}</p>
                            </div>
                            <button 
                            onClick={handleProceed}
                            className="w-full text-white font-bold text-[12px] lg:text-[16px] bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-full px-3.5 py-2.5 mt-5">Proceed to Checkout</button>
                        </div>

                        :
                        <div className='flex flex-col items-center justify-center gap-3'>

                            <FaShoppingCart className='text-[#627382] h-20 w-20' />

                            <p className='text-[12px] lg:text-[16px] font-medium text-[#627382]'>Your cart is empty</p>
                        </div>
                }



            </div>

        </div>
    );
};

export default Cart;