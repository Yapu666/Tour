import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <>
      <div className="image-wrapper">
        <section className='container '>
          <div className=' text-center pt-5'>
            <div className='head-text'>
              <h1 className=' text-7xl text-white py-6 font-bold  '>Explore the Beauty <br /> of the Beautiful World</h1>

              <button className='btn my-5 text-white p-2'>    <Link href="/about"> Explore Now </Link> </button>

            </div>
            <div>

            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default page
