// App.jsx

import { useEffect } from 'react'; // Step 1: Import useEffect
import { Routes, Route } from 'react-router-dom';
import About from './components/About.jsx';
import Navbar from './components/Navbar.jsx';
import HomeCounter from './components/HomeCounter.jsx';
import './App.css';

function App() {

  // Step 2: Add this useEffect to handle event listeners
  useEffect(() => {
    // --- Disable Right-Click ---
    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    
    // --- Disable Keyboard Shortcuts for Dev Tools ---
    const handleKeyDown = (e) => {
      // Disable F12
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
      }
      // Disable Ctrl+Shift+I
      if (e.ctrlKey && e.shiftKey && e.key === 'I') {
        e.preventDefault();
      }
      // Disable Ctrl+Shift+J
      if (e.ctrlKey && e.shiftKey && e.key === 'J') {
        e.preventDefault();
      }
      // Disable Ctrl+U
      if (e.ctrlKey && e.key === 'U') {
        e.preventDefault();
      }
    };

    // Add event listeners when the component mounts
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    // Cleanup: remove event listeners when the component unmounts
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []); // The empty array ensures this effect runs only once

  return (
    <div className="app-container">
      <div className="background-3d"></div>
      <div className="app-layout">
        <main className="content-container">
          <Routes>
            <Route path="/" element={<HomeCounter />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;