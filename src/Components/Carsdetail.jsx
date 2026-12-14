import { Link } from "react-router-dom";
export default function Carsdetail() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link to="/cars" className="small text-muted text-decoration-none">
            ← Back to all cars
          </Link>
          <div className="mt-4">
            <span className="eyebrow">THE WEEKEND, WELL SPENT</span>
            <h1 className="display-5 fw-bold mt-2">Mercedes-Benz C-Class</h1>
            <div className="text-muted">★ 4.9 · Luxury sedan · Automatic</div>
          </div>
        </div>
      </section>
      <section className="section-space pt-2">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <img
                className="detail-photo"
                src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1400&q=85"
                alt="Mercedes-Benz C-Class"
              />
              <div className="mt-5">
                <h2 className="h4 fw-bold">Made for the miles that matter.</h2>
                <p className="text-muted lh-lg">
                  Settle into a quiet, comfortable cabin and let the C-Class
                  make every drive feel like an occasion. Smooth on the highway,
                  easy around town, and ready for wherever you’re headed.
                </p>
                <div className="row g-3 mt-2">
                  {[
                    ["5", "Seats"],
                    ["2.0L", "Engine"],
                    ["Auto", "Transmission"],
                    ["Petrol", "Fuel type"],
                  ].map((x) => (
                    <div className="col-6 col-md-3" key={x[1]}>
                      <div className="spec-card">
                        <strong>{x[0]}</strong>
                        <small>{x[1]}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="booking-card">
                <div className="d-flex justify-content-between">
                  <div>
                    <span className="text-muted small">FROM</span>
                    <div>
                      <strong className="fs-3">₹6,400</strong>{" "}
                      <span className="text-muted">/ day</span>
                    </div>
                  </div>
                  <span className="rating-pill">★ 4.9</span>
                </div>
                <hr />
                <div className="row g-3">
                  <div className="col-6">
                    <label className="form-label">Pick-up</label>
                    <input type="date" className="form-control" />
                  </div>
                  <div className="col-6">
                    <label className="form-label">Return</label>
                    <input type="date" className="form-control" />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Pick-up location</label>
                    <select className="form-select">
                      <option>Mumbai, Maharashtra</option>
                      <option>Delhi, India</option>
                      <option>Bengaluru, Karnataka</option>
                    </select>
                  </div>
                </div>
                <div className="d-flex justify-content-between mt-4">
                  <span>Daily rental</span>
                  <span>₹6,400</span>
                </div>
                <div className="d-flex justify-content-between text-muted small mt-2">
                  <span>Insurance &amp; assistance</span>
                  <span>Included</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold mb-3">
                  <span>Starting total</span>
                  <span>₹6,400</span>
                </div>
                <Link to="/checkout" className="btn btn-accent btn-lg w-100">
                  Continue to checkout ↗
                </Link>
                <p className="text-center small text-muted mt-3 mb-0">
                  No charge until your booking is confirmed
                </p>
              </div>
              <div className="included-box mt-3">
                <strong>Included with every trip</strong>
                <p className="text-muted small mb-0 mt-2">
                  ✓ Comprehensive cover · ✓ 24/7 roadside help
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
