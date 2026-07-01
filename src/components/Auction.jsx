import React, { useState } from 'react';

const BRANDS = [
  "HONDA", "YAMAHA", "SUZUKI", "KAWASAKI", "BAJAJ", "RUSI", "MOTORSTAR", 
  "PIAGGIO", "CFMOTO", "BENELLI", "APRILIA", "TRIUMPH", "KTM", 
  "ROYAL ENFIELD", "HUSQVARNA", "BMW", "VOGE", "TVS"
];

const MOTORCYCLE_DATA = [
  { id: 1, brand: 'HONDA', model: 'Click 125i', year: '2024', price: '75,000', trans: 'Automatic', description: 'Fuel-efficient, daily driven, all stock parts.', issues: 'Minor scratches on left fairing, late registration (2 months).', contactPerson: 'MA Sarah - 0917-123-4567'},
  { id: 2, brand: 'YAMAHA', model: 'NMAX 155', year: '2023', price: '125,000', trans: 'Automatic', description: 'Excellent engine condition, original paint.', issues: 'Slightly worn tires, missing side mirror cap.', contactPerson: 'MA James - 0918-987-6543' },
  { id: 3, brand: 'KAWASAKI', model: 'Rouser NS200', year: '2020', price: '65,000', trans: 'Manual', description: 'Powerful street bike, well-maintained.', issues: 'Broken clutch lever tip, needs oil change.', contactPerson: 'MA Lea - 0919-555-0000' },
  { id: 4, brand: 'BAJAJ', model: 'RE Three-Wheeler', year: '2022', price: '180,000', trans: 'Manual', description: 'Perfect for business, low mileage.', issues: 'Tear in the passenger seat cover.', contactPerson: 'MA Sarah - 0917-123-4567' },
  { id: 5, brand: 'RUSI', model: 'Classic 250', year: '2021', price: '45,000', trans: 'Manual', description: 'Vintage look, project bike potential.', issues: 'Battery needs replacement, minor rust on exhaust.', contactPerson: 'MA James - 0918-987-6543' },
];

const Auction = ({ styles }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedUnit, setSelectedUnit] = useState(null);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2014 + 1 }, (_, i) => (currentYear - i).toString());

  const toggleFilter = (item, state, setState) => {
    setState(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  };

  const filteredUnits = MOTORCYCLE_DATA.filter(unit => {
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(unit.brand);
    const matchesSearch = unit.model.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          unit.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesSearch;
  });

  return (
    <section className="py-5 bg-white min-vh-100">
      {/* MODAL */}
      {selectedUnit && (
        <div className="modal show d-block" tabIndex="-1" style={{backgroundColor: 'rgba(0,0,0,0.6)'}}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow">
              <div className="modal-header border-0">
                <h5 className="modal-title fw-bold" style={styles.afiBlueText}>{selectedUnit.brand} {selectedUnit.model}</h5>
                <button type="button" className="btn-close" onClick={() => setSelectedUnit(null)}></button>
              </div>
              <div className="modal-body p-4">
                <p><strong>Description:</strong> {selectedUnit.description}</p>
                <p className="text-danger"><strong>Issues:</strong> {selectedUnit.issues}</p>
                <div className="p-3 bg-light rounded mt-3">
                  <p className="mb-0 small fw-bold text-muted">CONTACT PERSON</p>
                  <p className="mb-0 fw-bold text-dark">{selectedUnit.contactPerson}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container-fluid px-lg-5">
        <div className="text-center mb-5">
          <h2 className="display-4 fw-bold" style={styles.afiBlueText}>Auction Catalog</h2>
        </div>
        <div className="row g-4">
          {/* SIDEBAR FILTERS */}
          <div className="col-lg-3">
            <div className="card border-0 shadow-sm p-4 rounded-4 sticky-lg-top" style={{top: '100px'}}>
              <h5 className="fw-bold mb-4">Filters</h5>
              <input 
                type="text" 
                className="form-control mb-3" 
                placeholder="Search Model..." 
                onChange={(e) => setSearchQuery(e.target.value)} 
              />
              <div style={{maxHeight: '300px', overflowY: 'auto'}}>
                {BRANDS.map(brand => (
                  <div className="form-check mb-2" key={brand}>
                    <input className="form-check-input" type="checkbox" checked={selectedBrands.includes(brand)} onChange={() => toggleFilter(brand, selectedBrands, setSelectedBrands)} />
                    <label className="form-check-label small fw-bold">{brand}</label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* GRID */}
          <div className="col-lg-9">
            <div className="row g-4">
              {filteredUnits.map(unit => (
                <div className="col-md-4" key={unit.id}>
                  <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="card-body p-4 text-center">
                      <h6 className="fw-bold" style={styles.afiBlueText}>{unit.brand} {unit.model}</h6>
                      <p className="small text-muted">{unit.year} • {unit.trans}</p>
                      <h5 className="fw-bolder">₱{unit.price}</h5>
                      <button className="btn btn-sm w-100 fw-bold mt-3" style={styles.afiGreenBg} onClick={() => setSelectedUnit(unit)}>VIEW DETAILS</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Auction;