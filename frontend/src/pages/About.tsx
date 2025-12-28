import { motion } from 'framer-motion';
import { Eye, Award, Users, Heart, Target, Lightbulb, Shield, TrendingUp } from 'lucide-react';

const About = () => {
  const timeline = [
    {
      year: '2010',
      title: 'Foundation',
      description: 'Eyes Optical was founded with a vision to provide premium eyewear to everyone.',
    },
    {
      year: '2015',
      title: 'Expansion',
      description: 'Opened multiple locations and launched our online store.',
    },
    {
      year: '2018',
      title: 'Innovation',
      description: 'Introduced advanced lens technology and blue light filtering options.',
    },
    {
      year: '2023',
      title: 'Today',
      description: 'Serving thousands of customers with the latest in eyewear fashion and technology.',
    },
  ];

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide premium eyewear solutions that enhance vision, style, and quality of life for our customers.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To be the leading optical retailer known for exceptional service, quality products, and customer satisfaction.',
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Integrity, excellence, and customer-first approach in everything we do.',
    },
  ];

  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Curated selection of top eyewear brands',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Certified optometrists and eyewear specialists',
    },
    {
      icon: Shield,
      title: 'Trusted Service',
      description: '30-day return policy and warranty coverage',
    },
    {
      icon: TrendingUp,
      title: 'Latest Trends',
      description: 'Stay ahead with the newest eyewear fashion',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Advanced lens technology and blue light filters',
    },
    {
      icon: Heart,
      title: 'Customer Care',
      description: 'Personalized service and ongoing support',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            About Eyes Optical
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl opacity-90"
          >
            Your trusted partner in vision care since 2010
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              Eyes Optical was founded in 2010 with a simple mission: to make premium eyewear
              accessible to everyone. What started as a small optical shop has grown into a trusted
              name in vision care, combining fashion-forward designs with cutting-edge technology.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Today, we serve thousands of customers both in-store and online, offering a curated
              selection of designer frames, advanced lens options, and personalized eye care services.
              Our team of certified optometrists is dedicated to helping you find the perfect eyewear
              that matches your style and meets your vision needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center"
          >
            Our Journey
          </motion.h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200 dark:bg-blue-900 hidden md:block" />
            <div className="space-y-12">
              {timeline.map((item, index) => {
                const Icon = index % 2 === 0 ? Eye : Award;
                return (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex flex-col md:flex-row items-center ${
                      index % 2 === 0 ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pl-8' : 'md:pr-8'}`}>
                      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                        <div className="flex items-center space-x-3 mb-3">
                          <Icon className="text-blue-600 dark:text-blue-400" size={24} />
                          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                            {item.year}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                      </div>
                    </div>
                    <div className="hidden md:block w-1/2" />
                    <div className="w-12 h-12 bg-blue-600 rounded-full border-4 border-white dark:border-gray-900 z-10 hidden md:flex items-center justify-center">
                      <div className="w-4 h-4 bg-white rounded-full" />
                    </div>
                    <div className="hidden md:block w-1/2" />
                    <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                      <div className="hidden md:block" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center"
          >
            Mission, Vision & Values
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12 text-center"
          >
            Why Choose Eyes Optical?
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20"
                >
                  <Icon className="mb-4" size={32} />
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="opacity-90">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
