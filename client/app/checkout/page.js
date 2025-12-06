'use client';
import { useState } from 'react';
import Navbar from '../../components/Navbar';
import { useCart } from '../../context/CartContext';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
    const { cart, clearCart } = useCart();
    const router = useRouter();
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [country, setCountry] = useState('');

    const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0).toFixed(2);

    const submitHandler = (e) => {
        e.preventDefault();
        // Mock Place Order
        alert('Order Placed Successfully!');
        clearCart();
        router.push('/');
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
            <Navbar />
            <div className="container mx-auto py-8 px-4">
                <h1 className="text-3xl font-bold mb-8">Checkout</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
                        <form onSubmit={submitHandler} className="bg-white p-6 rounded shadow">
                            <div className="mb-4">
                                <label className="block text-gray-700 mb-2">Address</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full border p-2 rounded"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 mb-2">City</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full border p-2 rounded"
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 mb-2">Postal Code</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full border p-2 rounded"
                                    value={postalCode}
                                    onChange={(e) => setPostalCode(e.target.value)}
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 mb-2">Country</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full border p-2 rounded"
                                    value={country}
                                    onChange={(e) => setCountry(e.target.value)}
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 transition font-bold"
                            >
                                Place Order (₹{total})
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
