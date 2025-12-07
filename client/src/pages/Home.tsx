import { useState } from 'react';
import { Heart, ShoppingCart, Search, User } from 'lucide-react';

/**
 * Design System: Furniro Furniture E-commerce
 * - Color Palette: Gold (#b88e2f), Dark Gray (#333333), Light Beige (#fff2e3)
 * - Typography: Poppins (primary), Montserrat (logo)
 * - Layout: Hero banner, category showcase, product grid, inspiration section, footer
 * - Spacing: Generous whitespace, 16px base unit
 */

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  images: string[];
}

const products: Product[] = [
  {
    id: '1',
    name: 'Syltherine',
    description: 'Stylish cafe chair',
    price: 2500000,
    originalPrice: 3500000,
    discount: 30,
    image: '/117-410.webp',
    images: ['/117-410.webp', '/117-411.webp', '/117-412.webp', '/117-415.webp', '/117-416.webp', '/117-420.webp', '/117-421.webp', '/117-422.webp'],
  },
  {
    id: '2',
    name: 'Leviosa',
    description: 'Stylish cafe chair',
    price: 2500000,
    image: '/I117-449;117-410.webp',
    images: ['/I117-449;117-410.webp', '/I117-449;117-411.webp', '/I117-449;117-412.webp', '/I117-449;117-415.webp', '/I117-449;117-416.webp', '/I117-449;117-420.webp', '/I117-449;117-421.webp'],
  },
  {
    id: '3',
    name: 'Lolito',
    description: 'Luxury big sofa',
    price: 7000000,
    originalPrice: 14000000,
    discount: 50,
    image: '/I117-450;117-410.webp',
    images: ['/I117-450;117-410.webp', '/I117-450;117-411.webp', '/I117-450;117-412.webp', '/I117-450;117-415.webp', '/I117-450;117-416.webp', '/I117-450;117-420.webp'],
  },
  {
    id: '4',
    name: 'Respiro',
    description: 'Outdoor bar stool',
    price: 500000,
    image: '/I117-453;117-410.webp',
    images: ['/I117-453;117-410.webp', '/I117-453;117-411.webp', '/I117-453;117-412.webp', '/I117-453;117-415.webp'],
  },
  {
    id: '5',
    name: 'Grifo',
    description: 'Night lamp',
    price: 1500000,
    image: '/I117-454;117-410.webp',
    images: ['/I117-454;117-410.webp', '/I117-454;117-411.webp', '/I117-454;117-412.webp'],
  },
  {
    id: '6',
    name: 'Muggo',
    description: 'Small mug',
    price: 150000,
    image: '/I117-455;117-411.webp',
    images: ['/I117-455;117-411.webp'],
  },
  {
    id: '7',
    name: 'Pingky',
    description: 'Cute bed set',
    price: 7000000,
    image: '/I117-456;117-410.webp',
    images: ['/I117-456;117-410.webp'],
  },
  {
    id: '8',
    name: 'Potty',
    description: 'Minimalist flower pot',
    price: 500000,
    image: '/117-503.webp',
    images: ['/117-503.webp'],
  },
];

