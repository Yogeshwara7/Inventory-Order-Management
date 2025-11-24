import React from "react";
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchOrders = createAsyncThunk('orders/fetchOrders', async () => {
    const response = await axios.get('/api/orders');
    return response.data;
});

export const addOrder = createAsyncThunk('orders/addOrder', async (order) => {
    const response = await axios.post('/api/orders', order);
    return response.data;
});

const initialState = {
    items: [],
    status: 'idle',
    error: null
};

const Orderslice = createSlice({
    name: 'orders',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchOrders.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchOrders.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(addOrder.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })
            .addCase(fetchOrders.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error?.message || 'Failed to fetch orders';
            });
    },
});

export default Orderslice.reducer;
