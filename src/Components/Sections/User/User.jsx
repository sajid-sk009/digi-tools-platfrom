
const User = () => {
    return (
        <div className="bg-linear-to-r from-[#4F39F6] to-[#9514FA] lg:px-50 py-15 mt-20">
            <div className="w-10/12 mx-auto flex flex-col lg:flex-row justify-between items-center text-center gap-5">

                {/* Item 1 */}
                <div className="relative px-8">
                    <h2 className="text-[40px] lg:text-[60px] text-white font-extrabold">50K+</h2>
                    <p className="text-[14px] lg:text-[24px] font-medium text-white">Active Users</p>
                </div>
                <span className=" h-px lg:h-12 w-12 lg:w-px bg-white/40"></span>
                {/* Item 2 */}
                <div className="relative px-8">
                    <h2 className="text-[40px] lg:text-[60px] text-white font-extrabold">200+</h2>
                    <p className="text-[14px] lg:text-[24px] font-medium text-white">Premium Tools</p>

                    {/* line */}
                    
                </div>

                <span className=" h-px lg:h-12 w-12 lg:w-px bg-white/40"></span>

                {/* Item 3 */}
                <div className="px-8">
                    <h2 className="text-[40px] lg:text-[60px] text-white font-extrabold">4.9</h2>
                    <p className="text-[14px] lg:text-[24px] font-medium text-white">Rating</p>
                </div>

            </div>
        </div>
    );
};

export default User;