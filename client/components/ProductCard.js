'use client';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { addToast } = useToast();

    const handleAddToCart = () => {
        addToCart(product);
        addToast(`Added ${product.name} to cart!`);
    };

    return (
        <div className="border p-4 rounded-lg shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-white flex flex-col h-full group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="relative overflow-hidden mb-4 rounded-md">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
            </div>

            <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-600 transition-colors">{product.name}</h3>
            <p className="text-gray-600 mb-2 truncate">{product.description}</p>

            {/* Explanation Badge */}
            {product.explanation && (
                <div className="mb-3 text-sm text-indigo-700 bg-indigo-50 p-2 rounded border border-indigo-100 animate-pulse">
                    <strong>✨ AI Insight:</strong> {product.explanation}
                </div>
            )}

            <div className="flex flex-col mt-auto pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center mb-3">
                    <span className="text-xl font-bold text-gray-800">₹{product.price}</span>
                    {product.rating && <span className="text-yellow-500 text-sm">★ {product.rating}</span>}
                </div>

                <button
                    onClick={handleAddToCart}
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full hover:from-yellow-500 hover:to-orange-600 font-bold shadow-md hover:shadow-lg transition-all transform active:scale-95 flex items-center justify-center space-x-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                    <span>Add to Cart</span>
                </button>

                <Link
                    href={`/product/${product._id}`}
                    className="text-center mt-2 text-gray-400 hover:text-gray-600 text-xs font-medium hover:underline"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default ProductCard;
