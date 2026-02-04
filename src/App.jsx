// import Auth from "./Auth";
// import Rake from "./rakeList";
// function App() {
//   return <Rake/>;
// }

// export default App;
'use client';

import React, { useState } from 'react';
import './App.css';
import WagonUnloading from './components/WagonUnloading';
import AssignedRakes from './components/AssignedRakes';

function App() {
  const [currentPage, setCurrentPage] = useState('rakes'); // 'rakes' or 'unloading'

  return (
    <div className="app">
      <div className="nav-buttons">
        <button 
          className={currentPage === 'rakes' ? 'active' : ''}
          onClick={() => setCurrentPage('rakes')}
        >
          My Assigned Rakes
        </button>
        <button 
          className={currentPage === 'unloading' ? 'active' : ''}
          onClick={() => setCurrentPage('unloading')}
        >
          Wagon Unloading
        </button>
      </div>

      {currentPage === 'rakes' && <AssignedRakes onStartUnloading={() => setCurrentPage('unloading')} />}
      {currentPage === 'unloading' && <WagonUnloading />}
    </div>
  );
}

export default App;
