import React from "react";

export default function OrderCard({ order }) {
  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h2 className="text-xl font-semibold">{order.name}</h2>
      <p className="text-gray-600">Status: {order.status}</p>
      <p className="text-gray-600">Total Price: ₹{order.totalAmount}</p>

      <div className="mt-2">
        <h4 className="font-semibold">Items:</h4>
        <ul className="list-disc list-inside">
          {order.items.map((item, index) => (
            <li key={index}>
              {item.productName} - Quantity: {item.quantity}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
