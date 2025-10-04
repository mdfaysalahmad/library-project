import React from 'react'

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 py-20 lg:py-32">
      <div className="absolute inset-0 bg-white/50 dark:bg-gray-900/50"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in">
          Discover Your Next
          <span className="block bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Favorite Book
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Explore our vast collection of books across all genres. From classic literature to modern technology, 
          find your perfect read in our digital library.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl">
            Start Exploring
          </button>
          <button className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-4 rounded-xl font-semibold text-lg hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300 hover:scale-105">
            Learn More
          </button>
        </div>
        
        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-white/70 dark:bg-gray-800/70 rounded-2xl backdrop-blur-sm border border-white/20 shadow-lg">
            <div className="text-3xl font-bold text-blue-500 dark:text-blue-400">10,000+</div>
            <div className="text-gray-600 dark:text-gray-300 mt-2">Books Available</div>
          </div>
          <div className="text-center p-6 bg-white/70 dark:bg-gray-800/70 rounded-2xl backdrop-blur-sm border border-white/20 shadow-lg">
            <div className="text-3xl font-bold text-purple-500 dark:text-purple-400">50+</div>
            <div className="text-gray-600 dark:text-gray-300 mt-2">Categories</div>
          </div>
          <div className="text-center p-6 bg-white/70 dark:bg-gray-800/70 rounded-2xl backdrop-blur-sm border border-white/20 shadow-lg">
            <div className="text-3xl font-bold text-green-500 dark:text-green-400">24/7</div>
            <div className="text-gray-600 dark:text-gray-300 mt-2">Available</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero