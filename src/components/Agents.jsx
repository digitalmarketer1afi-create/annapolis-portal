import React from 'react';

const Agents = ({ styles }) => {
  return (
    <section id="agents" className="agents-section">
      <div className="container py-5 text-center">

        {/* HEADER */}
        <h2 className="fw-bold mb-3" style={styles.afiBlueText}>
          Join Our Team
        </h2>

        <p className="text-muted mb-5">
          Become a freelance agent and earn by simply referring clients.
        </p>

        {/* CARDS */}
        <div className="row g-4 justify-content-center">

          <div className="col-md-4">
            <div className="agent-card h-100">
              <div className="icon-circle">
                <i className="bi bi-cash-coin"></i>
              </div>
              <h5 className="fw-bold mt-3">High Commission</h5>
              <p className="text-muted small">
                Earn competitive rates for every successful loan release.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="agent-card h-100">
              <div className="icon-circle">
                <i className="bi bi-clock-history"></i>
              </div>
              <h5 className="fw-bold mt-3">Flexible Time</h5>
              <p className="text-muted small">
                Work anytime. Refer clients and we handle everything else.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="agent-card h-100">
              <div className="icon-circle">
                <i className="bi bi-graph-up-arrow"></i>
              </div>
              <h5 className="fw-bold mt-3">Unlimited Growth</h5>
              <p className="text-muted small">
                No income limits. The more you refer, the more you earn.
              </p>
            </div>
          </div>

        </div>

        {/* CTA BOX */}
        <div className="agent-cta mt-5">
          <h5 className="fw-bold mb-3">Start Earning Today</h5>

          <a
            href="https://www.facebook.com/AFILoanConsultants"
            target="_blank"
            rel="noreferrer"
            className="btn agent-btn"
          >
            Apply as Agent
          </a>

        </div>

      </div>
    </section>
  );
};

export default Agents;