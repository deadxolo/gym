import { useState, useEffect } from 'react';

function Blueprint({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => {
        setFadeOut(true);
        setTimeout(() => {
          onComplete();
        }, 500);
      }, 300);
    }
  }, [progress, onComplete]);

  return (
    <div className={`blueprint-container ${fadeOut ? 'fade-out' : ''}`}>
      <div className="blueprint-content">
        {/* Animated Grid Background */}
        <div className="blueprint-grid"></div>

        {/* Logo Animation */}
        <div className="blueprint-logo">
          <div className="logo-icon">
            <i className="fas fa-dumbbell"></i>
          </div>
          <div className="logo-text">
            <span className="logo-fit">Fit</span>
            <span className="logo-zone">Zone</span>
          </div>
        </div>

        {/* Tagline */}
        <p className="blueprint-tagline">Transform Your Body & Mind</p>

        {/* Loading Bar */}
        <div className="blueprint-loader">
          <div className="loader-track">
            <div
              className="loader-progress"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="loader-text">
            <span>Initializing</span>
            <span className="loader-dots">
              <span>.</span><span>.</span><span>.</span>
            </span>
            <span className="loader-percent">{progress}%</span>
          </div>
        </div>

        {/* Animated Elements */}
        <div className="blueprint-elements">
          <div className="element element-1"><i className="fas fa-heartbeat"></i></div>
          <div className="element element-2"><i className="fas fa-fire"></i></div>
          <div className="element element-3"><i className="fas fa-bolt"></i></div>
          <div className="element element-4"><i className="fas fa-medal"></i></div>
        </div>

        {/* Corner Decorations */}
        <div className="corner corner-tl"></div>
        <div className="corner corner-tr"></div>
        <div className="corner corner-bl"></div>
        <div className="corner corner-br"></div>
      </div>
    </div>
  );
}

export default Blueprint;
