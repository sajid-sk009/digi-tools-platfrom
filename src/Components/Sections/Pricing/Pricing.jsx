import React from 'react';
import check from '../../../assets/Check.png'
import whiteCheck from '../../../assets/whiteCheck.png';

const pricingData = [
    {
        "id": 1,
        "status": "Starter",
        "title": "Perfect for getting started",
        "price": "$0",
        "features": [
            'Access to 10 free tools',
            'Basic templates',
            'Community support',
            '1 project per month'
        ]
    },
    {
        "id": 2,
        "status": "Pro",
        "title": "Best for professionals",
        "price": "$29",
        "features": [
            'Access to all premium tools',
            'Unlimited templates',
            'Priority support',
            'Unlimited projects',
            'Cloud sync',
            'Advanced analytics'
        ]
    },
    {
        "id": 3,
        "status": "Enterprise",
        "title": "For teams and businesses",
        "price": "$99",
        "features": [
            'Everything in Pro',
            'Team collaboration',
            'Custom integrations',
            'Dedicated support',
            'SLA guarantee',
            'Custom branding'
        ]
    },
]

const Pricing = () => {
    return (
        <div className='w-11/12 mx-auto py-10 space-y-3'>
            <h1 className='text-[38px] lg:text-[48px] font-extrabold text-[#101727] text-center mt-10'>Simple, Transparent Pricing</h1>
            <p className='text-[12px] lg:text-[16px] text-center text-[#627382]'>Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-10'>
                {
                    pricingData.map(item => <div
                        key={item.id}
                        className={`${item.status === 'Pro' ? "bg-linear-to-r from-[#4F39F6] to-[#9514FA] text-white relative " : ''}bg-[#F9FAFC] border border-[#F2F2F2] rounded-2xl p-6 space-y-3`}>
                        <h4 className={`text-[20px] lg:text-[24px] font-bold ${item.status === 'Pro' ? 'text-white' : ''} text-[#101727]`}>{item.status}</h4>
                        <p className={`text-[12px] lg:text-[16px] text-[#627382]  ${item.status === 'Pro' ? 'text-white' : ''}`}>{item.title}</p>
                        <p>
                            <span className={`text-[#101727] text-[30px] lg:text-[40px] font-bold  ${item.status === 'Pro' ? 'text-white' : ''}`}>{item.price}</span>
                            <span className={`text-[#627382] text-16px lg:text-[20px] ${item.status === 'Pro' ? 'text-white' : ''}`}>/month</span>
                        </p>
                        <ul className='h-40'>
                            {
                                item.features.map((feature,idx)=><li 
                                key={idx}
                                className={`text-[12px] lg:text-[16px] text-[#627382] flex items-center gap-1  ${item.status === 'Pro' ? 'text-white' : ''}`}>
                                {item.status==='Pro'?<img  src={whiteCheck} alt="" />:<img  src={check} alt="" />}
                                
                               {feature}
                            </li>)
                            }
                        </ul>
                        {
                           item.status==='Pro'? <button className='bg-[#FEF3C6] px-3 py-1.2 rounded-full text-[12px] lg:text-[14px] font-medium text-[#BB4D00] absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-1/2'>Most Popular</button>:''
                        }
                        <button className={`w-full  font-bold text-[12px] lg:text-[16px]  rounded-full px-3.5 py-2.5 ${item.status === 'Pro' ? 'bg-white text-[#4F39F6]' : 'bg-linear-to-r from-[#4F39F6] to-[#9514FA] text-white'} `}>Get Started Free</button>

                        

                    </div>)
                }
            </div>
        </div>
    );
};

export default Pricing;