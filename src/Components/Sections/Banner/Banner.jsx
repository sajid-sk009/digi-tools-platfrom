import dot from '../../../assets/dot.png'
import play from '../../../assets/Play.png'
import banner from '../../../assets/banner.png'
const Banner = () => {
    return (
        <div className="w-11/12 mx-auto flex flex-col lg:flex-row items-center justify-center lg:justify-between mt-20 gap-10">
            <div className='w-full lg:w-7/12 space-y-3 text-center lg:text-start'>
                <button className='w-full lg:w-5/12  flex items-center gap-2 justify-center 
                text-[12px] lg:text-[16px] font-medium bg-[#E1E7FF] rounded-full px-3 py-2'>
                    <img src={dot} alt="" />
                    <span className='bg-linear-to-r from-[#4F39F6]  to-[#9514FA] bg-clip-text text-transparent'>New: AI-Powered Tools Available</span>
                </button>
                <h1 className='text-[40px] lg:text-[72px] font-extrabold text-[#101727 lg:leading-22.5 text-center lg:text-start'>Supercharge Your Digital Workflow</h1>
                <p className='text-[12px] lg:text-[16px] text-[#627382] w-full lg:w-8/12'>Access premium AI tools, design assets, templates, and productivity
                    software—all in one place. Start creating faster today.Explore Products
                </p>
                <div className='flex items-center justify-center lg:justify-normal gap-2'>
                    <button className='text-[12px] lg:text-[16px] font-bold text-white px-1.5 py-1 lg:px-6 lg:py-2.5 rounded-[10000px] bg-linear-to-r from-[#4F39F6] to-[#9514FA]'>Explore Products</button>

                    <div className="p-px rounded-[10000px] bg-linear-to-r from-[#4F39F6] to-[#9514FA]">
                        <button className="flex items-center justify-center gap-2 bg-white text-[12px] lg:text-[16px] font-bold px-1.5 py-1 lg:px-6 lg:py-2.5 rounded-[10000px]">
                            <img src={play} alt="" />
                            <span className="bg-linear-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent">
                                Watch Demo
                            </span>
                        </button>
                    </div>

                </div>
            </div>

            <div>
                <img className=' shadow-2xl ' src={banner} alt="" />
            </div>


        </div>
    );
};

export default Banner;