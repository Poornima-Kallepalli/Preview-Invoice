import React, { useState, useEffect } from 'react';
import './generateInvoice.css';
import SelectedOrder from './SelectedOrder';
import PreviewModal from './PreviewModal';
import GenerateInvoiceModal from './GenerateInvoiceModal';
import { apiService } from '../services/apiService';

const mockTemplates = [
  {
    id: 1,
    name: 'Simple',
    description: 'Clean and minimalist design',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ccc;">
        <h1>Invoice</h1>
        <p><strong>Order ID:</strong> {{orderId}}</p>
        <p><strong>Customer:</strong> {{customer}}</p>
        <p><strong>Email:</strong> {{email}}</p>
        <p><strong>Date:</strong> {{date}}</p>
        <h2>Items</h2>
        <ul>
          {{items}}
        </ul>
        <p><strong>Total:</strong> {{total}}</p>
      </div>
    `
  },
  {
    id: 2,
    name: 'Detailed',
    description: 'Professional with full table layout',
    html: `
      <div style="font-family: 'Times New Roman', serif; max-width: 800px; margin: 0 auto; padding: 30px; border: 2px solid #000; background: #f9f9f9;">
        <header style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #333;">Invoice</h1>
          <p>Order #{{orderId}}</p>
        </header>
        <section style="margin-bottom: 20px;">
          <h3>Customer Information</h3>
          <p>Name: {{customer}}</p>
          <p>Email: {{email}}</p>
          <p>Date: {{date}}</p>
        </section>
        <section>
          <h3>Order Details</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: #ddd;">
                <th style="border: 1px solid #ccc; padding: 8px;">Item</th>
                <th style="border: 1px solid #ccc; padding: 8px;">Qty</th>
                <th style="border: 1px solid #ccc; padding: 8px;">Price</th>
                <th style="border: 1px solid #ccc; padding: 8px;">Total</th>
              </tr>
            </thead>
            <tbody>
              {{itemsTable}}
            </tbody>
          </table>
          <p style="text-align: right; font-size: 18px; margin-top: 20px;"><strong>Grand Total: {{total}}</strong></p>
        </section>
      </div>
    `
  },
  {
    id: 3,
    name: 'Corporate',
    description: 'Business template with branding',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 900px; margin: 0 auto; padding: 40px; background: #ffffff; border: 1px solid #ddd;">
        <div style="border-bottom: 3px solid #1976d2; padding-bottom: 20px; margin-bottom: 20px;">
          <h2 style="color: #1976d2; margin: 0;">INVOICE</h2>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px;">
          <div>
            <p style="font-weight: bold;">{{customer}}</p>
            <p>{{email}}</p>
          </div>
          <div style="text-align: right;">
            <p><strong>Invoice #:</strong> {{orderId}}</p>
            <p><strong>Date:</strong> {{date}}</p>
          </div>
        </div>
        <table style="width: 100%; border-collapse: collapse; margin: 30px 0;">
          <thead>
            <tr style="background: #f5f5f5; border-bottom: 2px solid #1976d2;">
              <th style="padding: 12px; text-align: left;">Item</th>
              <th style="padding: 12px; text-align: right;">Qty</th>
              <th style="padding: 12px; text-align: right;">Price</th>
              <th style="padding: 12px; text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>
            {{itemsTable}}
          </tbody>
        </table>
        <div style="text-align: right; font-size: 16px; font-weight: bold; padding-top: 20px; border-top: 2px solid #1976d2;">
          <p>Total: {{total}}</p>
        </div>
      </div>
    `
  }
];

