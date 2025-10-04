import React from 'react'

const BookCard = ({ book }) => {
  const handleBookClick = () => {
    window.open(book.link, '_blank', 'noopener,noreferrer')
  }

  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer border border-gray-100 dark:border-gray-700 group"
      onClick={handleBookClick}
    >
      <div className="relative overflow-hidden">
        <img 
          src={book.image} 
          alt={book.title}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-sm font-semibold flex items-center">
          ⭐ {book.rating}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-500 transition-colors duration-300">
          {book.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
          by <span className="font-medium text-blue-500">{book.author}</span>
        </p>
        <p className="text-gray-700 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {book.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            ৳{book.price}
          </div>
          <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-200 transform group-hover:scale-105 shadow-lg">
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookCard