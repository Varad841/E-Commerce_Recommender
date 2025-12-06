'use client';
import { useCart } from '../../context/CartContext';
import Navbar from '../../components/Navbar';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CartPage() {
    const { cart, removeFromCart, clearCart } = useCart();
    const router = useRouter();

    const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0).toFixed(2);

    const checkoutHandler = () => {
        router.push('/checkout');
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
            <Navbar />
            <div className="container mx-auto py-8 px-4">
                <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
                {cart.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-xl mb-4">Your cart is empty.</p>
                        <Link href="/" className="text-blue-600 hover:underline">Go Shopping</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-2">
                            {cart.map((item) => (
                                <div key={item.product._id} className="bg-white p-4 rounded shadow mb-4 flex items-center justify-between">
                                    <div className="flex items-center">
                                        <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover rounded mr-4" />
                                        <div>
                                            <Link href={`/product/${item.product._id}`} className="text-lg font-semibold hover:underline">
                                                {item.product.name}
                                            </Link>
                                            <p className="text-gray-600">₹{item.product.price}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <select
                                            value={item.quantity}
                                            onChange={(e) => console.log('Update Quantity not impl yet (simple version)')} // Could implement updateCart
                                            className="mr-4 border rounded p-1"
                                            disabled
                                        >
                                            <option>{item.quantity}</option>
                                        </select>
                                        <button
                                            onClick={() => removeFromCart(item.product._id)}
                                            className="text-red-600 hover:text-red-800"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="md:col-span-1">
                            <div className="bg-white p-6 rounded shadow">
                                <h2 className="text-xl font-bold mb-4">Summary</h2>
                                <div className="flex justify-between mb-4">
                                    <span>Subtotal ({cart.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
                                    <span>₹{total}</span>
                                </div>
                                <div className="border-t pt-4">
                                    <div className="flex justify-between font-bold text-xl mb-4">
                                        <span>Total</span>
                                        <span>₹{total}</span>
                                    </div>
                                    <button
                                        onClick={checkoutHandler}
                                        className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
                                    >
                                        Proceed to Checkout
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
