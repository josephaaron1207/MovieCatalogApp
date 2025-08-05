import React from 'react';
import Navbar from '../components/Navbar';

function Dashboard() {
  return (
    <div>
      <Navbar />
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
      }}>
        <h1 style={{
          color: '#fff',
          fontWeight: 'bold',
          fontSize: '36px',
        }}>
          Welcome to the WATCHSPACE!
        </h1>
      </div>
    </div>
  );
}

export default Dashboard;