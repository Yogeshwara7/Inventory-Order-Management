import { Link } from "react-router-dom";
import React from "react";
const Navbar = () => {
    return (
        <nav className="bg-white shadow mb-4">  
        <h1 className="text-2xl font-bold text-gray-800">Inventory Management</h1>
        <div className ="space-x-4">
            <Link to ="/" className="text-gray-600 hover:text-gray-800">Products</Link>
            <Link to ="/orders" className="text-gray-600 hover:text-gray-800">Orders</Link>
            <Link to ="/orders/create" className="text-gray-600 hover:text-gray-800">Create Order</Link>
        </div>
        </nav>
    );
}

export default Navbar;