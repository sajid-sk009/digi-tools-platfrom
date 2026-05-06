import React from 'react';

const Workflow = () => {
    return (
        <div className='bg-linear-to-r from-[#4F39F6] to-[#9514FA]  py-30'>
            <div className='11/12 mx-auto space-y-3'  >
                <h1 className='text-[30px] lg:text-[40px] font-extrabold text-white text-center '>Ready to Transform Your Workflow?</h1>
                <p className='w-full lg:w-7/12 mx-auto text-[12px] lg:text-[16px] text-white text-center'>Join thousands of professionals who are already using Digitools to work smarter. Start your free trial today.</p>
                <div className='flex flex-row items-center justify-center gap-3 mt-10'>
                    <button className="font-bold text-[12px] lg:text-[16px] bg-white  text-[#4F39F6] rounded-full px-3.5 py-2.5">Explore Products</button>
                    <button className="font-bold text-[12px] lg:text-[16px] text-white  border border-white rounded-full px-3.5 py-2.5">View Pricing</button>
                </div>
                <p className='text-[12px] lg:text-[16px] text-white text-center'>14-day free trial • No credit card required • Cancel anytime</p>

            </div>

        </div>
    );
};

export default Workflow;