import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

const SubcategoryList = ({ 
  subcategories, 
  selectedSubcategory, 
  onSubcategorySelect 
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.2 }
    }
  }

  if (!subcategories || subcategories.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-8 text-gray-500"
      >
        <p>No subcategories available</p>
      </motion.div>
    )
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-1"
    >
      {subcategories.map((subcategory) => (
        <motion.button
          key={subcategory.id}
          variants={itemVariants}
          onClick={() => onSubcategorySelect(subcategory)}
          className={`w-full text-left p-3 rounded-md transition-all duration-200 group ${
            selectedSubcategory?.id === subcategory.id
              ? 'bg-amber-50 border border-amber-200'
              : 'hover:bg-gray-50 border border-transparent hover:border-gray-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                selectedSubcategory?.id === subcategory.id ? 'accent-bg' : 'bg-gray-300 group-hover:bg-gray-400'
              }`} />
              <div>
                <h4 className={`font-medium text-sm transition-colors duration-200 ${
                  selectedSubcategory?.id === subcategory.id ? 'accent-color' : 'text-gray-700 group-hover:text-gray-800'
                }`}>
                  {subcategory.name}
                </h4>
                <p className={`text-xs transition-colors duration-200 ${
                  selectedSubcategory?.id === subcategory.id ? 'accent-color opacity-80' : 'text-gray-500 group-hover:text-gray-600'
                }`}>
                  {subcategory.description}
                </p>
              </div>
            </div>
            <motion.div
              animate={{ 
                rotate: selectedSubcategory?.id === subcategory.id ? 180 : 0 
              }}
              transition={{ duration: 0.2 }}
              className="text-gray-400 group-hover:text-gray-600"
            >
              <ChevronDownIcon className="w-4 h-4" />
            </motion.div>
          </div>
        </motion.button>
      ))}
    </motion.div>
  )
}

export default SubcategoryList
