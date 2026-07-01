import React from 'react';

const Branches = ({ branches, styles }) => {
  return (
    <section id="branches" className="branches-section">
      <div className="container py-5">

        {/* HEADER */}
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-2" style={styles.afiBlueText}>
            Our Branches
          </h2>
          <p className="text-muted">
            Visit us at any of our 11 locations across Luzon
          </p>
        </div>

        {/* GRID */}
        <div className="row g-4">
          {branches.map((branch) => (
            <div className="col-12 col-md-6 col-lg-4" key={branch.id}>

              <div className="branch-card h-100">

                {/* TOP */}
                <div className="branch-header">
                  <i className="bi bi-geo-alt-fill"></i>
                  <h5>{branch.name}</h5>
                </div>

                {/* BODY */}
                <div className="branch-body">
                  <p className="branch-address">
                    {branch.address}
                  </p>

                  <p className="branch-landmark">
                    <span>Landmark:</span> {branch.landmark}
                  </p>
                </div>

                {/* FOOTER */}
                <div className="branch-footer">
                  <a href={`tel:${branch.contact}`} className="branch-contact">
                    <i className="bi bi-telephone-fill"></i>
                    {branch.contact}
                  </a>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Branches;