import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Productpage from './pages/Productspage';
import Navbar from './components/Navbar';
import Orderpage from './pages/Orderpage';
import CreateOrderPage from './pages/Createorder';
import React from 'react';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 p-6 flex flex-col">
        <Navbar />

        <main className="flex-grow mt-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Productpage />} />
            <Route path="/orders" element={<Orderpage />} />
            <Route path="/orders/create" element={<CreateOrderPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
