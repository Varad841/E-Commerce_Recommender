'use client';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const Navbar = () => {
    const { cart } = useCart();
    const [searchTerm, setSearchTerm] = useState('');
    const router = useRouter();

    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const handleSearch = (e) => {
        e.preventDefault();
        router.push(`/?search=${searchTerm}`);
    };

    return (
        <nav className="text-white" style={{ backgroundColor: '#131921' }}>
            <div className="container mx-auto flex items-center justify-between p-2 flex-wrap">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold mr-4 flex items-center mb-2 sm:mb-0">
                    <span className="text-white">Amazon</span>
                    <span className="text-yellow-500 text-sm ml-1 pt-2">Clone</span>
                </Link>

                {/* Search Bar */}
                <div className="flex-grow max-w-3xl mx-4 mb-2 sm:mb-0 order-last sm:order-none w-full sm:w-auto">
                    <form onSubmit={handleSearch} className="flex">
                        <select className="bg-gray-100 text-gray-700 text-xs p-2 rounded-l-md border-r border-gray-300 focus:outline-none hidden md:block">
                            <option>All</option>
                            <option>Electronics</option>
                            <option>Clothing</option>
                            <option>Home</option>
                        </select>
                        <input
                            type="text"
                            className="w-full p-2 text-black focus:outline-none"
                            placeholder="Search Amazon"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button type="submit" className="bg-yellow-400 hover:bg-yellow-500 text-black p-2 px-4 rounded-r-md">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                    </form>
                </div>

                {/* Right Links */}
                <div className="flex items-center space-x-6 text-sm">
                    <Link href="/profile" className="hover:border-white border border-transparent p-1 rounded">
                        <div className="text-xs text-gray-300 mt-1">Hello, Guest</div>
                        <div className="font-bold">Account & Lists</div>
                    </Link>

                    <Link href="/cart" className="flex items-end hover:border-white border border-transparent p-1 rounded relative">
                        <div className="relative">
                            <span className="absolute -top-1 left-2 bg-yellow-400 text-black font-bold rounded-full h-5 w-5 flex items-center justify-center text-xs">
                                {cartCount}
                            </span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <span className="font-bold ml-1 hidden md:block">Cart</span>
                    </Link>
                </div>
            </div>

            {/* Sub-nav (optional, to mimic Amazon's 'All', 'Today's Deals' etc) */}
            <div className="bg-gray-700 text-white text-sm p-2 px-4 flex space-x-4 overflow-x-auto" style={{ backgroundColor: '#232f3e' }}>
                <button className="flex items-center font-bold">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                    All
                </button>
                <Link href="/?category=Electronics">Electronics</Link>
                <Link href="/?category=Clothing">Fashion</Link>
                <Link href="/?category=Home">Home</Link>
                <Link href="/?category=Books">Books</Link>
                <Link href="/?category=Jewelery">Jewelry</Link>
            </div>
        </nav>
    );
};

export default Navbar;
