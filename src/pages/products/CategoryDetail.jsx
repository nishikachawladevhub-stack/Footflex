import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import productsData from '../../data/products.json'
import SubcategoryAccordion from '../../components/products/SubcategoryAccordion'

const CategoryDetail = () => {
  const { categoryId } = useParams()
  const [expandedSubcategory, setExpandedSubcategory] = useState(null)

  const category = productsData.categories.find(cat => cat.id === categoryId)

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#f9f9f9' }}>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <Link to="/products" className="text-amber-600 hover:text-amber-700">
            ← Back to Products
          </Link>
        </div>
      </div>
    )
  }

  const handleSubcategoryClick = (subcategoryId) => {
    setExpandedSubcategory(expandedSubcategory === subcategoryId ? null : subcategoryId)
  }

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: (category.id === 'kitchen-fb' || category.id === 'front-office' || category.id === 'footwear-apparel' || category.id === 'spa-wellness' || category.id === 'hotel-amenities' || category.id === 'cleaning-stewarding' || category.id === 'lighting-interiors' || category.id === 'housekeeping') ? 'transparent' : '#f9f9f9' }}>
      {category.id === 'kitchen-fb' && (
        <motion.div
          className="absolute inset-0 -z-10 opacity-60 pointer-events-none"
          style={{
            backgroundImage: "url('/KITCHENF&B_bg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
      {category.id === 'front-office' && (
        <motion.div
          className="absolute inset-0 -z-10 opacity-60 pointer-events-none"
          style={{
            backgroundImage: "url('/STATIONERY_BG.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
      {category.id === 'footwear-apparel' && (
        <motion.div
          className="absolute inset-0 -z-10 opacity-60 pointer-events-none"
          style={{
            backgroundImage: "url('/SHOES_bg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center 70%'
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
      {category.id === 'spa-wellness' && (
        <motion.div
          className="absolute inset-0 -z-10 opacity-60 pointer-events-none"
          style={{
            backgroundImage: "url('/SPA_bg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
      {category.id === 'hotel-amenities' && (
        <motion.div
          className="absolute inset-0 -z-10 opacity-60 pointer-events-none"
          style={{
            backgroundImage: "url('/AMENITIES_bg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
      {category.id === 'cleaning-stewarding' && (
        <motion.div
          className="absolute inset-0 -z-10 opacity-60 pointer-events-none"
          style={{
            backgroundImage: "url('/CLEANING_bg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
      {category.id === 'lighting-interiors' && (
        <motion.div
          className="absolute inset-0 -z-10 opacity-60 pointer-events-none"
          style={{
            backgroundImage: "url('/LIGHTING_bg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center 55%'
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
      {category.id === 'housekeeping' && (
        <motion.div
          className="absolute inset-0 -z-10 opacity-60 pointer-events-none"
          style={{
            backgroundImage: "url('/HOUSEKEEPING_bg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
      <div className="container py-8">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-amber-600">Home</Link>
            <span>›</span>
            <Link to="/products" className="hover:text-amber-600">Products</Link>
            <span>›</span>
            <span className="text-gray-900 font-medium">{category.name}</span>
          </nav>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#333' }}>
            {category.name}
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: '#666' }}>
            {category.description}
          </p>
        </motion.div>

        {/* Subcategories */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="space-y-4">
            {category.subcategories.map((subcategory, index) => (
              <motion.div
                key={subcategory.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
              >
                <SubcategoryAccordion
                  subcategory={subcategory}
                  isExpanded={expandedSubcategory === subcategory.id}
                  onToggle={() => handleSubcategoryClick(subcategory.id)}
                  parentCategoryId={category.id}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Back to Products */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            to="/products"
            className="inline-flex items-center px-6 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors duration-200"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to All Products
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default CategoryDetail