const GenerateInvoice = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [previewHtml, setPreviewHtml] = useState('');

  // Generate Invoice Modal state
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState(mockTemplates[0].id);
  const [templatePreviewId, setTemplatePreviewId] = useState(null);
  const [invoiceForm, setInvoiceForm] = useState({
    invoiceDate: new Date().toISOString().split('T')[0],
    paymentMethod: 'Credit Card',
    notes: ''
  });
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError(null);
        const ordersData = await apiService.getOrders();
        setOrders(ordersData);
      } catch (err) {
        setError('Failed to load orders. Please try again.');
        console.error('Error fetching orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);



  const selectOrder = (order) => {
    setSelectedOrder(order);
    setShowPreview(false);
  };

  const handlePreviewOrder = (order) => {
    selectOrder(order);
    generatePreview(order, mockTemplates[0].id);
  };

  const openGenerateModal = (order) => {
    setSelectedOrder(order);
    setShowGenerateModal(true);
    setSelectedTemplateId(mockTemplates[0].id);
  };

  const closeGenerateModal = () => {
    setShowGenerateModal(false);
    setTemplatePreviewId(null);
  };

  const generatePreview = (orderData, templateId) => {
    const order = orderData || selectedOrder;
    const template = mockTemplates.find(t => t.id === templateId);
    if (!order || !template) return;

    let html = template.html;

    html = html.replace('{{orderId}}', order.id);
    html = html.replace('{{customer}}', order.customer);
    html = html.replace('{{email}}', order.email);
    html = html.replace('{{date}}', order.date);
    html = html.replace('{{total}}', order.total);

    if (html.includes('{{items}}')) {
      const itemsHtml = order.items
        .map(item => `<li>${item.name} - Qty: ${item.quantity} - $${item.price * item.quantity}</li>`)
        .join('');
      html = html.replace('{{items}}', itemsHtml);
    }

    if (html.includes('{{itemsTable}}')) {
      const itemsTable = order.items
        .map(item => `
        <tr>
          <td style="border: 1px solid #ddd; padding: 8px;">${item.name}</td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">${item.quantity}</td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">$${item.price}</td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">$${item.price * item.quantity}</td>
        </tr>
      `)
        .join('');
      html = html.replace('{{itemsTable}}', itemsTable);
    }

    setPreviewHtml(html);
    setShowPreview(true);
  };

  const handleTemplateSelect = (templateId) => {
    setSelectedTemplateId(templateId);
  };

  const handleTemplatePreview = (templateId) => {
    if (templatePreviewId === templateId) {
      setTemplatePreviewId(null);
    } else {
      setTemplatePreviewId(templateId);
      if (selectedOrder) {
        generatePreview(selectedOrder, templateId);
      }
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setInvoiceForm(prev => ({ ...prev, [name]: value }));
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleGenerateSubmit = async () => {
    if (!selectedOrder || !selectedTemplateId) {
      showToast('Please select a template', 'error');
      return;
    }

    try {
      const invoiceData = {
        orderId: selectedOrder.id,
        invoiceDate: invoiceForm.invoiceDate,
        paymentMethod: invoiceForm.paymentMethod,
        notes: invoiceForm.notes,
        templateId: selectedTemplateId
      };

      console.log('Generating invoice:', invoiceData);

      showToast('Invoice generated successfully!', 'success');
      closeGenerateModal();
    } catch (error) {
      showToast('Failed to generate invoice', 'error');
    }
  };

  return (
    <div className='invoice-generator'>
      <h1>Orders</h1>

      {loading && (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <p>Loading orders...</p>
        </div>
      )}

      {error && (
        <div style={{ textAlign: 'center', padding: '20px', color: 'red' }}>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      )}

      {!loading && !error && (

      <div className="orders-section">
        <div className="orders-table-wrapper">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Payment Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} className={selectedOrder && selectedOrder.id === order.id ? 'selected-row' : ''}>
                  <td>{order.id}</td>
                  <td>{order.customer}</td>
                  <td>${order.total}</td>
                  <td><span className={`status-pill ${order.paymentStatus.toLowerCase()}`}>{order.paymentStatus}</span></td>
                  <td className="action-buttons">
                    <button type="button" className="secondary" onClick={() => handlePreviewOrder(order)}>
                      Preview
                    </button>
                    <button type="button" onClick={() => openGenerateModal(order)}>
                      Generate Invoice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="orders-card-list">
            {orders.map(order => (
              <div key={order.id} className={`order-card ${selectedOrder && selectedOrder.id === order.id ? 'selected-card' : ''}`}>
                <div className="order-card-row">
                  <span className="card-label">Order ID</span>
                  <span>{order.id}</span>
                </div>
                <div className="order-card-row">
                  <span className="card-label">Customer</span>
                  <span>{order.customer}</span>
                </div>
                <div className="order-card-row">
                  <span className="card-label">Total</span>
                  <span>${order.total}</span>
                </div>
                <div className="order-card-row">
                  <span className="card-label">Status</span>
                  <span className={`status-pill ${order.paymentStatus.toLowerCase()}`}>{order.paymentStatus}</span>
                </div>
                <div className="action-buttons">
                  <button type="button" className="secondary" onClick={() => handlePreviewOrder(order)}>
                    Preview
                  </button>
                  <button type="button" onClick={() => openGenerateModal(order)}>
                    Generate Invoice
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

            )}

      <SelectedOrder selectedOrder={selectedOrder} />

      <PreviewModal showPreview={showPreview} previewHtml={previewHtml} onClose={() => setShowPreview(false)} />

      <GenerateInvoiceModal
        showGenerateModal={showGenerateModal}
        selectedTemplateId={selectedTemplateId}
        templatePreviewId={templatePreviewId}
        invoiceForm={invoiceForm}
        previewHtml={previewHtml}
        mockTemplates={mockTemplates}
        onClose={closeGenerateModal}
        onTemplateSelect={handleTemplateSelect}
        onTemplatePreview={handleTemplatePreview}
        onFormChange={handleFormChange}
        onGenerateSubmit={handleGenerateSubmit}
      />

      {toast.show && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default GenerateInvoice;











