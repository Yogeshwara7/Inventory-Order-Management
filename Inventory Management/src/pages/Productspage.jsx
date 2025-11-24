import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/product/productslice";
import ProductCard from "../components/ProductCard";

function ProductsPage() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);


  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === "loading") return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <div>
        {items.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;
