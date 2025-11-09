import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Home = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col overflow-hidden">
        {/* Background Image */}
        <motion.div
          initial={{ scale: 1.1, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0 z-0"
        >
          <img
            src="/HOME_bg.png"
            alt="Hospitality background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </motion.div>

        {/* Logo at Top Center */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 flex flex-col items-center pt-8 md:pt-12 px-4"
        >
          <div className="flex flex-col items-center space-y-3">
            <img
              src="/Logo.png"
              alt="FootFlex logo"
              className="h-14 w-auto"
              loading="eager"
            />
            <h2 className="text-xl lg:text-2xl font-bold text-white tracking-wider">
              FOOTFLEX
            </h2>
          </div>
        </motion.div>

        {/* Centered Content Below Logo */}
        <div className="relative z-20 flex-1 flex items-center justify-center">
          <div className="text-center px-4 max-w-4xl mx-auto py-8">
            <motion.div
              initial="initial"
              animate="animate"
              variants={staggerChildren}
              className="space-y-8"
            >
              <motion.h1
                variants={fadeInUp}
                className="text-3xl lg:text-5xl font-bold text-white leading-tight drop-shadow-lg"
              >
                Complete Hospitality Solutions, Delivered with Precision
              </motion.h1>
              
              <motion.p
                variants={fadeInUp}
                className="text-xl text-gray-100 leading-relaxed drop-shadow-md"
              >
                From premium footwear to full hotel operations supplies, we partner with businesses for seamless, reliable service.
              </motion.p>
              
              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link
                  to="/contact"
                  className="btn bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Request catalog
                </Link>
                <Link
                  to="/products"
                  className="btn bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30 text-lg px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  View products
                </Link>
              </motion.div>
              
              <motion.ul
                variants={fadeInUp}
                className="flex flex-wrap gap-6 text-sm text-gray-200 justify-center"
              >
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                  MOQ friendly
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                  Global shipping
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                  Private label
                </li>
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tagline Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-8 bg-white"
      >
        <div className="container text-center px-8">
            <p className="text-lg lg:text-xl text-gray-600 max-w-6xl mx-auto leading-relaxed mb-8">
              FootFlex sources globally to provide hotels, hospitals, restaurants, and corporate clients with high-quality products, customized to your needs. From uniforms and safety shoes to kitchen equipment, bar tools, and amenities, we ensure timely delivery and exceptional quality every time.
            </p>
        </div>
      </motion.section>

      {/* Our Clients Section */}
      <section className="py-12 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-6"
          >
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
              Our Clients
            </h2>
          </motion.div>
          
          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex gap-8 px-4">
                {[
                  "/Emirates-Logo-640x400.png",
                  "/Ritz-Carlton-logo.png",
                  "/Novotel-Logo-640x250.png",
                  "/client_4.png",
                  "/client_2.jpg",
                  "/client_6.png",
                  "/client_7.png",
                  "/client_8.png",
                  "/client_9.png"
                ].map((logo, index) => (
                  <div key={index} className="flex-shrink-0 w-48 h-40 bg-white border border-gray-200 rounded-lg p-2 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                    <img src={logo} alt={`Client ${index + 1}`} className="h-full w-full object-contain" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              Product highlights
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Best‑selling categories available for wholesale and private label.
            </p>
          </motion.div>

          {/* Quick category links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {[
              { name: "Housekeeping", href: "/products/housekeeping" },
              { name: "Kitchen & F&B", href: "/products/kitchen-fb" },
              { name: "Hotel Amenities", href: "/products/hotel-amenities" },
              { name: "Footwear & Apparel", href: "/products/footwear-apparel" },
              { name: "Cleaning & Stewarding", href: "/products/cleaning-stewarding" }
            ].map((category) => (
              <Link
                key={category.name}
                to={category.href}
                className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-amber-50 hover:border-amber-300 hover:text-amber-700 transition-all duration-300"
              >
                {category.name}
              </Link>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                title: "Footwear",
                description: "Professional footwear for all industries",
                image: "/footwear.png"
              },
              {
                title: "Appliances",
                description: "Kitchen and electronic appliances",
                image: "/appliances_img.png"
              },
              {
                title: "Amenities",
                description: "Hotel and hospitality amenities",
                image: "/amenities.png"
              }
            ].map((product, index) => (
              <motion.article
                key={product.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="card group hover:shadow-lg transition-shadow duration-300"
              >
                <div className="aspect-w-16 aspect-h-10 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src="/about_img.png"
                alt="About FootFlex"
                className="rounded-2xl shadow-lg"
                loading="lazy"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                About Us
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                We are a global hospitality supplier providing high-quality footwear, uniforms, and accessories designed to meet the needs of hotels, restaurants, and service industries.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Why Us
              </h3>
              <ul className="space-y-3">
                {[
                  "Consistent quality with global sourcing from Italy, Turkey, India, Brazil, and Belgium",
                  "Competitive and transparent pricing",
                  "Custom-made products tailored to client requirements",
                  "Forecasting and line planning support",
                  "Compliance and lab testing for key markets",
                  "Reliable delivery and responsive service"
                ].map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 text-gray-700"
                  >
                    <span className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0"></span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section bg-primary-500 text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Let's build your next assortment
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Share volume targets and timelines—our sales team will send a curated catalog within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:inquiry@footflexme.com"
                className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4"
              >
                Contact sales
              </a>
              <Link
                to="/products"
                className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
              >
                Explore products
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
