import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Nav() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav className='fixed w-full bg-[#FFFFFFCC] shadow-sm shadow-gray-200 z-5000 backdrop-blur-xl'>
            <div className='flex h-[65px] justify-between items-center px-[24px]'>

                {/* Left */}
                <div className='flex items-center gap-[32px]'>
                    <Link to='/' className='text-[#2563EB] font-[900] text-[24px] -tracking-[1.2px]'>
                        T-Goda
                    </Link>
                    {/* Desktop menu */}
                    <div className='hidden md:flex items-center text-[14px] gap-[24px] font-[600] text-[#475569]'>
                        <div className='pb-[4px] text-[#2563EB] border-b-[2px] border-[#2563EB]'>Hotels</div>
                        <div>Flights</div>
                        <div>Bundles</div>
                        <div>Activities</div>
                    </div>
                </div>

                {/* Right */}
                <div className='flex items-center gap-[16px] font-[600]'>
                    <div className='hidden md:flex items-center gap-[16px]'>
                        <div className='px-[16px] py-[8px] text-[#475569] cursor-pointer'>Sign In</div>
                        <div className='px-[16px] py-[8px] bg-[#005CBD] rounded-[8px] text-white cursor-pointer'>Create Account</div>
                    </div>

                    {/* Hamburger - mobile only */}
                    <button className='md:hidden flex flex-col gap-[5px]' onClick={() => setMenuOpen(!menuOpen)}>
                        <span className={`w-[22px] h-[2px] bg-[#475569] transition-all ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                        <span className={`w-[22px] h-[2px] bg-[#475569] transition-all ${menuOpen ? "opacity-0" : ""}`} />
                        <span className={`w-[22px] h-[2px] bg-[#475569] transition-all ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
                    </button>
                </div>
            </div>

            {/* Mobile dropdown */}
            {menuOpen && (
                <div className='md:hidden flex flex-col px-[24px] pb-[16px] gap-[12px] border-t border-gray-100'>
                    {["Hotels", "Flights", "Bundles", "Activities"].map((item, i) => (
                        <div key={item} className={`text-[14px] font-[600] py-[8px] ${i === 0 ? "text-[#2563EB]" : "text-[#475569]"}`}>
                            {item}
                        </div>
                    ))}
                    <div className='flex flex-col gap-[8px] pt-[8px] border-t border-gray-100'>
                        <div className='px-[16px] py-[8px] text-[#475569] font-[600] text-center border border-gray-200 rounded-[8px]'>Sign In</div>
                        <div className='px-[16px] py-[8px] bg-[#005CBD] rounded-[8px] text-white font-[600] text-center'>Create Account</div>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Nav