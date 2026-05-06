import digiToll from '../../../assets/DigiTools.png'
import cart from '../../../assets/shoppingCart.png'

const navData = [
    'Products', 'Features', 'Pricing', 'Testimonials', 'FAQ'
]

const Navbar = ({ cardData }) => {
    return (
        <div className='sticky top-0 z-999 bg-white shadow'>
            <div className="navbar lg:w-11/12 mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            className="menu menu-sm dropdown-content rounded-box z-1 mt-5 w-52 p-2 shadow bg-white">
                            {
                                navData.map((nav, idx) => <li
                                    key={idx}
                                ><a className='text-[12px] lg:text-[16px] text-[#101727] font-semibold '>{nav}</a></li>)
                            }
                        </ul>
                    </div>
                    <a className=" ">
                        <img className='w-15 h-5 lg:w-45 lg:h-10 object-contain' src={digiToll} alt="" />
                    </a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {
                            navData.map((nav, idx) => <li
                                key={idx}
                            ><a className='text-[12px] lg:text-[16px] text-[#101727] font-semibold hover:scale-110 hover:bg-transparent'>{nav}</a></li>)
                        }


                    </ul>
                </div>
                <div className="navbar-end space-x-3">
                    <div className='relative mr-5'>
                        <img className='size-5' src={cart} alt="" />
                        {
                            cardData.length > 0 ? <span className="badge badge-xs bg-red-500 rounded-full text-white indicator-item absolute bottom-3 left-3">{cardData.length}</span> : ''
                        }


                    </div>

                    <p className='text-[12px] lg:text-[16px] font-semibold text-[#101727]'>Login</p>
                    <a className="text-[10px] lg:text-[16px] text-white font-semibold px-1.5 py-1 lg:px-3.5 lg:py-2.5 rounded-[10000px] bg-linear-to-r from-[#4F39F6] to-[#9514FA]">Get started</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;