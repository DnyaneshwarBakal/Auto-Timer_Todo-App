 import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import About from './components/About.jsx';
import HomeCounter from './components/HomeCounter.jsx';
import './App.css';

function App() {

  useEffect(() => {
    // Disable Right-Click
    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    
    // Disable Keyboard Shortcuts for Dev Tools
    const handleKeyDown = (e) => {
      if (e.key === 'F12' || e.keyCode === 123 || (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) || (e.ctrlKey && e.key === 'U')) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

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