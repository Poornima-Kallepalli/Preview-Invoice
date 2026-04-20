import React from 'react';

const SelectedOrder = ({ selectedOrder }) => {
  if (!selectedOrder) return null;

  return (
    <div className='order-details'>
      <h2>Selected Order</h2>
      <p><strong>Order ID:</strong> {selectedOrder.id}</p>
      <p><strong>Customer:</strong> {selectedOrder.customer}</p>
      <p><strong>Email:</strong> {selectedOrder.email}</p>
      <p><strong>Date:</strong> {selectedOrder.date}</p>
      <p><strong>Total:</strong> </p>
      <p><strong>Status:</strong> {selectedOrder.paymentStatus}</p>
    </div>
  );
};

export default SelectedOrder;
