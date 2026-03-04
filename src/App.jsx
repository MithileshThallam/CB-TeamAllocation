import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TeamForm from './components/TeamForm';
import SpinWheel from './components/SpinWheel';

function App() {
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    // Check if team data exists and if spun
    const teamData = localStorage.getItem('teamData');
    const hasSpun = localStorage.getItem('hasSpun');

    if (teamData && hasSpun) {
      setCurrentPage(2);
    } else if (teamData) {
      setCurrentPage(2);
    }

    // Prevent back navigation
    const handlePopState = (e) => {
      e.preventDefault();
      window.history.pushState(null, null, window.location.href);
    };

    window.history.pushState(null, null, window.location.href);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleNext = () => {
    setCurrentPage(2);
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentPage}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -100 }}
        transition={{ duration: 0.5 }}
      >
        {currentPage === 1 ? <TeamForm onNext={handleNext} /> : <SpinWheel />}
      </motion.div>
    </AnimatePresence>
  );
}

export default App;