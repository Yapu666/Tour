'use client'

import Link from 'next/link'


export default function Footer() {
  return (
    <footer className="bg-gray-100 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Name */}
        <div>
          <h3 className="text-xl font-bold mb-4">Tour <span className='text-blue-500'> Nest </span> </h3>
          <p className="text-gray-600">
            Explore the Beauty
            of the Beautiful World
          </p>
        </div>
        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Links</h4>
          <nav className="space-y-2">
            <Link
              href="/"
              className="block text-gray-600 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block text-gray-600 hover:text-blue-600 transition-colors"
            >
              About
            </Link>
            <Link
              href="/destination"
              className="block text-gray-600 hover:text-blue-600 transition-colors"
            >
              Destinations
            </Link>
            <Link
              href="/news"
              className="block text-gray-600 hover:text-blue-600 transition-colors"
            >
              News
            </Link>
          </nav>
        </div>

        {/* Contact Information */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
          <div className="space-y-3">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-gray-600">
                Kirtipur, Kathmandu, Nepal
              </span>
            </div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-gray-600">
                test@tournest.com
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="container mx-auto px-4 mt-8 pt-4 border-t text-center">
        <p className="text-gray-500">
          © {new Date().getFullYear()} TourNest Travel. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}