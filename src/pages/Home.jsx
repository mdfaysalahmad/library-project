import React from 'react'
import Hero from '../components/Hero'
import Categories from '../components/Categories'
import { booksData } from '../data/booksData'
import BookCard from '../components/BookCard'

const Home = () => {
  // Get featured books from all categories
  const featuredBooks = Object.values(booksData)
    .flat()
    .sort(() => Math.random() - 0.5)
    .slice(0, 6)

  return (
    <div>
      <Hero />
      <Categories />
      
      {/* Featured Books Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Books
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover our handpicked selection of must-read books across all genres
            </p>
          </div> */}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Why Choose BookHub?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-500 text-xl">📚</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      Vast Collection
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Access thousands of books across all genres, from classic literature to modern bestsellers.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-green-500 text-xl">⚡</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      Instant Access
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Get immediate access to your favorite books with just a few clicks.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-purple-500 text-xl">🎯</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      Curated Selection
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Our expert team carefully selects and reviews each book to ensure quality.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl p-8 text-white">
                <div className="text-center">
                  <div className="text-6xl mb-4">📖</div>
                  <h3 className="text-2xl font-bold mb-4">Join Our Community</h3>
                  <p className="text-blue-100 mb-6">
                    Become part of our growing community of book lovers and get personalized recommendations.
                  </p>
                  <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors duration-200">
                    Sign Up Free
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home