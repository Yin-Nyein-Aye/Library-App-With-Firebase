import React from 'react'

export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-blue-100 via-blue-300 to-blue-500 h-48 flex justify-center items-center">
      <div className="text-center space-y-2">
        <h1 className="text-white text-2xl">Welcome To My Library</h1>
        <p className="text-gray-400 text-sm">A place where you can manage the book</p>
      </div>
    </div>
  )
}
