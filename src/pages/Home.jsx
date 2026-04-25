import React, { useState } from 'react'
// import heroImage from './assets/hero-beach.png'
import './Hotel.css'
import { Link } from 'react-router-dom'

function Home() {
  const [checkIn, setCheckIn] = useState('Oct 12')
  const [checkOut, setCheckOut] = useState('Oct 18')
  const [destination, setDestination] = useState('Where to next?')
  const [travelers, setTravelers] = useState('2 guests')

  const destinations = [
    { name: 'Bangkok, Thailand', price: '$120', src: '/image/Home/IMG_20260425_143035_057.jpg' },
    { name: 'Tokyo, Japan', price: '$250', src: '/image/Home/IMG_20260425_143037_439.jpg' },
    { name: 'Paris, France', price: '$180', src: '/image/Home/IMG_20260425_143039_070.jpg' },
    { name: 'London, UK', price: '$210', src: '/image/Home/IMG_20260425_143041_185.jpg' },
  ]

  return (
    <div className='w-full'>
      {/* Hero Section */}
      <section className='w-full hero-section py-[80px] px-[24px]'>
        <div className='max-w-6xl mx-auto'>
          <h1 className='text-[56px] font-[700] text-[#0F172A] mb-[16px] leading-[1.2]'>
            Escape to Your Perfect
            <br />
            Paradise
          </h1>
          <p className='text-[18px] text-[#64748B] mb-[48px] max-w-2xl'>
            Unlock exclusive prices on over 2 million properties and flights across the globe.
          </p>

          {/* Search Bar */}
          <div className='flex flex-col md:flex-row bg-white rounded-[16px] shadow-lg overflow-hidden'>

            {/* Destination */}
            <div className='flex items-center gap-[12px] px-[16px] py-[14px] border-b md:border-b-0 md:border-r border-[#E2E8F0] flex-1'>
              <svg className='text-[#005CBD] flex-shrink-0' width='20' height='20' viewBox='0 0 20 20' fill='none'>
                <path d='M10 2C6.13 2 3 5.13 3 9c0 5.25 7 11 7 11s7-5.75 7-11c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z' fill='currentColor' />
              </svg>
              <div>
                <div className='text-[11px] font-[600] text-[#64748B] uppercase tracking-wide'>Destination</div>
                <div className='text-[14px] font-[500] text-[#191C22]'>{destination}</div>
              </div>
            </div>

            {/* Check-in */}
            <div className='flex items-center gap-[12px] px-[16px] py-[14px] border-b md:border-b-0 md:border-r border-[#E2E8F0] flex-1'>
              <svg className='text-[#005CBD] flex-shrink-0' width='20' height='20' viewBox='0 0 20 20' fill='none'>
                <path d='M16 2h-2V0h-2v2H8V0H6v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H4V7h12v9z' fill='currentColor' />
              </svg>
              <div>
                <div className='text-[11px] font-[600] text-[#64748B] uppercase tracking-wide'>Check-in</div>
                <div className='text-[14px] font-[500] text-[#191C22]'>{checkIn}</div>
              </div>
            </div>

            {/* Check-out */}
            <div className='flex items-center gap-[12px] px-[16px] py-[14px] border-b md:border-b-0 md:border-r border-[#E2E8F0] flex-1'>
              <svg className='text-[#005CBD] flex-shrink-0' width='20' height='20' viewBox='0 0 20 20' fill='none'>
                <path d='M16 2h-2V0h-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H4V7h12v9z' fill='currentColor' />
              </svg>
              <div>
                <div className='text-[11px] font-[600] text-[#64748B] uppercase tracking-wide'>Check-out</div>
                <div className='text-[14px] font-[500] text-[#191C22]'>{checkOut}</div>
              </div>
            </div>

            {/* Travelers */}
            <div className='flex items-center gap-[12px] px-[16px] py-[14px] border-b md:border-b-0 md:border-r border-[#E2E8F0] flex-1'>
              <svg className='text-[#005CBD] flex-shrink-0' width='20' height='20' viewBox='0 0 20 20' fill='none'>
                <path d='M10 10c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-3.5c0-2.33-4.67-3.5-7-3.5z' fill='currentColor' />
              </svg>
              <div>
                <div className='text-[11px] font-[600] text-[#64748B] uppercase tracking-wide'>Travelers</div>
                <div className='text-[14px] font-[500] text-[#191C22]'>{travelers}</div>
              </div>
            </div>

            {/* Button */}
            <div className='p-[12px]'>
              <Link to='/search' className='bg-[#005CBD] text-white text-[14px] font-[600] px-[24px] py-[12px] rounded-[8px] flex items-center justify-center w-full md:w-auto whitespace-nowrap hover:bg-[#004A9E] transition-colors'>
                Search
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className='w-full py-[80px] px-[24px] bg-white'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-[48px]'>
            {/* Feature 1 */}
            <div>
              <div className='mb-[16px] w-[48px] h-[48px] bg-blue-100 rounded-full flex items-center justify-center'>
                <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='#005CBD' strokeWidth='2'>
                  <path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'></path>
                </svg>
              </div>
              <h3 className='text-[18px] font-[600] text-[#0F172A] mb-[12px]'>Best Price Guarantee</h3>
              <p className='text-[14px] text-[#64748B] leading-[1.6]'>
                Find a lower price? We'll match it and give you a voucher for your next trip.
              </p>
            </div>

            {/* Feature 2 */}
            <div>
              <div className='mb-[16px] w-[48px] h-[48px] bg-blue-100 rounded-full flex items-center justify-center'>
                <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='#005CBD' strokeWidth='2'>
                  <circle cx='12' cy='12' r='1'></circle>
                  <path d='M12 1v6m8-2l-4.35 4.35m0 0l4.35 4.35M20 13l-6 6m0 0l-6-6m0 0L2 20'></path>
                  <circle cx='12' cy='12' r='10'></circle>
                </svg>
              </div>
              <h3 className='text-[18px] font-[600] text-[#0F172A] mb-[12px]'>24/7 Global Support</h3>
              <p className='text-[14px] text-[#64748B] leading-[1.6]'>
                Our world-class support team is here to help you anywhere, anytime in 40+ languages.
              </p>
            </div>

            {/* Feature 3 */}
            <div>
              <div className='mb-[16px] w-[48px] h-[48px] bg-blue-100 rounded-full flex items-center justify-center'>
                <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='#005CBD' strokeWidth='2'>
                  <path d='M9 11l3 3L22 4'></path>
                  <path d='M21 12a9 9 0 11-18 0 9 9 0 0118 0z'></path>
                </svg>
              </div>
              <h3 className='text-[18px] font-[600] text-[#0F172A] mb-[12px]'>Flexible Booking</h3>
              <p className='text-[14px] text-[#64748B] leading-[1.6]'>
                Life happens. Most of our properties offer free cancellation for peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Destinations Section */}
      <section className='w-full py-[80px] px-[24px] bg-[#F8FAFC]'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex justify-between items-center mb-[48px]'>
            <div>
              <h2 className='text-[40px] font-[700] text-[#0F172A] mb-[8px]'>Trending Destinations</h2>
              <p className='text-[16px] text-[#64748B]'>Handpicked favorites for your next adventure</p>
            </div>
            <button className='text-[#005CBD] font-[600] text-[14px] hover:underline'>View all</button>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[24px]'>
            {destinations.map((dest, idx) => (
              <Link to="/search" key={idx} className='bg-white rounded-[12px] overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer'>
                {/* <div className='h-[200px] bg-gradient-to-br from-blue-400 to-indigo-500'></div> */}
                <img src={dest.src} className='h-[200px] object-cover w-full' alt={idx} />
                <div className='p-[16px]'>
                  <div className='text-[12px] font-[600] text-[#005CBD] mb-[8px] uppercase'>TOP RATED</div>
                  <h3 className='text-[16px] font-[600] text-[#0F172A] mb-[8px]'>{dest.name}</h3>
                  <p className='text-[14px] text-[#64748B] font-[600]'>Starting from {dest.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Summer Sales Section */}
      <section className='w-full py-[80px] px-[24px] bg-gradient-to-r from-yellow-50 to-orange-50'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-[48px] items-center'>
            <div>
              <h2 className='text-[48px] font-[700] text-[#0F172A] mb-[16px]'>
                Summer Sales: Up to
                <br />
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className='text-[#EF4444]'>40% Off!</span>
                  <span className='sale-image-box' aria-hidden='true' />
                </div>
              </h2>
              <p className='text-[16px] text-[#64748B] mb-[32px]'>
                Exclusive member deals on flights and luxury hotels for your next summer getaway. Valid until Oct 31st.
              </p>
              <button className='bg-[#005CBD] text-white px-[32px] py-[12px] rounded-[8px] font-[600] hover:bg-[#004a9e] transition-colors'>
                Explore Deals
              </button>
            </div>
            <div className='sale-hero rounded-[16px] h-[300px]' aria-hidden='true' />
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className='w-full py-[80px] px-[24px] bg-white'>
        <div className='max-w-2xl mx-auto text-center'>
          <h2 className='text-[40px] font-[700] text-[#0F172A] mb-[16px]'>Join Club T-Goda</h2>
          <p className='text-[16px] text-[#64748B] mb-[48px]'>
            Get Travel Deals Directly
            <br />
            Subscribe to our newsletter and get early access to hidden gems and seasonal discounts. No spam, only adventure.
          </p>

          <div className='flex gap-[12px] flex-col sm:flex-row'>
            <input
              type='email'
              placeholder='Your email address'
              className='flex-1 px-[16px] py-[12px] border border-[#E2E8F0] rounded-[8px] font-[400] text-[14px] focus:outline-none focus:border-[#005CBD]'
            />
            <button className='bg-[#005CBD] text-white px-[32px] py-[12px] rounded-[8px] font-[600] hover:bg-[#004a9e] transition-colors whitespace-nowrap'>
              Subscribe Now
            </button>
          </div>

          <p className='text-[12px] text-[#64748B] mt-[16px]'>
            By subscribing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Home