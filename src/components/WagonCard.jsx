'use client';

'use client';

import React from 'react';
import "../styles/WagonCard.css"

function WagonCard({ wagon, onToggle, onUpdate, onMarkAsMissing }) {
  return (
    <div className="wagon-card">
      <div className="wagon-card-header" onClick={onToggle}>
        <div className="wagon-info-compact">
          <div className="wagon-title-compact">
            <h3>Wagon {wagon.id}: {wagon.wagonId}</h3>
            <span className="wagon-info-icon">ⓘ</span>
          </div>
          <p>{wagon.product} • {wagon.bags} bags • {wagon.weight} • {wagon.provider}</p>
        </div>
        <button className="toggle-btn">{wagon.expanded ? '−' : '+'}</button>
      </div>

      {wagon.expanded && (
        <div className="wagon-card-content">
          {/* Unloaded Quantity */}
          <div className="form-section">
            <div className="form-group-label">
              <label>Unloaded Quantity (MT) *</label>
              <span className="form-hint">Loaded: {wagon.loadedQuantity} • Default is loaded quantity (edit if different)</span>
            </div>
            <input
              type="text"
              value={wagon.unloadedQuantity}
              onChange={(e) => onUpdate('unloadedQuantity', e.target.value)}
              placeholder={wagon.loadedQuantity}
              className="form-input"
            />
          </div>

          {/* Cut & Torn */}
          <div className="form-section">
            <label>Cut & Torn (C&T) *</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name={`cut-torn-${wagon.id}`}
                  checked={wagon.cutAndTorn === 'yes'}
                  onChange={() => onUpdate('cutAndTorn', 'yes')}
                />
                <span>Yes</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name={`cut-torn-${wagon.id}`}
                  checked={wagon.cutAndTorn === 'no'}
                  onChange={() => onUpdate('cutAndTorn', 'no')}
                />
                <span>No</span>
              </label>
            </div>
            {wagon.cutAndTorn && (
              <textarea
                className="form-remarks"
                placeholder="Enter details about cut and torn bags..."
                value={wagon.cutAndTornRemarks}
                onChange={(e) => onUpdate('cutAndTornRemarks', e.target.value)}
              />
            )}
          </div>

          {/* Damaged */}
          <div className="form-section">
            <label>Damaged *</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name={`damaged-${wagon.id}`}
                  checked={wagon.damaged === 'yes'}
                  onChange={() => onUpdate('damaged', 'yes')}
                />
                <span>Yes</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name={`damaged-${wagon.id}`}
                  checked={wagon.damaged === 'no'}
                  onChange={() => onUpdate('damaged', 'no')}
                />
                <span>No</span>
              </label>
            </div>
            {wagon.damaged && (
              <textarea
                className="form-remarks"
                placeholder="Enter details about damaged material..."
                value={wagon.damagedRemarks}
                onChange={(e) => onUpdate('damagedRemarks', e.target.value)}
              />
            )}
          </div>

          {/* Short / Excess */}
          <div className="form-section">
            <label>Short / Excess *</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name={`short-excess-${wagon.id}`}
                  checked={wagon.shortExcess === 'yes'}
                  onChange={() => onUpdate('shortExcess', 'yes')}
                />
                <span>Yes</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name={`short-excess-${wagon.id}`}
                  checked={wagon.shortExcess === 'no'}
                  onChange={() => onUpdate('shortExcess', 'no')}
                />
                <span>No</span>
              </label>
            </div>
            {wagon.shortExcess && (
              <textarea
                className="form-remarks"
                placeholder="Enter details about short or excess quantity..."
                value={wagon.shortExcessRemarks}
                onChange={(e) => onUpdate('shortExcessRemarks', e.target.value)}
              />
            )}
          </div>

          {/* Mark as Missing Button */}
          <button className="mark-missing-btn" onClick={onMarkAsMissing}>
            Mark Wagon as Missing
          </button>
        </div>
      )}
    </div>
  );
}

export default WagonCard;
