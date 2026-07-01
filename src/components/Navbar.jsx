import React from 'react';

const Navbar = ({ setView, styles }) => {

  const handleNavigate = (sectionId) => {
    setView('home');

    setTimeout(() => {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
      <div className="container">

        <a 
          className="navbar-brand fw-bold"
          href="#"
          onClick={() => setView('home')}
          style={styles.afiBlueText}
        >
          Annapolis Finance Inc.
        </a>

        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

            <li className="nav-item">
              <button className="nav-link btn" onClick={() => handleNavigate('about')}>
                About
              </button>
            </li>

            <li className="nav-item">
              <button className="nav-link btn" onClick={() => handleNavigate('branches')}>
                Branches
              </button>
            </li>

            <li className="nav-item">
              <button className="nav-link btn" onClick={() => handleNavigate('agents')}>
                Agents
              </button>
            </li>

            <li className="nav-item">
              <button className="nav-link btn" onClick={() => handleNavigate('inquire')}>
                Inquiry
              </button>
            </li>

            {/* ✅ AUCTION BUTTON */}
            <li className="nav-item">
              <button 
                className="btn fw-bold text-white px-3"
                style={styles.afiBlue}
                onClick={() => setView('auction')}
              >
                Auction
              </button>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;