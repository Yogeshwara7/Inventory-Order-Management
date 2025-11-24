import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../features/order/orderslice";
import OrderCard from "../components/OrderCard";

function OrdersPage() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  if (status === "loading") return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Orders</h1>

      {items.map((order) => (
        <OrderCard key={order._id} order={order} />
      ))}
    </div>
  );
}

export default OrdersPage;
