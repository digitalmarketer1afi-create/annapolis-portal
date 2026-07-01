import React from 'react';

const Products = ({ styles }) => {
  return (
    <section id="products" className="products-section">
      <div className="container py-5">

        {/* HEADER */}
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={styles.afiBlueText}>
            OR/CR Sangla Loan
          </h2>
          <p className="text-muted">
            Get fast cash using your vehicle documents — no need to surrender your unit
          </p>
        </div>

        {/* MAIN CARD */}
        <div className="row justify-content-center">
          <div className="col-lg-8">

            <div className="product-main-card text-center">

              <h4 className="fw-bold mb-3">
                Keep Using Your Vehicle While You Get Cash
              </h4>

              <p className="text-muted mb-4">
                We accept motorcycles, big bikes, and tricycles as collateral through OR/CR sangla.
                Your unit stays with you — only documents are required.
              </p>

              {/* VEHICLE TYPES */}
              <div className="vehicle-types">

                <div className="vehicle-item">
                  <i className="bi bi-bicycle"></i>
                  <span>Motorcycle</span>
                </div>

                <div className="vehicle-item">
                  <i className="bi bi-lightning-charge"></i>
                  <span>Big Bike</span>
                </div>

                <div className="vehicle-item">
                  <i className="bi bi-truck"></i>
                  <span>Tricycle</span>
                </div>

              </div>

              {/* TRUST BADGE */}
              <div className="mt-4">
                <span className="no-surrender-badge">
                  ✔ No Unit Surrender Required
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Products;