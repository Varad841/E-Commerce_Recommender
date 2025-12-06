'use client';
import { useState, useEffect } from 'react';

const slides = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop',
        title: 'Big Sale on Electronics',
        subtitle: 'Up to 50% off on premium brands'
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop',
        title: 'New Fashion Collection',
        subtitle: 'Discover the latest trends for the season'
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=2070&auto=format&fit=crop',
        title: 'Upgrade Your Home',
        subtitle: 'Furniture, Decor, and more'
    }
];

export default function HeroCarousel() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 5000); // 5 seconds

        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrent(current === slides.length - 1 ? 0 : current + 1);
    };

    const prevSlide = () => {
        setCurrent(current === 0 ? slides.length - 1 : current - 1);
    };

    return (
        <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden mb-6 group">
            {/* Slides */}
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out
                        ${index === current ? 'opacity-100' : 'opacity-0'}
                    `}
                >
                    <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>

                    {/* Content */}
                    <div className="absolute bottom-10 left-10 text-white p-4">
                        <h2 className="text-3xl md:text-5xl font-bold mb-2 drop-shadow-md">{slide.title}</h2>
                        <p className="text-lg md:text-2xl mb-4 drop-shadow-sm">{slide.subtitle}</p>
                        <button className="bg-yellow-400 text-black font-bold py-2 px-6 rounded hover:bg-yellow-500 transition shadow-lg">
                            Shop Now
                        </button>
                    </div>
                </div>
            ))}

            {/* Arrows */}
            <button
                onClick={prevSlide}
                className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-transparent border-2 border-white text-white p-2 rounded-full hover:bg-white hover:text-black transition opacity-0 group-hover:opacity-100"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            </button>
            <button
                onClick={nextSlide}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-transparent border-2 border-white text-white p-2 rounded-full hover:bg-white hover:text-black transition opacity-0 group-hover:opacity-100"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 
                            ${index === current ? 'bg-yellow-400 w-6' : 'bg-white opacity-50'}
                        `}
                    />
                ))}
            </div>
        </div>
    );
}
