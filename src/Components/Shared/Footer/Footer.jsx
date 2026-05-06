import React from 'react';
import footerImg from '../../../assets/footer.png'
import insta from '../../../assets/instagram.png'
import fb from '../../../assets/fb.png';
import x from '../../../assets/x.png'

const Footer = () => {
    return (
        <div className='bg-[#101727]  pt-30 pb-7'>
            <div className='w-11/12 mx-auto '>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5  text-center lg:text-start'>
                    <div className='space-y-2 col-span-1 lg:col-span-2 w-full lg:w-10/12'>
                        <img className=' pl-22 lg:pl-0' src={footerImg} alt="" />
                        <p className='text-[12px] lg:text-[16px] text-white'>Premium digital tools for creators, professionals, and businesses. Work smarter with our suite of powerful tools.</p>
                    </div>
                    <div className='space-y-2'>
                        <h5 className='text-[16px] lg:text-[20px] font-medium text-white'>Product</h5>
                        <p className='text-[12px] lg:text-[16px] text-white'>Features</p>
                        <p className='text-[12px] lg:text-[16px] text-white'>Pricing</p>
                        <p className='text-[12px] lg:text-[16px] text-white'>Templates</p>
                        <p className='text-[12px] lg:text-[16px] text-white'>Integrations</p>

                    </div>
                    <div className='space-y-2'>
                        <h5 className='text-[16px] lg:text-[20px] font-medium text-white'>Company</h5>
                        <p className='text-[12px] lg:text-[16px] text-white'>About</p>
                        <p className='text-[12px] lg:text-[16px] text-white'>Blog</p>
                        <p className='text-[12px] lg:text-[16px] text-white'>Careers</p>
                        <p className='text-[12px] lg:text-[16px] text-white'>Press</p>

                    </div>
                    <div className='space-y-2'>
                        <h5 className='text-[16px] lg:text-[20px] font-medium text-white'>Resources</h5>
                        <p className='text-[12px] lg:text-[16px] text-white'>Documentation</p>
                        <p className='text-[12px] lg:text-[16px] text-white'>Help Center</p>
                        <p className='text-[12px] lg:text-[16px] text-white'>Community</p>
                        <p className='text-[12px] lg:text-[16px] text-white'>Contact</p>

                    </div>

                    <div className='space-y-2 '>
                        <h5 className='text-[16px] lg:text-[20px] font-medium text-white'>Social Links</h5>
                        <div className='flex items-center justify-center lg:justify-normal gap-3'>
                            <div className='bg-white p-2.5 w-10 h-10 rounded-[50%]'>
                                <img src={insta} alt="" />

                            </div>
                            <div className='bg-white p-2.5 w-10 h-10 rounded-[50%]'>
                                <img src={fb} alt="" />

                            </div>
                            <div className='bg-white p-2.5 w-10 h-10 rounded-[50%]'>
                                <img src={x} alt="" />

                            </div>
                        </div>
                    </div>

                </div>
                <div className='mt-15'>
                    <hr className='w-full  h-[1.5px] bg-[#E5E7EB]' />
                    <div className='flex flex-wrap mt-5 items-center justify-between'>
                        <p className='text-[12px] lg:text-[16px] text-white'>© 2026 Digitools. All rights reserved.</p>
                        <div className='flex items-center gap-5'>
                            <p className='text-[12px] lg:text-[16px] text-white'>Privacy Policy</p>
                            <p className='text-[12px] lg:text-[16px] text-white'>            Terms of Service</p>
                            <p className='text-[12px] lg:text-[16px] text-white'>        Cookies</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Footer;