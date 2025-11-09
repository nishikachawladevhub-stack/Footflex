import { motion } from 'framer-motion'
import { ChevronRightIcon } from '@heroicons/react/24/outline'

const CategoryList = ({ categories, selectedCategory, onCategorySelect }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.3 }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-2"
    >
      {categories.map((category) => (
        <motion.button
          key={category.id}
          variants={itemVariants}
          onClick={() => onCategorySelect(category)}
          className={`w-full text-left p-4 rounded-lg transition-all duration-300 group ${
            selectedCategory?.id === category.id
              ? 'bg-amber-50 border-2 border-amber-200 shadow-sm'
              : 'bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                selectedCategory?.id === category.id ? 'accent-bg' : 'bg-gray-300 group-hover:bg-gray-400'
              }`} />
              <div>
                <h3 className={`font-semibold transition-colors duration-300 ${
                  selectedCategory?.id === category.id ? 'accent-color' : 'text-gray-800 group-hover:text-gray-900'
                }`}>
                  {category.name}
                </h3>
                <p className={`text-sm transition-colors duration-300 ${
                  selectedCategory?.id === category.id ? 'accent-color opacity-80' : 'text-gray-500 group-hover:text-gray-600'
                }`}>
                  {category.description}
                </p>
              </div>
            </div>
            <motion.div
              animate={{ 
                rotate: selectedCategory?.id === category.id ? 90 : 0 
              }}
              transition={{ duration: 0.3 }}
              className="text-gray-400 group-hover:text-gray-600"
            >
              <ChevronRightIcon className="w-5 h-5" />
            </motion.div>
          </div>
        </motion.button>
      ))}
    </motion.div>
  )
}

export default CategoryList
