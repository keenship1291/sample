'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductScroll from '@/components/ProductScroll';
import ProductTextOverlays from '@/components/ProductTextOverlays';
import { products } from '@/data/products';

export default function Home() {
  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentProduct = products[currentProductIndex];

  const switchProduct = useCallback((newIndex: number) => {
    if (newIndex === currentProductIndex || isTransitioning) return;

    setIsTransitioning(true);

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Delay product switch to allow scroll
    setTimeout(() => {
      setCurrentProductIndex(newIndex);
      setIsTransitioning(false);
    }, 500);
  }, [currentProductIndex, isTransitioning]);

  const nextProduct = () => {
    const nextIndex = (currentProductIndex + 1) % products.length;
    switchProduct(nextIndex);
  };

  const prevProduct = () => {
    const prevIndex = (currentProductIndex - 1 + products.length) % products.length;
    switchProduct(prevIndex);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextProduct();
      if (e.key === 'ArrowLeft') prevProduct();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentProductIndex, isTransitioning]);

  return (
    <main className="relative min-h-screen bg-black overflow-x-hidden">
      {/* Animated Background Gradient */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentProduct.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className={`fixed inset-0 bg-gradient-to-br ${currentProduct.gradient} opacity-30 z-0`}
        />
      </AnimatePresence>

      {/* Navbar */}
      <Navbar />

      {/* Product Experience */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentProduct.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          {/* Scrollytelling Section */}
          <section className="relative">
            <ProductScroll imageFolder={currentProduct.imageFolder} />
            <ProductTextOverlays textSections={currentProduct.textSections} />
          </section>

          {/* Product Details Section */}
          <section id="collection" className="relative z-20 py-24 px-4 md:px-8 bg-gradient-to-b from-transparent via-black/90 to-black">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <span className="text-amber-400 text-sm uppercase tracking-[0.3em] mb-4 block">
                  {currentProduct.tagline}
                </span>
                <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
                  {currentProduct.name}
                </h2>
                <p className="text-6xl md:text-8xl font-bold gradient-text">
                  {currentProduct.price}
                </p>
              </motion.div>

              {/* Features Grid */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
              >
                {[
                  { icon: '🎨', title: 'Handwoven Artistry', desc: 'Each piece takes 15-30 days to craft by master weavers' },
                  { icon: '✨', title: 'Pure Materials', desc: '100% authentic silk with real gold/silver zari work' },
                  { icon: '📜', title: 'GI Certified', desc: 'Geographical Indication certified for authenticity' },
                ].map((feature, i) => (
                  <div
                    key={i}
                    className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 
                               hover:bg-white/10 transition-all duration-300"
                  >
                    <span className="text-4xl mb-4 block">{feature.icon}</span>
                    <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-400">{feature.desc}</p>
                  </div>
                ))}
              </motion.div>

              {/* CTA Section */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <a
                  href={`https://wa.me/919876543210?text=Hi!%20I'm%20interested%20in%20the%20${encodeURIComponent(currentProduct.name)}%20saree%20priced%20at%20${encodeURIComponent(currentProduct.price)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-amber-500 to-amber-600 
                             text-black font-bold text-lg rounded-full glow-button
                             hover:from-amber-400 hover:to-amber-500 transition-all duration-300
                             shadow-lg shadow-amber-500/30"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Order on WhatsApp
                </a>
                <p className="text-gray-500 text-sm mt-4">
                  Free shipping on orders above ₹10,000
                </p>
              </motion.div>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="relative z-20 py-24 px-4 md:px-8 bg-black">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                  Our Story
                </h2>
                <p className="text-xl text-gray-400 leading-relaxed mb-8">
                  For over three decades, Neeraj Enterprises has been at the forefront of
                  preserving India&apos;s rich textile heritage. We work directly with master
                  weavers from Varanasi, Kanchipuram, and Chanderi to bring you authentic,
                  handcrafted sarees that tell stories of tradition and craftsmanship.
                </p>
                <p className="text-lg text-gray-500 leading-relaxed">
                  Every saree in our collection is personally curated, quality-checked,
                  and comes with a certificate of authenticity. We believe in fair trade
                  practices that support the artisan communities who create these masterpieces.
                </p>
              </motion.div>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows - Only show if multiple products */}
      {products.length > 1 && (
        <>
          <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden md:block">
            <motion.button
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevProduct}
              disabled={isTransitioning}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20
                         flex items-center justify-center text-white hover:bg-white/20 transition-colors
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
          </div>

          <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden md:block">
            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextProduct}
              disabled={isTransitioning}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20
                         flex items-center justify-center text-white hover:bg-white/20 transition-colors
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>

          {/* Product Pill Menu */}
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex items-center gap-2 p-2 rounded-full bg-black/50 backdrop-blur-xl border border-white/10"
            >
              {products.map((product, index) => (
                <motion.button
                  key={product.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => switchProduct(index)}
                  disabled={isTransitioning}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                             disabled:cursor-not-allowed ${index === currentProductIndex
                      ? 'text-black'
                      : 'text-white/70 hover:text-white'
                    }`}
                >
                  {index === currentProductIndex && (
                    <motion.div
                      layoutId="activeProduct"
                      className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
                      transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{product.name.split(' ')[0]}</span>
                </motion.button>
              ))}
            </motion.div>
          </div>
        </>
      )}

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="fixed bottom-28 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs uppercase tracking-widest">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-3 bg-white/40 rounded-full" />
        </motion.div>
      </motion.div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
