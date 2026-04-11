import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import DictionaryPage from './pages/DictionaryPage';
import WebcamPage from './pages/WebcamPage';
import QuizPage from './pages/QuizPage';
import LoginPage from './pages/LoginPage';

const CameraCleanup = () => {
  const location = useLocation();

  useEffect(() => {
    // On every route change, stop any lingering camera streams
    return () => {
      navigator.mediaDevices.enumerateDevices()
        .then(() => {
          // Stop all video tracks globally
          const videos = document.querySelectorAll('video');
          videos.forEach(video => {
            if (video.srcObject) {
              const stream = video.srcObject;
              const tracks = stream.getTracks();
              tracks.forEach(t => {
                t.stop();
              });
              video.srcObject = null;
            }
          });
        })
        .catch(() => {});
    };
  }, [location.pathname]);

  const showNavbar = location.pathname !== '/login';

  return (
    <>
      {showNavbar && <Navbar />}
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-dark-bg transition-colors duration-200 flex flex-col font-sans">
        <CameraCleanup />
        <main className="flex-1">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<HomePage />} />
            <Route path="/dictionary" element={<DictionaryPage />} />
            <Route path="/webcam" element={<WebcamPage />} />
            <Route path="/quiz" element={<QuizPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
