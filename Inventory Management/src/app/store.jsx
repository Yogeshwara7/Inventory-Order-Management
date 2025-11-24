import { configureStore } from '@reduxjs/toolkit';
import ProductsReducer from '../features/product/productslice';
import OrdersReducer from '../features/order/orderslice';

export const store = configureStore({
  reducer: {
    products: ProductsReducer,
    orders: OrdersReducer
  }
});
