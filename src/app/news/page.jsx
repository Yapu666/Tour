"use client"; // Needed in Next.js App Router

import { useState, useEffect } from "react";
import Link from "next/link";

function News() {
  const [products, setProducts] = useState([]); // State to store fetched data

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products.slice(0, 9))) // Get only 9 items
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <>
      {/* Hero Section with Fixed Background */}
      <div
        className="relative h-[50vh] bg-fixed bg-center bg-cover flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://t4.ftcdn.net/jpg/03/19/74/61/360_F_319746107_n99b20pTyXt8xYJXQqVBI5dJVttUANFn.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Latest News</h1>
          <p className="text-lg">Travel News from all over the world</p>
        </div>
      </div>

      {/* Display Products */}
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-center mb-6">Our News</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product) => (
            <li
              key={product.id}
              className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow border border-gray-200 list-none"
            >
              <Link href={`/news/${product.id}`}>
                <p className="block">
                  {/* Display product image with hover zoom effect */}
                  <div className="overflow-hidden rounded-t-lg">
                    <img
                      src={product.thumbnail || "/default-image.jpg"} // Use a fallback image
                      alt={product.title || "Product"}
                      className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                  <h2 className="text-xl font-semibold text-black hover:underline mt-3">
                    {product.title || "Unnamed Product"}
                  </h2>
                </p>
              </Link>
              <p className="text-gray-600 text-sm mt-2">
                {product.description
                  ? `${product.description.substring(0, 150)}...`
                  : "No description available."}
              </p>
            </li>
          ))}
        </div>
      </div>
    </>
  );
}

export default News;
