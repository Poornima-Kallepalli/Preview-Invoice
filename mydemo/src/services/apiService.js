const API_BASE_URL = 'https://api.example.com'; // Replace with your actual API URL

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data for simulation
const mockOrdersData = [
  {
    id: 1,
    customer: 'John Doe',
    email: 'john@example.com',
    total: 120,
    paymentStatus: 'Paid',
    items: [
      { name: 'Product A', quantity: 2, price: 30 },
      { name: 'Product B', quantity: 1, price: 60 }
    ],
    date: '2023-10-01'
  },
  {
    id: 2,
    customer: 'Jane Smith',
    email: 'jane@example.com',
    total: 95,
    paymentStatus: 'Pending',
    items: [
      { name: 'Product C', quantity: 3, price: 25 },
      { name: 'Product D', quantity: 1, price: 20 }
    ],
    date: '2023-10-02'
  },
  {
    id: 3,
    customer: 'Alex Lee',
    email: 'alex@example.com',
    total: 76,
    paymentStatus: 'Failed',
    items: [
      { name: 'Product E', quantity: 2, price: 38 }
    ],
    date: '2023-10-03'
  }
];

export const apiService = {
  // Get all orders
  getOrders: async () => {
    try {
      // Simulate API call with delay
      await delay(1000); // 1 second delay to simulate network request
      
      // In a real app, this would be:
      // const response = await fetch(${API_BASE_URL}/orders);
      // if (!response.ok) {
      //   throw new Error('Failed to fetch orders');
      // }
      // return await response.json();
      
      // For now, return mock data
      return mockOrdersData;
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw error;
    }
  },

  // Get order by ID (if needed in the future)
  getOrderById: async (id) => {
    try {
      await delay(500);
      
      // In a real app:
      // const response = await fetch(${API_BASE_URL}/orders/);
      // if (!response.ok) {
      //   throw new Error('Failed to fetch order');
      // }
      // return await response.json();
      
      const order = mockOrdersData.find(order => order.id === id);
      if (!order) {
        throw new Error('Order not found');
      }
      return order;
    } catch (error) {
      console.error('Error fetching order:', error);
      throw error;
    }
  }
};
