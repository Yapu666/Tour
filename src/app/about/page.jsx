import React from 'react';
import Link from 'next/link';

function Page() {
  return (

    <div className="bg-gray-100 min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-cover bg-center h-[80vh]" style={{ backgroundImage: "url('https://mountainlodgesofnepal.com/wp-content/uploads/2021/09/ex-eve-mirror-on-mountain-e1631431059958.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 text-center text-white flex flex-col justify-center items-center h-full">

          <h1 className="text-5xl font-bold mb-4">Welcome to Tour Nest</h1>
          <p className="text-lg mb-6">
            Your journey begins here. Explore the world's most breathtaking destinations with us.
          </p>
          <Link href="/destination">
            <p className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Explore Destinations
            </p>
          </Link>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-16 px-6 sm:px-12 bg-white">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gray-100 p-6 rounded-lg shadow-md text-center">
            <h3 className="text-xl font-semibold mb-4">Flight Bookings</h3>
            <img width="100px" className='items-center justify-center' src='https://www.pngmart.com/files/21/Air-Ticket-PNG-Picture.png'></img>
            <p className="text-gray-600">
              Get the best deals on international and domestic flights.
            </p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg shadow-md text-center">

            <h3 className="text-xl font-semibold mb-4">Hotel Reservations</h3>
            <img width="100px" className='items-center justify-center' src='https://png.pngtree.com/png-clipart/20211116/original/pngtree-hotel-online-booking-concept-illustration-girl-luggage-png-image_6939849.png'></img>

            <p className="text-gray-600">
              Luxury and budget-friendly stays at your fingertips.
            </p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg shadow-md text-center">

            <h3 className="text-xl font-semibold mb-4">Tour Packages</h3>
            <img width="100px" className='items-center justify-center' src='https://static.thenounproject.com/png/188668-200.png'></img>

            <p className="text-gray-600">
              Customizable tours to suit your travel needs and budget.
            </p>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-16 px-6 sm:px-12 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">What Our Customers Say</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Review 1 */}
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/219/219983.png"
              alt="Sarah K."
              className="w-70 h-50 rounded-full mx-auto mb-4"
            />
            <p className="text-gray-600 italic mb-4">
              "TourNest is amazing. Highly recommend!"
            </p>
            <p className="text-gray-800 font-bold">- Sarah K.</p>
          </div>

          {/* Review 2 */}
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/219/219983.png"
              alt="Mark T."
              className="w-70 h-50 rounded-full mx-auto mb-4"
            />
            <p className="text-gray-600 italic mb-4">
              "Excellent service and great deals on flights. Will book again!"
            </p>
            <p className="text-gray-800 font-bold">- Mark T.</p>
          </div>

          {/* Review 3 */}
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/219/219983.png"
              alt="Emily R."
              className="w-70 h-50 rounded-full mx-auto mb-4"
            />
            <p className="text-gray-600 italic mb-4">
              "Loved the personalized tour packages. They made planning stress-free."
            </p>
            <p className="text-gray-800 font-bold">- Emily R.</p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Page;
