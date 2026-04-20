import React from 'react';

const GenerateInvoiceModal = ({
  showGenerateModal,
  selectedTemplateId,
  templatePreviewId,
  invoiceForm,
  previewHtml,
  mockTemplates,
  onClose,
  onTemplateSelect,
  onTemplatePreview,
  onFormChange,
  onGenerateSubmit
}) => {
  if (!showGenerateModal) return null;

  return (
    <div className='modal-overlay'>
      <div className='generate-invoice-modal'>
        <div className='modal-header'>
          <h2>Generate Invoice</h2>
          <button type='button' className='close-btn' onClick={onClose}>
            ?
          </button>
        </div>

        <div className='modal-body'>
          <div className='modal-form-section'>
            <div className='form-group'>
              <label htmlFor='invoiceDate'>Invoice Date:</label>
              <input
                type='date'
                id='invoiceDate'
                name='invoiceDate'
                value={invoiceForm.invoiceDate}
                onChange={onFormChange}
              />
            </div>

            <div className='form-group'>
              <label htmlFor='paymentMethod'>Payment Method:</label>
              <select
                id='paymentMethod'
                name='paymentMethod'
                value={invoiceForm.paymentMethod}
                onChange={onFormChange}
              >
                <option>Credit Card</option>
                <option>Debit Card</option>
                <option>Bank Transfer</option>
                <option>PayPal</option>
                <option>Cheque</option>
              </select>
            </div>

            <div className='form-group'>
              <label htmlFor='notes'>Notes (Optional):</label>
              <textarea
                id='notes'
                name='notes'
                value={invoiceForm.notes}
                onChange={onFormChange}
                rows='4'
                placeholder='Add any additional notes for the invoice...'
              />
            </div>
          </div>

          <div className='template-section'>
            <h3>Select Template</h3>
            <div className='template-grid'>
              {mockTemplates.map(template => (
                <div
                  key={template.id}
                  className={	emplate-card }
                  onClick={() => onTemplateSelect(template.id)}
                >
                  <div className='template-icon'>??</div>
                  <h4>{template.name}</h4>
                  <p>{template.description}</p>
                  <button
                    type='button'
                    className='preview-template-btn'
                    onClick={e => {
                      e.stopPropagation();
                      onTemplatePreview(template.id);
                    }}
                  >
                    {templatePreviewId === template.id ? 'Hide' : 'Preview'}
                  </button>
                </div>
              ))}
            </div>

            {templatePreviewId && (
              <div className='template-preview'>
                <h4>Template Preview</h4>
                <div
                  className='preview-content-small'
                  dangerouslySetInnerHTML={{
                    __html: previewHtml || 'Select an order first to see preview'
                  }}
                />
              </div>
            )}
          </div>
        </div>

        <div className='modal-footer'>
          <button type='button' className='secondary' onClick={onClose}>
            Cancel
          </button>
          <button type='button' onClick={onGenerateSubmit}>
            Generate Invoice
          </button>
        </div>
      </div>
    </div>
  );
};

export default GenerateInvoiceModal;
