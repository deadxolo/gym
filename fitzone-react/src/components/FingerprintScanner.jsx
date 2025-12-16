import { useState, useEffect, useRef } from 'react';

function FingerprintScanner() {
  const [isOpen, setIsOpen] = useState(false);
  const [scanState, setScanState] = useState('idle'); // idle, scanning, analyzing, success, error
  const [scanProgress, setScanProgress] = useState(0);
  const [memberData, setMemberData] = useState(null);
  const [touchStartTime, setTouchStartTime] = useState(null);
  const scannerRef = useRef(null);

  // Simulated member database
  const members = [
    { id: 'M001', name: 'John Smith', plan: 'Elite', validUntil: '2025-12-31', checkIns: 47, calories: 12500, workouts: 23 },
    { id: 'M002', name: 'Sarah Johnson', plan: 'Premium', validUntil: '2025-08-15', checkIns: 32, calories: 8900, workouts: 18 },
    { id: 'M003', name: 'Mike Chen', plan: 'Basic', validUntil: '2025-06-20', checkIns: 15, calories: 4200, workouts: 8 },
  ];

  const handleTouchStart = (e) => {
    e.preventDefault();
    if (scanState === 'idle' || scanState === 'success' || scanState === 'error') {
      setTouchStartTime(Date.now());
      setScanState('scanning');
      setScanProgress(0);
      setMemberData(null);
    }
  };

  const handleTouchEnd = (e) => {
    e.preventDefault();
    if (scanState === 'scanning') {
      const holdDuration = Date.now() - touchStartTime;
      if (holdDuration < 1500) {
        // Too short - show error
        setScanState('error');
        setTimeout(() => setScanState('idle'), 2000);
      }
    }
  };

  useEffect(() => {
    let interval;
    if (scanState === 'scanning') {
      interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setScanState('analyzing');
            return 100;
          }
          return prev + 2;
        });
      }, 30);
    }
    return () => clearInterval(interval);
  }, [scanState]);

  useEffect(() => {
    if (scanState === 'analyzing') {
      // Simulate analysis
      setTimeout(() => {
        const randomMember = members[Math.floor(Math.random() * members.length)];
        setMemberData(randomMember);
        setScanState('success');
      }, 1500);
    }
  }, [scanState]);

  const resetScanner = () => {
    setScanState('idle');
    setScanProgress(0);
    setMemberData(null);
  };

  return (
    <>
      {/* Floating Scanner Button */}
      <button
        className="fingerprint-fab"
        onClick={() => setIsOpen(true)}
        title="Member Check-in"
      >
        <i className="fas fa-fingerprint"></i>
      </button>

      {/* Scanner Modal */}
      {isOpen && (
        <div className="scanner-overlay" onClick={() => setIsOpen(false)}>
          <div className="scanner-modal" onClick={e => e.stopPropagation()}>
            <button className="scanner-close" onClick={() => setIsOpen(false)}>
              <i className="fas fa-times"></i>
            </button>

            <div className="scanner-header">
              <h2>Member Check-in</h2>
              <p>Place your thumb on the scanner</p>
            </div>

            <div className="scanner-content">
              {/* Fingerprint Scanner Area */}
              <div
                ref={scannerRef}
                className={`fingerprint-scanner ${scanState}`}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onMouseDown={handleTouchStart}
                onMouseUp={handleTouchEnd}
                onMouseLeave={handleTouchEnd}
              >
                <div className="scanner-ring ring-1"></div>
                <div className="scanner-ring ring-2"></div>
                <div className="scanner-ring ring-3"></div>

                <div className="fingerprint-icon">
                  <i className="fas fa-fingerprint"></i>
                </div>

                {scanState === 'scanning' && (
                  <div className="scan-line" style={{ top: `${scanProgress}%` }}></div>
                )}

                {scanState === 'analyzing' && (
                  <div className="analyzing-spinner">
                    <i className="fas fa-spinner fa-spin"></i>
                  </div>
                )}

                {scanState === 'success' && (
                  <div className="success-check">
                    <i className="fas fa-check-circle"></i>
                  </div>
                )}

                {scanState === 'error' && (
                  <div className="error-icon">
                    <i className="fas fa-times-circle"></i>
                  </div>
                )}
              </div>

              {/* Status Text */}
              <div className="scanner-status">
                {scanState === 'idle' && <p>Hold your thumb on the scanner</p>}
                {scanState === 'scanning' && <p>Scanning... {scanProgress}%</p>}
                {scanState === 'analyzing' && <p>Analyzing biometric data...</p>}
                {scanState === 'success' && <p>Welcome back!</p>}
                {scanState === 'error' && <p>Scan failed. Please try again.</p>}
              </div>

              {/* Member Data Display */}
              {memberData && scanState === 'success' && (
                <div className="member-data">
                  <div className="member-header">
                    <div className="member-avatar">
                      <i className="fas fa-user"></i>
                    </div>
                    <div className="member-info">
                      <h3>{memberData.name}</h3>
                      <span className={`member-plan ${memberData.plan.toLowerCase()}`}>
                        {memberData.plan} Member
                      </span>
                    </div>
                  </div>

                  <div className="member-stats">
                    <div className="stat-card">
                      <i className="fas fa-calendar-check"></i>
                      <div className="stat-info">
                        <span className="stat-value">{memberData.checkIns}</span>
                        <span className="stat-label">Check-ins</span>
                      </div>
                    </div>
                    <div className="stat-card">
                      <i className="fas fa-fire"></i>
                      <div className="stat-info">
                        <span className="stat-value">{memberData.calories.toLocaleString()}</span>
                        <span className="stat-label">Calories</span>
                      </div>
                    </div>
                    <div className="stat-card">
                      <i className="fas fa-dumbbell"></i>
                      <div className="stat-info">
                        <span className="stat-value">{memberData.workouts}</span>
                        <span className="stat-label">Workouts</span>
                      </div>
                    </div>
                  </div>

                  <div className="member-validity">
                    <i className="fas fa-id-card"></i>
                    <span>ID: {memberData.id}</span>
                    <span>Valid until: {memberData.validUntil}</span>
                  </div>

                  <button className="btn btn-primary start-workout-btn" onClick={resetScanner}>
                    <i className="fas fa-play"></i> Start Workout
                  </button>
                </div>
              )}

              {/* Retry Button */}
              {scanState === 'error' && (
                <button className="btn btn-outline retry-btn" onClick={resetScanner}>
                  <i className="fas fa-redo"></i> Try Again
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default FingerprintScanner;
