import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Resources from './pages/Resources';
import VisitorCounter from './components/VisitorCounter';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark text-light selection:bg-primary selection:text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resource" element={<><Resources /><div className="weave" aria-hidden="true" /></>} />
        </Routes>

        <footer className="relative bg-deep">
          <div className="wrap flex flex-col gap-2 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-base text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Anjil Adhikari. All rights reserved.</p>
            <VisitorCounter />
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
