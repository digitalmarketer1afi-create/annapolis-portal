import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container py-5">

        <div className="row align-items-center gy-4">

          {/* LEFT: LOGOS */}
          <div className="col-lg-3 footer-logos-left">
            <div className="logo-box">
              <img src="/trustmark-registered.png" alt="SEC Registered Trustmark" />
            </div>

            <div className="logo-box">
              <img src="/CORSeal-1.png" alt="DPO/DPS Approved" />
            </div>
          </div>

          {/* CENTER: TEXT & CONTACT INFORMATION */}
          <div className="col-lg-6 text-center text-lg-start">
            <h5 className="fw-bold mb-2 footer-title text-white">
              Annapolis Finance Inc.
            </h5>

            <p className="small opacity-75 mb-1 text-white">
              Regulated by the Securities & Exchange Commission
            </p>

            <p className="small opacity-75 mb-2 text-white">
              SEC Registration No. CS201918506 | Certificate of Authority No. 1249
            </p>

            <p className="small fw-semibold text-warning mb-3">
              Study the terms and conditions in the Disclosure Statement before proceeding with the loan transaction.
            </p>

            {/* CUSTOMER SERVICE DEPT SECTION (Aligned to Dark Theme) */}
            <div className="customer-service-box p-3 my-3 rounded" style={{ border: '1px solid rgba(255, 255, 255, 0.15)', backgroundColor: 'rgba(255, 255, 255, 0.05)' }}>
              <p className="small text-white opacity-75 mb-1 fw-medium">
                For any questions or concerns, please feel free to call us.
              </p>
              <h6 className="fw-bold mb-2 tracking-wide" style={{ color: '#00ff01', fontSize: '0.9rem' }}>
                CUSTOMER SERVICE DEPT.
              </h6>
              <div className="d-flex flex-column flex-sm-row justify-content-start gap-sm-4 small">
                <span>
                  <i className="bi bi-envelope-fill me-1" style={{ color: '#00ff01' }}></i>
                  <a href="mailto:csd@annapfin.com.ph" className="text-decoration-none text-white fw-semibold opacity-90 hover-opacity-100">
                    csd@annapfin.com.ph
                  </a>
                </span>
                <span className="text-white">
                  <i className="bi bi-telephone-fill me-1" style={{ color: '#00ff01' }}></i>
                  <span className="fw-bold opacity-90">09175129977 / 09189232995</span>
                </span>
              </div>
            </div>

            {/* GENERAL CONTACT */}
            <div className="footer-divider pt-2 text-white">
              <p className="small mb-1 opacity-75">
                Reach us through: 09171275505 / 09189232995
              </p>
              <p className="small opacity-75 mb-0">
                Email: aficsrgroup@gmail.com
              </p>
            </div>
          </div>

          {/* RIGHT: SOCIAL */}
          <div className="col-lg-3 text-center text-lg-end">
            <p className="small mb-2 fw-semibold opacity-75 text-white">Follow Us</p>

            <a
              href="https://www.facebook.com/AnnapolisFinance"
              target="_blank"
              rel="noreferrer"
              className="social-btn"
            >
              <i className="bi bi-facebook"></i>
            </a>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="footer-bottom text-center mt-5 pt-4 text-white opacity-50">
          © 2026 Annapolis Finance Inc. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;