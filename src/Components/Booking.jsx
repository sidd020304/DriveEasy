import { Link } from "react-router-dom";
export default function Booking() {
  return (
    <section className="section-space min-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <span className="eyebrow">YOUR DRIVE, YOUR WAY</span>
            <h1 className="display-5 fw-bold mt-3">Plan your next trip.</h1>
            <p className="text-muted mb-4">
              Tell us when and where. We’ll find the right ride.
            </p>
            <form
              className="form-card row g-4"
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = "/cars";
              }}
            >
              <div className="col-md-6">
                <label className="form-label">Pick-up location</label>
                <select className="form-select form-select-lg">
                  <option>Select a city</option>
                  <option>Mumbai</option>
                  <option>Delhi</option>
                  <option>Bengaluru</option>
                  <option>Pune</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Drop-off location</label>
                <select className="form-select form-select-lg">
                  <option>Same as pick-up</option>
                  <option>Mumbai</option>
                  <option>Delhi</option>
                  <option>Bengaluru</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Pick-up date</label>
                <input
                  type="date"
                  className="form-control form-control-lg"
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Return date</label>
                <input
                  type="date"
                  className="form-control form-control-lg"
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label">
                  What are you in the mood for?
                </label>
                <div className="d-flex flex-wrap gap-2">
                  {[
                    "Anything",
                    "City cruiser",
                    "Room for everyone",
                    "A little luxury",
                  ].map((x, i) => (
                    <label className="choice-chip" key={x}>
                      <input type="radio" name="mood" defaultChecked={!i} />
                      <span>{x}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="col-12 d-flex flex-wrap justify-content-between align-items-center gap-3 border-top pt-4">
                <span className="small text-muted">
                  Free cancellation on most cars
                </span>
                <button className="btn btn-accent btn-lg px-4">
                  Find available cars ↗
                </button>
              </div>
            </form>
            <div className="mt-4 text-center small text-muted">
              Already have a booking?{" "}
              <Link to="/checkout" className="text-dark">
                Continue to checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
