import { motion } from 'framer-motion'

const About = () => {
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

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-12 lg:py-16">
        <div className="container">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerChildren}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6"
            >
              About Footflex General Trading LLC
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-600 leading-relaxed"
            >
              Footflex General Trading LLC is a trading company focused on professional footwear for hospitality, healthcare, industrial, and public sectors. We combine global sourcing with rigorous quality control to deliver reliable, cost‑effective assortments for large teams and multi‑site organizations.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section bg-[#d6a967]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src="/Logo.png"
                alt="FootFlex Logo"
                className="w-full h-auto max-w-md mx-auto"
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
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
              We are a global footwear supplier helping retailers move faster through smart production and customized designs. Sourcing from Italy, Turkey, India, Brazil, and Belgium, we ensure quality, compliance, and timely delivery with expertise in forecasting, line planning, and testing.
              Our capabilities : 
              
              </p>
              <ul className="space-y-3">
                {[
                  "Forecasting support and line planning",
                  "Compliance and lab testing for key markets",
                  "Retail packaging, barcode, and kitting services"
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

      {/* Values Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Our Values
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '12rem' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="h-1 bg-[#9c7133] rounded-full mx-auto mb-4"
            />
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Quality First",
                description: "We maintain the highest standards in materials, construction, and quality control to ensure every product meets your expectations.",
                
              },
              {
                title: "Reliable Supply",
                description: "Consistent lead times and dependable fulfillment to keep your inventory flowing and your customers satisfied.",
                
              },
              {
                title: "Partnership",
                description: "We work closely with our clients to understand their needs and provide tailored solutions that drive their success.",
               
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="card text-center p-8"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '8rem' }}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="h-1 bg-[#9c7133] rounded-full mx-auto mb-4"
                />
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Our Team
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '12rem' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="h-1 bg-[#9c7133] rounded-full mx-auto mb-4"
            />
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experienced professionals dedicated to your success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Anthony",
                role: "Head of Operations",
                description: "Expert in logistics and quality control",
                image: "https://picsum.photos/seed/michael/400/400"
              },
              {
                name: "Kamal Chawla",
                role: "CEO & Founder",
                description: "15+ years in retail supply chain management",
                image: "https://picsum.photos/seed/sarah/400/400"
              },
              
              {
                name: "Kumar",
                role: "Sales Executive",
                description: "Specializes in trend forecasting and design",
                image: "https://picsum.photos/seed/emily/400/400"
              }
            ].map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="card text-center p-6"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                {/* name underline removed as requested */}
                <p className="text-primary-600 font-medium mb-2">
                  {member.role}
                </p>
                <p className="text-sm text-gray-600">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              Ready to work with us?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Let's discuss how we can help grow your business with reliable, high-quality footwear supply.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:inquiry@footflexme.com"
                className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4"
              >
                Get in touch
              </a>
              <a
                href="/products"
                className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
              >
                View products
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About
