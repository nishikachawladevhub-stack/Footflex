import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRightIcon } from '@heroicons/react/24/outline'

const SubcategoryAccordion = ({ 
  subcategory, 
  isExpanded, 
  onToggle,
  parentCategoryId
}) => {
  const getSubcategoryImage = (subcategoryName) => {
    // Handle duplicate subcategory names that vary by parent category
    if (subcategory?.id === 'uniforms-accessories') {
      if (parentCategoryId === 'footwear-apparel') {
        return '/uniform.png'
      }
      if (parentCategoryId === 'kitchen-fb') {
        return '/kitchenf&b_unifotm_sub.jpg'
      }
    }

    const images = {
      'Cleaning Supplies': '/cleaning_supplies.jpg',
      'Linen & Textiles': '/linen_image.jpg',
      'Bathroom Supplies': '/bathroom_supplies.jpg',
      'Kitchen Equipment & Accessories': '/kitchen_equipment.jpg',
      'Electronic & Appliances': '/electronics_sub.jpg',
      'Uniform & Accessories': '/uniform.png',
      'Disposable Packaging': '/disposables_.jpg',
      'Bar Products': '/bar_products.jpg',
      'Stationeries': '/stationery_sub.jpg',
      'Apparels and Footwear': '/shoes_sub.jpg',
      'Wellness Equipment': 'https://source.unsplash.com/300x200/?wellness',
      'Spa Supplies': '/spa_sub.jpg',
      'Hotel Amenities': '/amenities_sub.jpg',
      'Spa': '/spa_sub.jpg',
      'Healthcare & Wellness': 'https://source.unsplash.com/300x200/?healthcare',
      'Cleaning': '/cleaning_sub.jpg',
      'Stewarding': '/stewarding_sub.jpg',
      'Lighting and Interiors': '/lights_sub.jpg'
    }
    return images[subcategoryName] || `https://source.unsplash.com/300x200/?${subcategoryName.toLowerCase().replace(/\s+/g, '-')}`
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full p-6 text-left hover:bg-gray-50 transition-colors duration-200"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {subcategory.name}
              </h3>
              <p className="text-sm text-gray-600">
                {subcategory.description}
              </p>
            </div>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-gray-400"
          >
            <ChevronRightIcon className="w-5 h-5" />
          </motion.div>
        </div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-100"
          >
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Preview Image */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
                    Preview
                  </h4>
                  <div className="aspect-w-2 aspect-h-3 overflow-hidden rounded-lg">
                    <motion.img
                      src={getSubcategoryImage(subcategory.name)}
                      alt={subcategory.name}
                      className="w-full h-[28rem] object-contain bg-gray-100 rounded-lg shadow-sm"
                      initial={{ filter: 'blur(20px)' }}
                      animate={{ 
                        filter: 'blur(0px)'
                      }}
                      transition={{
                        filter: { duration: 1, ease: "easeOut" }
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Contact us for detailed specifications and pricing
                  </p>
                </div>

                {/* Items List */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
                    Available Items
                  </h4>
                  <div className="space-y-3">
                    {subcategory.groups?.map((group, groupIndex) => (
                      <div key={groupIndex}>
                        {group.name && (
                          <h5 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                            {group.name}
                          </h5>
                        )}
                        <ul className="space-y-1">
                          {group.items?.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-center space-x-2">
                              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
                              <span className="text-sm text-gray-700">{item}</span>
                            </li>
                          ))}
                          {(!group.items || group.items.length === 0) && (
                            <li className="text-sm text-gray-500 italic">No specific items listed</li>
                          )}
                        </ul>
                      </div>
                    ))}
                    {(!subcategory.groups || subcategory.groups.length === 0) && (
                      <p className="text-sm text-gray-500 italic">No specific items listed</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SubcategoryAccordion
