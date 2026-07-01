import React from 'react';

const Hero = ({ setView, styles }) => {
  return (
    <section className="position-relative overflow-hidden bg-white py-5">
      
      {/* Background Decorative Element */}
      <div 
        className="position-absolute top-0 end-0 w-100 h-100 opacity-10 d-none d-lg-block"
        style={{
          background: `linear-gradient(135deg, ${styles.afiBlueText.color} 0%, transparent 100%)`,
          clipPath: 'polygon(60% 0%, 100% 0%, 100% 100%, 40% 100%)'
        }}
      ></div>

      {/* 🔥 FULL WIDTH CONTAINER */}
      <div className="container-fluid position-relative py-5 px-0">
        <div className="row align-items-center g-5 mx-0">

          {/* LEFT CONTENT */}
          <div className="col-lg-6 px-4 px-lg-5">
            <div className="badge px-3 py-2 rounded-pill mb-3 shadow-sm border text-uppercase fw-bold" style={styles.afiBlueText}>
              <i className="bi bi-shield-check me-2"></i> Trusted Financial Partner
            </div>

            <h1 className="display-3 fw-bolder mb-4" style={styles.afiBlueText}>
              Fast Cash for your <span style={styles.afiGreenText}>Motorcycle</span>
            </h1>

            <p className="lead text-muted mb-5">
              Get the highest appraisal and lowest interest rates in the Philippines. 
              Keep using your motorcycle while you pay. No hassle, just fast approvals!
            </p>

            <div className="d-flex flex-column flex-sm-row gap-3">
              <a 
                href="#inquire" 
                className="btn btn-lg px-5 py-3 fw-bold rounded-pill shadow text-dark" 
                style={styles.afiGreenBg}
              >
                APPLY NOW
              </a>

              <button 
                onClick={() => setView('auction')}
                className="btn btn-lg px-5 py-3 fw-bold rounded-pill shadow-sm border"
                style={{ color: styles.afiBlueText.color, backgroundColor: 'white' }}
              >
                BROWSE AUCTION
              </button>
            </div>
          </div>

          {/* RIGHT LOGO */}
          <div className="col-lg-5 d-flex align-items-center justify-content-end pe-0">
            <div className="position-relative text-end">

              <img 
                src="/AFI Logo.png" 
                alt="Annapolis Finance Inc Logo" 
                className="img-fluid position-relative z-1"
                style={{ 
                  maxHeight: '400px',
                  width: 'auto',
                  display: 'block',
                  marginLeft: 'auto',
                  marginRight: '-40px', // 🔥 pushes closer to edge (adjust if needed)
                  filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.15))', 
                  transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />

              {/* Decorative circle */}
              <div 
                className="position-absolute rounded-circle opacity-25"
                style={{
                  width: '300px',
                  height: '300px',
                  top: '50%',
                  right: '0',
                  transform: 'translateY(-50%)',
                  backgroundColor: styles.afiGreenBg.backgroundColor,
                  filter: 'blur(100px)',
                  zIndex: 0
                }}
              ></div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;