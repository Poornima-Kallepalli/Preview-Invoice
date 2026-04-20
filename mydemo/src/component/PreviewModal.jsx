import React from 'react';

const PreviewModal = ({ showPreview, previewHtml, onClose }) => {
  if (!showPreview) return null;

  return (
    <div className='preview-modal'>
      <div className='preview-content'>
        <h2>Invoice Preview</h2>
        <div dangerouslySetInnerHTML={{ __html: previewHtml }} />
        <div className='preview-actions'>
          <button type='button' onClick={onClose}>
            Back
          </button>
          <button type='button' onClick={onClose}>
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;
