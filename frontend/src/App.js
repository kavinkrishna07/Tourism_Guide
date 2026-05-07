import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Monument from './pages/Monument';
import Loading from './pages/Loading';
import QrDetails from './pages/QrDetails';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/monument/:id" element={<Monument />} />
      <Route path="/loading" element={<Loading />} />
      <Route path="/qr-details" element={<QrDetails />} />
    </Routes>
  );
}

export default App;
