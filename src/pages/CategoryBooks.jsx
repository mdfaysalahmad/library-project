import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { booksData, categories } from '../data/booksData'
import BookCard from '../components/BookCard'

const CategoryBooks = () => {
  const { categoryId } = useParams()
  const category = categories.find(cat => cat.id === categoryId)
  const books = booksData[categoryId] || []

  if (!category) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Category Not Found</h1>
          <Link to="/" className="text-blue-500 hover:text-blue-600">Return to Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-4">
            <li>
              <Link to="/" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                Home
              </Link>
            </li>
            <li>
              <svg className="flex-shrink-0 h-4 w-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </li>
            <li>
              <span className="text-gray-700 dark:text-gray-300 font-medium">{category.name}</span>
            </li>
          </ol>
        </nav>

        {/* Category Header */}
        <div className="text-center mb-12">
          <div className={`w-20 h-20 ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
            <span className="text-white text-2xl font-bold">{category.name.charAt(0)}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {category.name} Books
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explore our collection of {books.length} amazing {category.name.toLowerCase()} books
          </p>
        </div>

        {/* Books Grid */}
        {books.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">No Books Found</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              We're working on adding more books to this category.
            </p>
            <Link 
              to="/" 
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-200"
            >
              Browse Other Categories
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default CategoryBooks