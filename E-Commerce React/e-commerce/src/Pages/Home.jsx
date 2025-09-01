import React from 'react'
import { products } from '../Data/products'
import { Link, NavLink } from 'react-router-dom'
export default function Home() {
  return (
    <>
    <div className='grid sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-5 mx-auto max-w-[80%]'>
      
        {products.map((product)=>(
          <div 
          key={product.id}
          className
          ='border border-sky-300 mb-8 max-w-[80%] h-[100%] md:h-[100%] mx-auto p-5 shadow 
             hover:scale-110 hover:shadow-lg transition-transform duration-300 rounded-lg'
          >
            <img 
    src={product.image}
    className="w-70 h-[60%] object-fit mb-3 rounded" 
    alt={product.name} 
  />

          <div className=''>

          <h2 className="text-sm mb-[2%] md:text-md font-semibold">Product: {product.name}</h2>
          <h2 className="text-sm mb-[2%] text-gray-600">Category: {product.category}</h2>
          <h2 className="text-sm mb-[2%] text-gray-600">Color: {product.color}</h2>
          <p className="text-base md:mb-[3%]  font-bold md:text-sm  text-gray-800">Price: {product.price} EGP</p>

          <button className="  bg-blue-600 sm:mt-0 md: mt-[0%] md:p-2
          hover:cursor-pointer text-white
          px-4 py-2 rounded hover:bg-blue-700">
        Add to Cart
      </button>
          </div>
      
      </div>
        ))}
    </div>
    
    </>
  )
}
