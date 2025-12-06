'use client';
import Navbar from '../../components/Navbar';
import Link from 'next/link';

export default function ProfilePage() {
    return (
        <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
            <Navbar />
            <div className="container mx-auto py-8 px-4">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">User Profile</h1>
                    <Link href="/" className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                        Logout
                    </Link>
                </div>

                <div className="bg-white p-6 rounded shadow mb-8">
                    <h2 className="text-2xl font-bold mb-4">User Info</h2>
                    <p><strong>Name:</strong> Varad User</p>
                    <p><strong>Email:</strong> user@example.com</p>
                    <p><strong>Admin:</strong> No</p>
                </div>

                <div className="bg-white p-6 rounded shadow">
                    <h2 className="text-2xl font-bold mb-4">Order History</h2>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b">
                                <th className="py-2">Order ID</th>
                                <th className="py-2">Date</th>
                                <th className="py-2">Total</th>
                                <th className="py-2">Paid</th>
                                <th className="py-2">Delivered</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Mock Orders */}
                            <tr className="border-b">
                                <td className="py-2">#9238472</td>
                                <td className="py-2">2023-12-01</td>
                                <td className="py-2">₹45.99</td>
                                <td className="py-2 text-green-600">Yes</td>
                                <td className="py-2 text-red-600">No</td>
                            </tr>
                            <tr className="border-b">
                                <td className="py-2">#1283749</td>
                                <td className="py-2">2023-11-20</td>
                                <td className="py-2">₹120.00</td>
                                <td className="py-2 text-green-600">Yes</td>
                                <td className="py-2 text-green-600">Yes</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
