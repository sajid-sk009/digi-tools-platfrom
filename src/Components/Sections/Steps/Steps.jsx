import React from 'react';
import user from '../../../assets/user.png'
import packageImg from '../../../assets/package.png'
import rocket from '../../../assets/rocket.png'
const cardData = [
    {
        "id": 1,
        "icon": user,
        "title": "Create Account",
        "description": "Sign up for free in seconds. No credit card required to get started."
    },
    {
        "id": 2,
        "icon": packageImg,
        "title": "Choose Products",
        "description": "Browse our catalog and select the tools that fit your needs."
    },
    {
        "id": 3,
        "icon": rocket,
        "title": "Start Creating",
        "description": "Download and start using your premium tools immediately."
    },
]

const Steps = () => {
    return (
        <div className='bg-[#F9FAFC] mt-10'>
            <div className='w-11/12 mx-auto text-center py-20 '>
                <h1 className='text-[30px] lg:text-[48px] font-extrabold text-[#101727]'>Get Started in 3 Steps</h1>
                <p className='text-[12px] lg:text-[16px] text-[#627382]'>Start using premium digital tools in minutes, not hours.</p>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-10 gap-5'>
                    {
                        cardData.map(item => <div
                            key={item.id}
                            className='bg-[#FFFFFF] border border-[#F1F1F1] rounded-2xl p-6 space-y-2'>
                            <div className=' flex items-center justify-end'>
                                
                                <div className='text-white text-[12px] lg:text-[14px] font-bold bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-[50%] w-10 h-10 flex items-center justify-center'>
                                    0{item.id}
                                </div>

                            </div>
                            <div className='flex items-center justify-center'>
                                <div className="relative w-20 h-20 lg:w-25 lg:h-25 rounded-full flex items-center justify-center ">

                                    {/* background */}
                                    <div className="absolute inset-0 bg-linear-to-r from-[#4F39F6] to-[#9514FA] opacity-10 rounded-full"></div>

                                    {/* image */}
                                    <img src={item.icon} alt="" className="relative z-10 w-10 h-10 lg:w-12 lg:h-12 object-contain" />

                                </div>
                                
                            </div>
                            
                            <h3 className='text-[20px] lg:text-[24px] font-bold text-[#101727]'>{item.title}</h3>
                            <p className='text-[12px] lg:text-[16px] text-[#627382]'>{item.description}</p>
                            

                        </div>)
                    }
                </div>

            </div>
        </div>
    );
};

export default Steps;