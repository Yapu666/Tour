"use client"; // Needed if using Next.js App Router

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
    const pathname = usePathname(); // ✅ Must be called at the top level
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    // Change Navbar background on scroll
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // ✅ Render different navbar for "/book" page
    if (pathname === "/book") {
        return (
            <header className="bg-blue-700 text-white py-4 shadow-lg fixed top-0 w-full z-50">
                <div className="container mx-auto flex justify-between items-center px-6">
                    <Link href="/">
                        <p className="text-3xl font-bold cursor-pointer hover:scale-110 transition">
                            Tour<span className="text-blue-300">Nest</span>
                        </p>
                    </Link>
                    <Link href="/">
                        <button className="bg-white text-black px-4 py-2 rounded-lg font-semibold shadow-md hover:bg-blue-300 transition">
                            Back to Home
                        </button>
                    </Link>
                </div>
            </header>
        );
    }

    // Default Navbar
    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
                isScrolled ? "bg-black shadow-md" : "bg-gradient-to-r bg-transparent"
            }`}
        >
            <div className="container mx-auto flex items-center justify-between py-4 px-6">
                {/* Logo */}
                <Link href="/">
                    <p className="text-3xl font-bold text-white cursor-pointer transform transition-transform duration-300 hover:scale-110">
                        Tour<span className="text-blue-300">Nest</span>
                    </p>
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex space-x-6 font-bold text-white">
                    {["About", "Destination", "News"].map((item) => (
                        <li key={item} className="transform transition-transform duration-200 hover:scale-110">
                            <Link href={`/${item.toLowerCase()}`} className="hover:text-blue-300">
                                {item}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Book Now Button */}
                <Link href="/book" className="hidden md:block">
                    <button className="bg-black text-white px-5 py-2 rounded-full font-semibold shadow-md transform transition-all duration-300 hover:bg-blue-500 hover:scale-110">
                        Book Now
                    </button>
                </Link>
                

                {/* Mobile Menu Button */}
                <button className="md:hidden text-white text-3xl" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? "✖" : "☰"} {/* Unicode icons for Open/Close */}
                </button>
            </div>

            {/* Mobile Navigation Menu */}
            {isOpen && (
                <div className="absolute top-16 left-0 w-full bg-transparent shadow-md md:hidden">
                    <ul className="flex flex-col text-white text-center py-4 space-y-3">
                        {[ "About", "Destination", "News"].map((item) => (
                            <li key={item} onClick={() => setIsOpen(false)}>
                                <Link href={`/${item.toLowerCase()}`} className="block py-2 hover:text-blue-300 transition">
                                    {item}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link href="/book">
                                <button className="bg-black text-blue-900 px-5 py-2 rounded-full font-semibold shadow-md transform transition-all duration-300 hover:bg-black hover:scale-110">
                                    Book Now
                                </button>
                            </Link>
                        </li>
                    </ul>
                </div>
            )}
        </header>
    );
};

export default Header;
