import React from "react";

export default function Productcard({ product }) {
  const { name, price, stock } = product; 
  const lowstock = stock < 10;

  return (
    <div className={`bg-white p-5 rounded-lg shadow-md mb-5 transition-shadow hover:shadow-lg ${lowstock ? 'border-2 border-red-500' : 'border border-gray-200'}`}>
      <h2 className="text-2xl font-bold mb-2">{name}</h2>
      <p className="text-gray-700 mb-1">Price: <span className="font-semibold">${price}</span></p>
      <p className="text-gray-700 mb-2">Stock: <span className={`${lowstock ? 'text-red-600 font-bold' : ''}`}>{stock}</span></p>
      {lowstock && <p className="text-red-600 font-bold uppercase">Low Stock!</p>}
    </div>
  );
}