function ProductCard({ product, showPopup = false }: { product: Product; showPopup?: boolean }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative w-full">
      <div className="relative overflow-hidden rounded-lg bg-gray-100 aspect-square">
        <img
          src={product.images[currentImageIndex]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.discount && (
          <div className="absolute top-6 right-6 w-12 h-12 bg-red-400 rounded-full flex items-center justify-center">
            <span className="text-white font-medium text-sm">-{product.discount}%</span>
          </div>
        )}
        {showPopup && (
          <div
            className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-6 opacity-0 hover:opacity-100 transition-opacity"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <button className="bg-white px-12 py-3 font-semibold text-yellow-700 hover:bg-gray-100 transition">
              Add to cart
            </button>
            <div className="flex gap-5 text-white">
              <button className="flex items-center gap-2 text-sm font-semibold hover:text-yellow-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C9.589 12.938 10 12.502 10 12c0-.502-.411-.938-1.316-1.342m0 2.684a3 3 0 110-2.684m9.108-6.342h-.015a6.713 6.713 0 110 13.426h.015" />
                </svg>
                Share
              </button>
              <button className="flex items-center gap-2 text-sm font-semibold hover:text-yellow-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Compare
              </button>
              <button className="flex items-center gap-2 text-sm font-semibold hover:text-yellow-600">
                <Heart className="w-4 h-4" />
                Like
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="bg-gray-50 p-4 mt-4">
        <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
        <p className="text-gray-600 text-sm mt-1">{product.description}</p>
        <div className="flex items-center gap-4 mt-3">
          <span className="text-xl font-semibold text-gray-800">Rp {product.price.toLocaleString('id-ID')}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">Rp {product.originalPrice.toLocaleString('id-ID')}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="w-full bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/117-355.webp" alt="Furniro" className="h-8 w-auto" />
            <h1 className="text-3xl font-bold text-gray-900 font-['Montserrat']">Furniro</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-900 font-medium hover:text-yellow-600 transition">Home</a>
            <a href="#" className="text-gray-900 font-medium hover:text-yellow-600 transition">Shop</a>
            <a href="#" className="text-gray-900 font-medium hover:text-yellow-600 transition">About</a>
            <a href="#" className="text-gray-900 font-medium hover:text-yellow-600 transition">Contact</a>
          </nav>
          <div className="flex items-center gap-6">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <User className="w-6 h-6 text-gray-900" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <Search className="w-6 h-6 text-gray-900" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <Heart className="w-6 h-6 text-gray-900" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition relative">
              <ShoppingCart className="w-6 h-6 text-gray-900" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-600 rounded-full"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative h-screen max-h-[800px] bg-gradient-to-r from-blue-100 to-blue-50 overflow-hidden">
        <img
          src="/117-361.webp"
          alt="Scandinavian interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 to-transparent"></div>
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-2xl">
            <div className="inline-block mb-4 px-4 py-2 bg-yellow-50 rounded-lg">
              <span className="text-yellow-700 font-semibold text-sm">New Arrival</span>
            </div>
            <h2 className="text-5xl sm:text-6xl font-bold text-yellow-700 mb-6 leading-tight">
              Discover Our New Collection
            </h2>
            <p className="text-gray-700 text-lg mb-8 max-w-xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
            </p>
            <button className="bg-yellow-700 hover:bg-yellow-800 text-white font-bold py-4 px-12 rounded transition">
              BUY NOW
            </button>
          </div>
        </div>
      </section>

      {/* Browse The Range */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Browse The Range</h2>
            <p className="text-gray-600 text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Dining Category */}
            <div className="relative rounded-lg overflow-hidden h-96 group cursor-pointer">
              <img
                src="/117-377.webp"
                alt="Dining"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition flex items-end justify-center pb-8">
                <h3 className="text-white text-2xl font-semibold">Dining</h3>
              </div>
            </div>

            {/* Living Category */}
            <div className="relative rounded-lg overflow-hidden h-96 group cursor-pointer bg-blue-50">
              <img
                src="/117-383.webp"
                alt="Living"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-blue-100/20 group-hover:bg-blue-100/30 transition flex items-end justify-center pb-8">
                <h3 className="text-gray-900 text-2xl font-semibold">Living</h3>
              </div>
            </div>

            {/* Bedroom Category */}
            <div className="relative rounded-lg overflow-hidden h-96 group cursor-pointer bg-gray-100">
              <img
                src="/117-388.webp"
                alt="Bedroom"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-gray-100/20 group-hover:bg-gray-100/30 transition flex items-end justify-center pb-8">
                <h3 className="text-gray-900 text-2xl font-semibold">Bedroom</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Our Products</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} showPopup={index === 1} />
            ))}
          </div>

          <div className="flex justify-center">
            <button className="border-2 border-yellow-700 text-yellow-700 hover:bg-yellow-700 hover:text-white font-semibold py-3 px-16 rounded transition">
              Show More
            </button>
          </div>
        </div>
      </section>

      {/* Inspiration Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">50+ Beautiful rooms inspiration</h2>
              <p className="text-gray-600 text-lg mb-8">
                Our designers already made a lot of beautiful prototypes of rooms that inspire you
              </p>
              <button className="bg-yellow-700 hover:bg-yellow-800 text-white font-bold py-3 px-8 rounded transition">
                Explore More
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="/117-474.webp" alt="Room 1" className="rounded-lg w-full h-64 object-cover" />
              <div className="flex flex-col gap-4">
                <img src="/117-475.webp" alt="Room 2" className="rounded-lg w-full h-32 object-cover" />
                <img src="/117-495.webp" alt="Room 3" className="rounded-lg w-full h-32 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Share Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Share your setup with #FuniroFurniture</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <img src="/117-496.webp" alt="Setup 1" className="rounded-lg w-full h-48 object-cover hover:scale-105 transition" />
            <img src="/117-497.webp" alt="Setup 2" className="rounded-lg w-full h-48 object-cover hover:scale-105 transition" />
            <img src="/117-498.webp" alt="Setup 3" className="rounded-lg w-full h-48 object-cover hover:scale-105 transition" />
            <img src="/117-499.webp" alt="Setup 4" className="rounded-lg w-full h-48 object-cover hover:scale-105 transition" />
            <img src="/117-500.webp" alt="Setup 5" className="rounded-lg w-full h-48 object-cover hover:scale-105 transition" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Funiro.</h3>
              <p className="text-gray-600 text-sm">
                400 University Drive Suite 200 Coral Gables,<br />
                FL 33134 USA
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-gray-500 font-semibold mb-4">Links</h4>
              <ul className="space-y-3 text-gray-900 text-sm">
                <li><a href="#" className="hover:text-yellow-700 transition">Home</a></li>
                <li><a href="#" className="hover:text-yellow-700 transition">Shop</a></li>
                <li><a href="#" className="hover:text-yellow-700 transition">About</a></li>
                <li><a href="#" className="hover:text-yellow-700 transition">Contact</a></li>
              </ul>
            </div>

            {/* Help */}
            <div>
              <h4 className="text-gray-500 font-semibold mb-4">Help</h4>
              <ul className="space-y-3 text-gray-900 text-sm">
                <li><a href="#" className="hover:text-yellow-700 transition">Payment Options</a></li>
                <li><a href="#" className="hover:text-yellow-700 transition">Returns</a></li>
                <li><a href="#" className="hover:text-yellow-700 transition">Privacy Policies</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-gray-500 font-semibold mb-4">Newsletter</h4>
              <div className="flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="Enter Your Email Address"
                  className="border-b border-gray-900 bg-transparent py-2 text-sm placeholder-gray-500 focus:outline-none"
                />
                <button className="text-gray-900 font-semibold text-sm hover:text-yellow-700 transition">
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-200 pt-8">
            <p className="text-gray-900 text-sm">
              2023 furino. All rights reverved
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
