import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCars } from '../hooks/useCars';
import CarCard from '../component/cars/CarCard';
// import CarCard from '../components/cars/CarCard';

// // import CursorGrid from './CursorGrid';

// <div style={{ width: '100%', height: '600px', position: 'relative' }}>
//   <CursorGrid
//     cellSize={70}
//     color="#D946EF"
//     radius={140}
//     falloff="smooth"
//     holdTime={400}
//     fadeDuration={800}
//     lineWidth={1.2}
//     maxOpacity={1}
//     fillOpacity={0}
//     gridOpacity={0}
//     cellRadius={0}
//     clickPulse
//     pulseSpeed={600}
//   />
// </div>

const Home = () => {
  const { data: cars, isLoading } = useCars();
const featuredCars = cars?.slice(0, 3);

  return (
    <div>
    
      
{/* ===== HERO SECTION ===== */}
<section className="relative min-h-screen overflow-hidden">

  {/* Background */}
  <div
    className="absolute inset-0 z-0"
    style={{
      
      backgroundImage:
        'url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}
  >
    <div className="absolute inset-0 bg-black/10" />
  </div>

  {/* HERO CONTENT */}
  <div className="relative z-10 flex flex-col items-center text-center te xt-white px-4 pt-24 md:pt-28">

    {/* LOGO */}
    <motion.img
      src="/logo.png"
      alt="Adebowale Motors"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="
        w-57.5
        sm:w-70
        md:w-85
        lg:w-97.5
        h-auto
        object-contain
        drop-shadow-2xl
      "
    />


    {/* TEXT */}
     <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }}
            className="text-xl md:text-2xl text-[#C09861] mb-6 font-light"
          >
            Luxury & Performance Redefined lorem180
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="space-y-2 mb-8"
          >
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-lg md:text-xl text-gray-300"
            >
               New & Used Cars
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="text-lg md:text-xl text-gray-300"
            >
               Trusted Quality
            </motion.p>
          </motion.div>

    {/* BUTTONS */}
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.6 }}
      className="flex flex-col sm:flex-row gap-4 mt-6"
    >
      <Link
        to="/inventory"
        className="px-8 py-3 text-[#C09861] border-2 border-[#C09861] hover:bg-[#C09861]/20 rounded-full font-semibold transition-all hover:scale-105"
      >0
        Browse Cars →
      </Link>

      <Link
        to="/contact"
        className="px-8 py-3 border-2 text-[#C09861] hover:bg-[#C09861]/20 rounded-full font-semibold transition-all hover:scale-105"
      >
        Contact Us
      </Link>
    </motion.div>

  </div>
</section>
      {/* ===== ABOUT SECTION ===== */}
<motion.section
 id="about"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="py-20 bg-black"
>
  <div className="container mx-auto px-4">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      {/* Left Side - Text */}
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          About <span className="text-[#C09861]">Adebowale Motors</span>
        </h2>
        <p className="text-gray-300 text-lg leading-relaxed mb-6">
          Adebowale Motors is a trusted Nigerian car dealership committed to providing 
          quality new and used vehicles. We make buying a car simple, transparent, and 
          stress-free, with a focus on quality, reliability, and customer satisfaction.
        </p>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[#C09861] text-xl">*</span>
            <span className="text-gray-300">Quality Assured</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#C09861] text-xl">*</span>
            <span className="text-gray-300">Trusted Dealership</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#C09861] text-xl">*</span>
            <span className="text-gray-300">Customer Focused</span>
          </div>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="relative">
        <div className="rounded-2xl overflow-hidden shadow-2xl shadow-[#C09861]">
          <img 
            src="/rico-reynaldi-2o_rxu8morY-unsplash.jpg"
            alt="Luxury Car"
            className="w-full h-80 md:h-96 object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        {/* Decorative accent */}
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#C09861]/20 rounded-full blur-2xl"></div>
        <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#C09861]/20 rounded-full blur-2xl"></div>
      </div>
    </div>
  </div>
</motion.section>

      {/* FEATURED CARS */}
      <section
      id='services'
       className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Featured <span className="text-[#C09861]">Vehicles</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Explore our selection of premium new and used cars
            </p>
            <div className="w-20 h-1 bg-[#C09861] mx-auto mt-4"></div>
          </motion.div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-800 rounded-lg h-80 animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredCars?.map((car, index) => (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <CarCard car={car} />
                </motion.div>
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link
              to="/inventory"
              className="inline-block px-8 py-3 border-2 border-[#C09861] text-[#C09861] hover:bg-[#C09861]/20 rounded-full font-semibold transition-all hover:scale-105"
            >
              View All Cars →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Why Choose <span className="text-[#C09861]">Adebowale Motors</span>
            </h2>
            <p className="text-gray-400">We make car buying simple and trustworthy</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '✅', title: 'Quality Assured', desc: 'Every car is thoroughly inspected and certified' },
              { icon: '💰', title: 'Best Prices', desc: 'Competitive pricing with transparent deals' },
              { icon: '🤝', title: 'Trusted Service', desc: 'Years of experience and happy customers' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gray-900 p-6 rounded-lg text-center hover:shadow-xl hover:shadow-blue-500/10 transition-all hover:scale-105"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              What Our <span className="text-[#C09861]">Customers Say</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Bimbola Sanni', text: 'Got my dream car at an amazing price. Highly recommend!', rating: '⭐⭐⭐⭐⭐' },
              { name: 'Folake Omotoso', text: 'Professional service and great selection of cars.', rating: '⭐⭐⭐⭐⭐' },
              { name: 'Oreoluwa Samuel', text: 'Smooth process from start to finish. Thank you!', rating: '⭐⭐⭐⭐⭐' },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gray-800 p-6 rounded-lg border border-gray-700"
              >
                <div className="text-yellow-400 mb-2">{testimonial.rating}</div>
                <p className="text-gray-300 italic mb-4">"{testimonial.text}"</p>
                <p className="text-white font-semibold">{testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 bg-linear-to-r from-[#C09861] to-[#A97A4D]">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Find Your Dream Car?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Visit us today or browse our inventory online
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/inventory"
                className="px-8 py-3 bg-white text-[#C09861] hover:bg-gray-100 rounded-full font-semibold transition-all hover:scale-105"
              >
                Browse Inventory
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3 border-2 border-white text-white hover:bg-white/10 rounded-full font-semibold transition-all hover:scale-105"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;