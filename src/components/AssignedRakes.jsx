'use client';

'use client';

import React, { useState } from 'react';
import "../styles/AssignedRakes.css"

function AssignedRakes({ onStartUnloading }) {
  const [filterStatus, setFilterStatus] = useState('all');

  const rakes = [
    {
      id: 'FNR-2026-001456',
      wagons: 4,
      route: 'Korba',
      location: 'Angul Plant',
      status: 'Reached',
      eta: '04 Feb, 12:26 pm',
      action: 'Start Unloading',
    },
    {
      id: 'FNR-2026-001234',
      wagons: 5,
      route: 'Jharsuguda',
      location: 'Angul Plant',
      status: 'Reached',
      eta: '02 Feb, 02:30 pm',
      priority: true,
      action: 'Start Unloading',
    },
    {
      id: 'FNR-2026-001189',
      wagons: 3,
      route: 'Talcher',
      location: 'Angul Plant',
      status: 'Departed',
      eta: '03 Feb, 08:00 am',
      action: 'View Details',
    },
    {
      id: 'FNR-2026-001098',
      wagons: 2,
      route: 'Raigarh',
      location: 'Angul Plant',
      status: 'Completed',
      eta: '30 Jan, 04:00 pm',
      action: 'View Details',
    },
    {
      id: 'FNR-2026-001067',
      wagons: 3,
      route: 'Bokaro',
      location: 'Angul Plant',
      status: 'Ready to Upload',
      eta: '05 Feb, 06:00 pm',
      action: 'Start Unloading',
    },
    {
      id: 'FNR-2026-001045',
      wagons: 4,
      route: 'Visakhapatnam',
      location: 'Angul Plant',
      status: 'Reached',
      eta: '06 Feb, 10:15 am',
      action: 'Start Unloading',
    },
    {
      id: 'FNR-2026-001023',
      wagons: 2,
      route: 'Durgapur',
      location: 'Angul Plant',
      status: 'Completed',
      eta: '28 Jan, 02:30 pm',
      action: 'View Details',
    },
    {
      id: 'FNR-2026-001001',
      wagons: 5,
      route: 'Bhilai',
      location: 'Angul Plant',
      status: 'Departed',
      eta: '04 Feb, 04:00 pm',
      action: 'View Details',
    },
  ];

  const getStatusClass = (status) => {
    return status.toLowerCase().replace(/ /g, '-');
  };

  const getStatusColor = (status) => {
    if (status === 'Reached') return 'green';
    if (status === 'Completed') return 'darkgreen';
    if (status === 'Departed') return 'orange';
    if (status === 'Ready to Upload') return 'blue';
    return 'gray';
  };

  return (
    <div className="assigned-rakes">
      <div className="rakes-header">
        <div className="logo">
          <div className="logo-placeholder">UltraTech</div>
        </div>
        <div className="rakes-title">
          <h1>My Assigned Rakes</h1>
          <p>{rakes.length} rake(s) assigned</p>
        </div>
        <div className="rakes-icons">
          <button className="icon-btn">?</button>
          <button className="icon-btn bell">
            <span className="badge">2</span>
          </button>
          <button className="icon-btn user">👤</button>
        </div>
      </div>

      <div className="alerts-container">
        <div className="alert alert-success">
          <span className="alert-icon">✓</span>
          <div className="alert-content">
            <strong>2 Rakes Reached</strong>
            <p>Ready for unloading - FNR-2026-001456, FNR-2026-001234</p>
          </div>
        </div>
        <div className="alert alert-danger">
          <span className="alert-icon">⚠</span>
          <div className="alert-content">
            <strong>2 Priority Rakes</strong>
            <p>Urgent attention required - FNR-2026-001234, FNR-2026-001678</p>
          </div>
        </div>
      </div>

      <div className="filter-section">
        <h3>Filter by Status</h3>
        <div className="filter-buttons">
          <button
            className={filterStatus === 'all' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilterStatus('all')}
          >
            All ({rakes.length})
          </button>
          <button
            className={filterStatus === 'ready' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilterStatus('ready')}
          >
            Ready to Upload
          </button>
          <button
            className={filterStatus === 'completed' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilterStatus('completed')}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="rakes-table-container">
        <table className="rakes-table">
          <thead>
            <tr>
              <th>RAKE / FNR</th>
              <th>ROUTE</th>
              <th>STATUS</th>
              <th>ETA</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {rakes.map((rake) => (
              <tr key={rake.id}>
                <td className="rake-cell">
                  <div className="rake-id">
                    <span className="wagon-icon">📦</span>
                    <div>
                      <a href="#" className="rake-link">{rake.id}</a>
                      {rake.priority && <span className="priority-badge">Priority</span>}
                      <div className="rake-meta">{rake.wagons} wagons</div>
                    </div>
                  </div>
                </td>
                <td className="route-cell">
                  <div className="route-info">
                    <span className="location-icon">📍</span>
                    <div>
                      <div>{rake.route}</div>
                      <div className="route-sub">— {rake.location}</div>
                    </div>
                  </div>
                </td>
                <td className="status-cell">
                  <span className={`status-badge status-${getStatusColor(rake.status)}`}>
                    {rake.status}
                  </span>
                </td>
                <td className="eta-cell">
                  <div className="eta-info">
                    <span className="clock-icon">🕐</span>
                    {rake.eta}
                  </div>
                </td>
                <td className="action-cell">
                  <button 
                    className="action-btn"
                    onClick={() => {
                      if (rake.action === 'Start Unloading') {
                        onStartUnloading();
                      }
                    }}
                  >
                    {rake.action === 'Start Unloading' ? '▶ ' : ''}{rake.action}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AssignedRakes;
