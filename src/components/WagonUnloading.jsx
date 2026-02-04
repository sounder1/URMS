'use client';

'use client';

import React, { useState } from 'react';
import WagonCard from './WagonCard';
import ConfirmModal from './ConfirmModal';
import "../styles/WagonUnloading.css"

function WagonUnloading() {
  const [wagons, setWagons] = useState([
    {
      id: 1,
      wagonId: 'BOXN-987654',
      product: 'BOXN',
      bags: 1196,
      weight: '59.8 MT',
      provider: 'UltraTech',
      loadedQuantity: '59.8 MT',
      unloadedQuantity: '',
      cutAndTorn: null,
      cutAndTornRemarks: '',
      damaged: null,
      damagedRemarks: '',
      shortExcess: null,
      shortExcessRemarks: '',
      expanded: true,
    },
    {
      id: 2,
      wagonId: 'BOXN-987655',
      product: 'BOXN',
      bags: 1204,
      weight: '60.2 MT',
      provider: 'UltraTech',
      loadedQuantity: '60.2 MT',
      unloadedQuantity: '',
      cutAndTorn: null,
      cutAndTornRemarks: '',
      damaged: null,
      damagedRemarks: '',
      shortExcess: null,
      shortExcessRemarks: '',
      expanded: false,
    },
    {
      id: 3,
      wagonId: 'BOXN-987656',
      product: 'BOXN',
      bags: 1178,
      weight: '58.9 MT',
      provider: 'UltraTech',
      loadedQuantity: '58.9 MT',
      unloadedQuantity: '',
      cutAndTorn: null,
      cutAndTornRemarks: '',
      damaged: null,
      damagedRemarks: '',
      shortExcess: null,
      shortExcessRemarks: '',
      expanded: false,
    },
    {
      id: 4,
      wagonId: 'BOXN-987657',
      product: 'BOXN',
      bags: 1150,
      weight: '57.5 MT',
      provider: 'UltraTech',
      loadedQuantity: '57.5 MT',
      unloadedQuantity: '',
      cutAndTorn: null,
      cutAndTornRemarks: '',
      damaged: null,
      damagedRemarks: '',
      shortExcess: null,
      shortExcessRemarks: '',
      expanded: false,
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedWagonId, setSelectedWagonId] = useState(null);
  const [remarkText, setRemarkText] = useState('');

  const handleMarkAsMissing = (id) => {
    setSelectedWagonId(id);
    setRemarkText('');
    setShowModal(true);
  };

  const handleConfirmMissing = () => {
    const wagon = wagons.find(w => w.id === selectedWagonId);
    console.log('Marked as missing:', wagon.wagonId, 'Remark:', remarkText);
    alert(`Wagon ${wagon.wagonId} marked as missing with remark: ${remarkText}`);
    setShowModal(false);
    setSelectedWagonId(null);
  };

  const handleCancelModal = () => {
    setShowModal(false);
    setSelectedWagonId(null);
  };

  const toggleWagon = (id) => {
    setWagons(wagons.map(w =>
      w.id === id ? { ...w, expanded: !w.expanded } : w
    ));
  };

  const updateWagon = (id, field, value) => {
    setWagons(wagons.map(w =>
      w.id === id ? { ...w, [field]: value } : w
    ));
  };

  const stats = {
    total: wagons.length,
    reviewed: wagons.filter(w => w.unloadedQuantity).length,
    missing: 0,
    exceptions: 1,
  };

  const selectedWagon = wagons.find(w => w.id === selectedWagonId);

  return (
    <div className="wagon-unloading">
      <div className="wagon-header">
        <button className="back-button">←</button>
        <div className="wagon-title">
          <h1>Wagon-wise Unloading</h1>
          <p>FNR-2026-001456</p>
        </div>
      </div>

      <div className="wagon-stats">
        <div className="stat-box total">
          <div className="stat-label">Total</div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-box reviewed">
          <div className="stat-label">Reviewed</div>
          <div className="stat-value">{stats.reviewed}</div>
        </div>
        <div className="stat-box missing">
          <div className="stat-label">Missing</div>
          <div className="stat-value">{stats.missing}</div>
        </div>
        <div className="stat-box exceptions">
          <div className="stat-label">Exceptions</div>
          <div className="stat-value">{stats.exceptions}</div>
        </div>
      </div>

      <div className="wagon-info">
        <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
        <p>Instructions: Expand each wagon card below and fill in the unloading details. Select Yes/No for each exception type and provide remarks where required.</p>
      </div>

      <div className="wagons-container">
        {wagons.map((wagon) => (
          <WagonCard
            key={wagon.id}
            wagon={wagon}
            onToggle={() => toggleWagon(wagon.id)}
            onUpdate={(field, value) => updateWagon(wagon.id, field, value)}
            onMarkAsMissing={() => handleMarkAsMissing(wagon.id)}
          />
        ))}
      </div>

      {showModal && selectedWagon && (
        <ConfirmModal
          wagonId={selectedWagon.wagonId}
          remark={remarkText}
          onRemarkChange={setRemarkText}
          onConfirm={handleConfirmMissing}
          onCancel={handleCancelModal}
        />
      )}
    </div>
  );
}

export default WagonUnloading;
