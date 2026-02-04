'use client';

'use client';

import React from 'react';
import "../styles/ConfirmModal.css"

function ConfirmModal({ wagonId, remark, onRemarkChange, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <span className="modal-icon">⚠</span>
          <h2>Confirm Missing Wagon</h2>
        </div>

        <p className="modal-message">
          Are you sure you want to report wagon <strong>{wagonId}</strong> as missing?
        </p>

        <div className="modal-warning">
          <span className="warning-icon">⚠</span>
          <p>Once submitted, this action cannot be reversed.</p>
        </div>

        <div className="modal-form-group">
          <label>Remarks *</label>
          <textarea
            className="modal-textarea"
            placeholder="Enter reason for marking wagon as missing..."
            value={remark}
            onChange={(e) => onRemarkChange(e.target.value)}
          />
        </div>

        <div className="modal-buttons">
          <button className="modal-btn cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button className="modal-btn confirm-btn" onClick={onConfirm}>
            Confirm Missing
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
