import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import NewBooking from './pages/NewBooking';
import Timeline from './pages/Timeline';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="new-booking" element={<NewBooking />} />
          <Route path="timeline" element={<Timeline />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;