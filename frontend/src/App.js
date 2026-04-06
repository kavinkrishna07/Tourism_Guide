import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Monument from './pages/Monument';
import Loading from './pages/Loading';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/monument/:id" element={<Monument />} />
      <Route path="/loading" element={<Loading />} />
    </Routes>
  );
}

export default App;
