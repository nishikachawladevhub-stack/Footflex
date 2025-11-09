import { motion, AnimatePresence } from 'framer-motion'

const ItemDisplay = ({ 
  selectedSubcategory, 
  selectedItem, 
  onItemSelect 
}) => {
  const getPreviewImage = (subcategory, item) => {
    const baseQuery = subcategory?.name?.toLowerCase().replace(/\s+/g, '-') || 'product'
    const itemQuery = item?.toLowerCase().replace(/\s+/g, '-') || ''
    const query = [itemQuery, baseQuery].filter(Boolean).join(',')
    return `https://source.unsplash.com/600x400/?${query}`
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.2 }
    }
  }

  if (!selectedSubcategory) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex-1 flex items-center justify-center text-gray-500"
      >
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">📦</span>
          </div>
          <p className="text-lg font-medium">Select a subcategory</p>
          <p className="text-sm">to view available items</p>
        </div>
      </motion.div>
    )
  }

  const allItems = selectedSubcategory.groups?.flatMap(group => 
    group.items?.map(item => ({ ...item, groupName: group.name })) || []
  ) || []

  if (allItems.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex-1 flex items-center justify-center text-gray-500"
      >
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">📋</span>
          </div>
          <p className="text-lg font-medium">No items available</p>
          <p className="text-sm">in this subcategory</p>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="flex-1 flex">
      {/* Items List */}
      <div className="w-1/2 pr-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-1"
        >
          {selectedSubcategory.groups?.map((group, groupIndex) => (
            <div key={groupIndex} className="mb-4">
              {group.name && (
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 px-2">
                  {group.name}
                </h4>
              )}
              <div className="space-y-1">
                {group.items?.map((item, itemIndex) => (
                  <motion.button
                    key={itemIndex}
                    variants={itemVariants}
                    onClick={() => onItemSelect(item)}
                    className={`w-full text-left p-3 rounded-md transition-all duration-200 group ${
                      selectedItem === item
                        ? 'bg-amber-50 border border-amber-200 shadow-sm'
                        : 'hover:bg-gray-50 border border-transparent hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                        selectedItem === item ? 'accent-bg' : 'bg-gray-300 group-hover:bg-gray-400'
                      }`} />
                      <span className={`text-sm transition-colors duration-200 ${
                        selectedItem === item ? 'accent-color font-medium' : 'text-gray-700 group-hover:text-gray-800'
                      }`}>
                        {item}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Preview Image */}
      <div className="w-1/2 pl-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="sticky top-4"
        >
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="aspect-w-16 aspect-h-12">
              <img
                src={getPreviewImage(selectedSubcategory, selectedItem)}
                alt={selectedItem || selectedSubcategory.name}
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-1">
                {selectedItem || selectedSubcategory.name}
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                {selectedItem 
                  ? `${selectedSubcategory.name} • ${selectedSubcategory.description}`
                  : selectedSubcategory.description
                }
              </p>
              <div className="text-xs text-gray-500">
                Select an item for detailed information
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ItemDisplay
