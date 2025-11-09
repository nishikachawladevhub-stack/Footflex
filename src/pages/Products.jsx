import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import productsData from '../data/products.json'

const Products = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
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

  const getCategoryIcon = (categoryName) => {
    const icons = {
      'Housekeeping': '🧹',
      'Kitchen & F&B': '🍽️',
      'Front Office / Admin': '📋',
      'Footwear & Apparel': '👟',
      'Spa & Wellness': '🧘',
      'Hotel Amenities': '🏨',
      'Cleaning & Stewarding': '🧽',
      'Lighting & Interiors': '💡'
    }
    return icons[categoryName] || '📦'
  }

  const getCategoryImage = (categoryName) => {
    const images = {
      'Housekeeping': '/housekeeping_image.png',
      'Kitchen & F&B': '/kitchen_img.png',
      'Front Office / Admin': '/stationery.jpg',
      'Footwear & Apparel': '/footwear_products.jpg',
      'Spa & Wellness': '/spa_image.jpg',
      'Hotel Amenities': '/amenities_products.jpg',
      'Cleaning & Stewarding': '/cleaning_img.jpg',
      'Lighting & Interiors': '/lighting_products.jpg'
    }
    return images[categoryName] || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=400'
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f9f9f9' }}>
      <div className="container py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#333' }}>
            Our Products
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: '#666' }}>
            Professional supplies for hospitality, healthcare, and industrial environments.
          </p>
        </motion.div>

        {/* Product Categories Grid */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerChildren}
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {productsData.categories.map((category, index) => (
            <motion.div
              key={category.id}
              variants={fadeInUp}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                transition: { duration: 0.3, ease: "easeOut" } 
              }}
              whileTap={{ scale: 0.98 }}
              className="group"
            >
              <Link
                to={`/products/${category.id}`}
                className="block bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:border-amber-200"
              >
                <div className="aspect-w-16 aspect-h-12 relative overflow-hidden">
                  <motion.img
                    src={getCategoryImage(category.name)}
                    alt={category.name}
                    className="w-full h-48 object-cover bg-gray-50"
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.4, ease: "easeOut" }
                    }}
                  />
                  <motion.div 
                    className="absolute inset-0 bg-black bg-opacity-20"
                    whileHover={{ 
                      bgOpacity: 0.4,
                      transition: { duration: 0.3 }
                    }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0"
                    whileHover={{ 
                      opacity: 1,
                      transition: { duration: 0.3 }
                    }}
                  />
                </div>
                <div className="p-6">
                  <motion.h3 
                    className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors duration-300"
                    whileHover={{ 
                      x: 4,
                      transition: { duration: 0.2 }
                    }}
                  >
                    {category.name}
                  </motion.h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {category.description}
                  </p>
                  <motion.div 
                    className="flex items-center text-sm text-amber-600 font-medium"
                    whileHover={{ 
                      x: 4,
                      transition: { duration: 0.2 }
                    }}
                  >
                    <span>Explore Products</span>
                    <motion.svg 
                      className="w-4 h-4 ml-2" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                      whileHover={{ 
                        x: 4,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </motion.svg>
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Products
