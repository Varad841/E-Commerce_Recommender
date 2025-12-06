'use client';
import { useState, useEffect, use } from 'react';
import Navbar from '../../../components/Navbar';
import { products as fallbackProducts } from '../../../data/products';
import { useCart } from '../../../context/CartContext';
import Link from 'next/link';

export default function ProductPage({ params: paramsPromise }) {
    // Unwrap params using React.use()
    const params = use(paramsPromise);
    const { id } = params;

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`http://localhost:5000/api/products/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setProduct(data);
                } else {
                    throw new Error("Failed to fetch");
                }
            } catch (error) {
                console.error("API Error, using fallback:", error);
                // Fallback
                const found = fallbackProducts.find(p => p._id === id);
                setProduct(found || null);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id]);

    if (loading) return <div className="text-center py-12">Loading...</div>;
    if (!product) return <div className="text-center py-12">Product not found</div>;

    return (
        <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
            <Navbar />
            <div className="container mx-auto py-8 px-4">
                <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Products</Link>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <div className="flex justify-center items-center">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full max-w-md object-contain rounded"
                        />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold mb-4 text-gray-800">{product.name}</h1>
                        <p className="text-gray-600 mb-6 text-lg">{product.description}</p>

                        <div className="border-t border-b py-4 my-4">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold text-gray-700">Price:</span>
                                <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
                            </div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold text-gray-700">Status:</span>
                                <span className={product.countInStock > 0 ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                                    {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                                </span>
                            </div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold text-gray-700">Rating:</span>
                                <span className="text-yellow-500 font-bold">{product.rating} / 5 ({product.numReviews} reviews)</span>
                            </div>
                        </div>

                        {product.countInStock > 0 && (
                            <button
                                onClick={() => addToCart(product)}
                                className="w-full bg-indigo-600 text-white py-3 rounded hover:bg-indigo-700 transition duration-200 mt-4 text-lg font-semibold"
                            >
                                Add to Cart
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
