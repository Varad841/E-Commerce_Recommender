'use client';
import { useState, useEffect, Suspense } from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import HeroCarousel from '../components/HeroCarousel';
import { products as fallbackProducts } from '../data/products';
import { useSearchParams } from 'next/navigation';

function HomeContent() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  const searchParam = searchParams.get('search');
  const sortParam = searchParams.get('sort');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products');
        if (res.ok) {
          const data = await res.json();
          const normalizedData = data.map(p => ({ ...p, _id: String(p._id) }));
          setProducts(normalizedData);
        } else {
          throw new Error("Failed to fetch");
        }
      } catch (error) {
        console.error("API Error:", error);
        setProducts(fallbackProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    let result = [...products];

    if (categoryParam && categoryParam !== 'All') {
      result = result.filter(p => p.category === categoryParam);
    }

    if (searchParam) {
      const lowerTerm = searchParam.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(lowerTerm) ||
        p.description.toLowerCase().includes(lowerTerm) ||
        p.category.toLowerCase().includes(lowerTerm)
      );
    }

    if (sortParam) {
      if (sortParam === 'price_low') {
        result.sort((a, b) => a.price - b.price);
      } else if (sortParam === 'price_high') {
        result.sort((a, b) => b.price - a.price);
      } else if (sortParam === 'rating') {
        result.sort((a, b) => b.rating - a.rating);
      }
    }

    setFilteredProducts(result);
  }, [products, categoryParam, searchParam, sortParam]);

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
      <Navbar />

      <main className="container mx-auto py-4 px-4 flex flex-col md:flex-row">
        {/* Sidebar Filters */}
        {/* Sidebar Filters */}
        <aside className="hidden md:block w-64 mr-4 bg-white p-4 rounded shadow h-fit">
          <h3 className="font-bold text-lg mb-2">Categories</h3>
          <ul className="text-sm space-y-2">
            <li>
              <a href="/" className={`hover:text-amber-600 ${!categoryParam ? 'font-bold text-amber-600' : ''}`}>
                All Departments
              </a>
            </li>
            {Array.from(new Set(products.map(p => p.category))).sort().map((cat) => (
              <li key={cat}>
                <a
                  href={`/?category=${cat}`}
                  className={`hover:text-amber-600 ${categoryParam === cat ? 'font-bold text-amber-600' : ''}`}
                >
                  {cat}
                </a>
              </li>
            ))}
          </ul>

          <h3 className="font-bold text-lg mb-2 mt-4">Avg. Customer Review</h3>
          <div className="space-y-1 text-sm cursor-pointer">
            <div onClick={() => window.location.href = '/?sort=rating'} className="flex items-center hover:text-amber-600">
              <span className="text-yellow-500 text-lg">★★★★☆</span> & Up
            </div>
            <div onClick={() => window.location.href = '/?sort=rating'} className="flex items-center hover:text-amber-600">
              <span className="text-yellow-500 text-lg">★★★☆☆</span> & Up
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Header / Sort Bar */}
          <div className="flex justify-between items-center bg-white p-2 rounded shadow mb-4">
            <span className="text-sm">
              {filteredProducts.length} results {searchParam && <span>for <strong>"{searchParam}"</strong></span>}
            </span>
            <select
              className="border text-sm p-1 rounded bg-gray-100 focus:outline-none focus:ring-1 focus:ring-amber-500"
              onChange={(e) => {
                const url = new URL(window.location.href);
                url.searchParams.set('sort', e.target.value);
                window.location.href = url.toString();
              }}
              defaultValue={sortParam || 'featured'}
            >
              <option value="featured">Sort by: Featured</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="rating">Avg. Customer Review</option>
            </select>
          </div>

          {loading ? (
            <div className="text-center py-12">Loading products...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-12">No products found.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 animate-[fadeIn_0.5s_ease-in-out]">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}
