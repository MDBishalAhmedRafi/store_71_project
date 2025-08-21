'use client';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function ProductHighlights() {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  const products = [
    {
      title: 'Urban Jacket',
      image: 'https://i.ibb.co.com/3Yz8sZP/urban-jacket.jpg',
      price: '$129',
    },
    {
      title: 'Minimal Sneakers',
      image: 'https://i.ibb.co.com/6ZLZfKp/minimal-sneakers.jpg',
      price: '$89',
    },
    {
      title: 'Layered Hoodie',
      image: 'https://i.ibb.co.com/2YgJXzF/layered-hoodie.jpg',
      price: '$99',
    },
  ];

  return (
    <section className="px-6 md:px-12 py-16 bg-gray-50">
      <h2
        className="text-3xl md:text-4xl font-bold text-center mb-12"
        data-aos="fade-up"
      >
        Product Highlights
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >
            <div className="relative h-64 w-full">
              <img
                src={product.image}
                alt={product.title}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
              <p className="text-gray-600 mb-4">{product.price}</p>
              <button className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition">
                View Product
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
