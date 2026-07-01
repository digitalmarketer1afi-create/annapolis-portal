import React from 'react';

const AboutUs = ({ styles }) => {
  return (
    <section id="about" className="about-section">
      <div className="container py-5">

        {/* HEADER */}
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={styles.afiBlueText}>
            About Annapolis Finance Inc.
          </h2>
          <p className="text-muted mt-3">
            Providing specialized motorcycle and tricycle loans across Luzon for years.
          </p>
        </div>

        {/* MISSION & VISION */}
        <div className="row g-4 justify-content-center">

          {/* MISSION */}
          <div className="col-md-6">
            <div className="about-card h-100">
              <div className="about-icon">
                <i className="bi bi-bullseye"></i>
              </div>
              <h5 className="fw-bold mt-3">Our Mission</h5>
              <p className="text-muted">
                To be the household name in motorcycle and tricycle financial services.
              </p>
            </div>
          </div>

          {/* VISION */}
          <div className="col-md-6">
            <div className="about-card h-100">
              <div className="about-icon">
                <i className="bi bi-eye"></i>
              </div>
              <h5 className="fw-bold mt-3">Our Vision</h5>
              <p className="text-muted">
                To be the leading provider of accessible and inclusive financial solutions to individuals and businesses by giving value to their motorcycles and tricycles as collateral.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutUs;