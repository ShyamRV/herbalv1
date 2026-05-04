"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Page() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return (
          <div className="space-y-16">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-green-600 via-green-500 to-emerald-600 text-white py-20">
              <div className="max-w-6xl mx-auto px-6 text-center">
                <h1 className="text-5xl md:text-6xl font-bold mb-6">Welcome to The Herbal World</h1>
                <p className="text-xl md:text-2xl mb-8 opacity-90">Discover the Power of Nature&rsquo;s Healing Herbs</p>
                <button 
                  onClick={() => setCurrentPage('products')}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
                >
                  Explore Our Products
                </button>
              </div>
            </section>

            {/* Features */}
            <section className="py-16 bg-white">
              <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-12 text-green-700">Why Choose Us?</h2>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg border border-green-100 hover:shadow-xl transition-shadow">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-green-700">100% Natural</h3>
                    <p className="text-gray-600">All our products are made from pure, organic herbs sourced directly from nature.</p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl shadow-lg border border-orange-100 hover:shadow-xl transition-shadow">
                    <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mb-6">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-orange-700">Quality Assured</h3>
                    <p className="text-gray-600">Every product undergoes rigorous quality testing to ensure purity and potency.</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl shadow-lg border border-blue-100 hover:shadow-xl transition-shadow">
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-6">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-blue-700">Fast Delivery</h3>
                    <p className="text-gray-600">Quick and reliable shipping to bring nature&rsquo;s goodness to your doorstep.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
              <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold mb-6">Start Your Wellness Journey Today</h2>
                <p className="text-xl mb-8 opacity-90">Join thousands of satisfied customers who have transformed their health naturally.</p>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
                >
                  Get In Touch
                </button>
              </div>
            </section>
          </div>
        );

      case 'services':
        return (
          <div className="space-y-16">
            <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
              <div className="max-w-6xl mx-auto px-6">
                <h1 className="text-5xl font-bold text-center mb-4 text-green-700">Our Services</h1>
                <p className="text-xl text-center text-gray-600 mb-12">Comprehensive herbal solutions for your wellness needs</p>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-green-500 hover:shadow-xl transition-shadow">
                    <h3 className="text-2xl font-bold mb-4 text-green-700">Herbal Consultations</h3>
                    <p className="text-gray-600 mb-4">Personalized guidance from our expert herbalists to find the right natural remedies for your specific health concerns.</p>
                    <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">Expert Advice</span>
                  </div>

                  <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-orange-500 hover:shadow-xl transition-shadow">
                    <h3 className="text-2xl font-bold mb-4 text-orange-700">Custom Blends</h3>
                    <p className="text-gray-600 mb-4">Tailored herbal formulations created specifically for your unique health requirements and preferences.</p>
                    <span className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold">Personalized</span>
                  </div>

                  <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-blue-500 hover:shadow-xl transition-shadow">
                    <h3 className="text-2xl font-bold mb-4 text-blue-700">Wellness Workshops</h3>
                    <p className="text-gray-600 mb-4">Educational sessions on herbal medicine, natural remedies, and holistic health practices.</p>
                    <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">Learn & Grow</span>
                  </div>

                  <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-green-500 hover:shadow-xl transition-shadow">
                    <h3 className="text-2xl font-bold mb-4 text-green-700">Bulk Orders</h3>
                    <p className="text-gray-600 mb-4">Special pricing and dedicated support for businesses and practitioners ordering in quantity.</p>
                    <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">Business Solutions</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-16 bg-gradient-to-r from-orange-500 to-amber-500 text-white">
              <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold mb-6">Need a Custom Solution?</h2>
                <p className="text-xl mb-8 opacity-90">Our team is ready to create the perfect herbal blend for you.</p>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="bg-white text-orange-600 font-semibold px-8 py-4 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
                >
                  Contact Us Today
                </button>
              </div>
            </section>
          </div>
        );

      case 'products':
        return (
          <div className="space-y-16">
            <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
              <div className="max-w-6xl mx-auto px-6">
                <h1 className="text-5xl font-bold text-center mb-4 text-green-700">Our Products</h1>
                <p className="text-xl text-center text-gray-600 mb-12">Premium quality herbal products for natural wellness</p>
                
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { name: 'Ashwagandha Root', desc: 'Adaptogenic herb for stress relief and energy', color: 'green', price: '$24.99' },
                    { name: 'Turmeric Capsules', desc: 'Powerful anti-inflammatory with curcumin', color: 'orange', price: '$19.99' },
                    { name: 'Blue Spirulina', desc: 'Nutrient-dense superfood powder', color: 'blue', price: '$29.99' },
                    { name: 'Ginger Root Extract', desc: 'Digestive support and immune booster', color: 'orange', price: '$16.99' },
                    { name: 'Green Tea Blend', desc: 'Antioxidant-rich daily wellness tea', color: 'green', price: '$14.99' },
                    { name: 'Elderberry Syrup', desc: 'Immune support with natural berries', color: 'blue', price: '$22.99' },
                  ].map((product, idx) => (
                    <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1">
                      <div className={`h-48 bg-gradient-to-br from-${product.color}-400 to-${product.color}-600 flex items-center justify-center`}>
                        <svg className="w-20 h-20 text-white opacity-80" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2 text-gray-800">{product.name}</h3>
                        <p className="text-gray-600 mb-4">{product.desc}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-2xl font-bold text-green-600">{product.price}</span>
                          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors">
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
              <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold mb-6">Looking for Something Specific?</h2>
                <p className="text-xl mb-8 opacity-90">We can source or create custom herbal products for your needs.</p>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
                >
                  Request Custom Product
                </button>
              </div>
            </section>
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-16">
            <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
              <div className="max-w-6xl mx-auto px-6">
                <h1 className="text-5xl font-bold text-center mb-4 text-green-700">Contact Us</h1>
                <p className="text-xl text-center text-gray-600 mb-12">We&rsquo;d love to hear from you</p>
                
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div className="bg-white p-6 rounded-2xl shadow-lg">
                      <h3 className="text-xl font-bold mb-4 text-green-700">Get In Touch</h3>
                      <form className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                          <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="Your name" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                          <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="your@email.com" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                          <textarea rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="How can we help you?"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors">
                          Send Message
                        </button>
                      </form>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 rounded-2xl shadow-lg text-white">
                      <h3 className="text-xl font-bold mb-4">Contact Information</h3>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span>123 Herbal Lane, Nature City, NC 12345</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          <span>+1 (555) 123-4567</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          <span>hello@theherbalworld.com</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-orange-500 to-amber-500 p-6 rounded-2xl shadow-lg text-white">
                      <h3 className="text-xl font-bold mb-4">Business Hours</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Monday - Friday</span>
                          <span className="font-semibold">9:00 AM - 6:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Saturday</span>
                          <span className="font-semibold">10:00 AM - 4:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sunday</span>
                          <span className="font-semibold">Closed</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-6 rounded-2xl shadow-lg text-white">
                      <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                      <div className="flex space-x-4">
                        <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                          </svg>
                        </a>
                        <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                          </svg>
                        </a>
                        <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        );

      default:
        return null;
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'products', label: 'Products' },
    { id: 'contact', label: 'Contact Us' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                The Herbal World
              </span>
            </div>
            
            <div className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`px-4 py-2 rounded-full font-semibold transition-all ${
                    currentPage === item.id
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile menu */}
            <div className="md:hidden">
              <select
                value={currentPage}
                onChange={(e) => setCurrentPage(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
              >
                {navItems.map((item) => (
                  <option key={item.id} value={item.id}>{item.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-green-800 to-emerald-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <span className="text-xl font-bold">The Herbal World</span>
              </div>
              <p className="text-green-100 text-sm">Bringing nature&rsquo;s healing power to your doorstep since 2020.</p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-green-100">
                <li><button onClick={() => setCurrentPage('home')} className="hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => setCurrentPage('services')} className="hover:text-white transition-colors">Services</button></li>
                <li><button onClick={() => setCurrentPage('products')} className="hover:text-white transition-colors">Products</button></li>
                <li><button onClick={() => setCurrentPage('contact')} className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-green-100 text-sm">
                <li>123 Herbal Lane</li>
                <li>Nature City, NC 12345</li>
                <li>+1 (555) 123-4567</li>
                <li>hello@theherbalworld.com</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Newsletter</h4>
              <p className="text-green-100 text-sm mb-4">Subscribe for herbal tips and offers</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-4 py-2 rounded-l-lg text-gray-800 focus:outline-none"
                />
                <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r-lg font-semibold transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-100 text-sm">
            <p>&copy; 2024 The Herbal World. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}