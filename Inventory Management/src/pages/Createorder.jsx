import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/product/productslice";
import { addOrder } from "../features/order/orderslice";

function CreateOrderPage() {
  const dispatch = useDispatch();

  const { items: products, status } = useSelector((state) => state.products);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedProduct) {
      alert("Select a product");
      return;
    }

    dispatch(
      addOrder({
        productId: selectedProduct,
        quantity: qty
      })
    );

    alert("Order Created");
    setSelectedProduct("");
    setQty(1);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Create Order</h1>

      {status === "loading" && <p>Loading products...</p>}

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Product Select */}
        <select
          className="p-2 border rounded"
          value={selectedProduct}
          onChange={(e) => setSelectedProduct(e.target.value)}
        >
          <option value="">Select product</option>
          {products.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name} (Stock: {p.stock})
            </option>
          ))}
        </select>

        {/* Qty Input */}
        <input
          type="number"
          className="p-2 border rounded"
          value={qty}
          min="1"
          onChange={(e) => setQty(Number(e.target.value))}
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create Order
        </button>
      </form>
    </div>
  );
}

export default CreateOrderPage;
