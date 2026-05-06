import React from 'react';
// import img from '../../../../public/products/design-tool.png'
import check from '../../../assets/Check.png'
import { toast } from 'react-toastify';

const ToolsCard = ({ item, cardData, setCardData }) => {
    const { description, features, icon, name, period, price, tag, tagType } = item || {};

    const handleBuyNow = (data) => {
        setCardData([...cardData, data]);
        toast.success('Added successfully');
    }


    return (
        <div>
            <div className='border border-[#F2F2F2] rounded-2xl p-5 space-y-2 hover:shadow-2xl'>
                <div className='flex items-center justify-between'>
                    <div className='border border-[#F2F2F2] rounded-[50%] w-12.5 h-12.5 flex items-center justify-center' >
                        <img className='w-8 h-8 object-contain' src={icon} alt="" />
                    </div>
                    <button className={`${tagType === 'best-seller' ? 'bg-[#FEF3C6] text-[#BB4D00]' : ''} ${tagType === 'popular' ? 'bg-[#E1E7FF] text-[#4F39F6]' : ''} ${tagType === 'new' ? 'bg-[#DBFCE7] text-[#0A883E]' : ''} rounded-full px-3 py-1.5  font-medium text-[12px] lg:text-[14px]`}>
                        {tag}
                    </button>
                </div>
                <h3 className='text-[20px] lg:text-[24px] font-bold text-[#101727]'>{name}</h3>
                <p className='text-[12px] lg:text-[14px] text-[#627382]'>{description}</p>
                <h4>
                    <span className='text-[20px] lg:text-[24px] font-bold text-[#101727] '>${price}</span>
                    <span className='text-[#627382] text-[12px] lg:text-[16px]'>/mo</span>
                </h4>
                <ul className='space-y-1'>
                    {
                        features?.map((text, idx) => <li
                            key={idx}
                            className='flex items-center gap-2'>
                            <img src={check} alt="" />
                            {text}
                        </li>)
                    }

                </ul>

                {
                    cardData.find(x => x.id === item.id)?.id ?
                        <button className=' w-full mx-auto text-white font-bold text-[12px] lg:text-[16px] bg-green-500 rounded-full px-3.5 py-2.5'>Added to cart!</button>
                        : <button
                            onClick={()=>handleBuyNow(item)}
                            className=" w-full mx-auto text-white font-bold text-[12px] lg:text-[16px] bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-full px-3.5 py-2.5 cursor-pointer ">Buy Now</button>
                }

            </div>

        </div>
    );
};

export default ToolsCard;