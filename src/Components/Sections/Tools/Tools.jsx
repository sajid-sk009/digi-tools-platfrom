import { use, useState } from "react";
import ToolsCard from "../ToolsCard/ToolsCard";
import Cart from "../Cart/Cart";

const Tools = ({ fetchPromises, cardData, setCardData }) => {
    const fetchData = use(fetchPromises)

    const [status, setStatus] = useState('products')


    return (
        <div className="w-11/12 mx-auto mt-20">
            <div className="text-center space-y-3">
                <h1 className="text-[#101727] font-extrabold text-[25px] lg:text-[48px]">Premium Digital Tools</h1>
                <p className="text-[12px] lg:text-[16px] text-[#627382] w-6/12 mx-auto">Choose from our curated collection of premium digital products designed to boost your productivity and creativity.</p>
                <div className="w-60 mx-auto border border-[#F6F6F6] rounded-full px-1.5 py-1 lg:px-6 lg:py-2.5">

                    <button
                        onClick={() => setStatus('products')}
                        className={`${status === 'products' ? 'bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-full text-white' : ''} font-bold text-[12px] lg:text-[16px]  px-3.5 py-2.5`}>Products</button>
                    <button
                        onClick={() => setStatus('cart')}
                        className={`${status === 'cart' ? 'bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-full text-white' : ''} font-bold text-[12px] lg:text-[16px]  px-3.5 py-2.5`}>Cart({cardData.length})</button>
                </div>
            </div>
            {
                status === 'products' ? <div>
                    <div className='w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center gap-5 mt-10'>
                        {
                            fetchData.map(item => <ToolsCard
                                cardData={cardData}
                                setCardData={setCardData}
                                key={item.id}
                                item={item}
                            />)
                        }

                    </div>
                </div> :
                    <Cart
                        cardData={cardData}
                        setCardData={setCardData}
                    />
            }


        </div>
    );
};

export default Tools;