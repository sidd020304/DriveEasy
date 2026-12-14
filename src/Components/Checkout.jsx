export default function Checkout() {
  return (
    <section className="section-space min-page">
      <div className="container">
        <div className="mb-5">
          <span className="eyebrow">JUST A FEW MORE DETAILS</span>
          <h1 className="display-5 fw-bold mt-3">Let’s make it yours.</h1>
          <p className="text-muted">
            Review your trip, then add your details to reserve the car.
          </p>
        </div>
        <div className="row g-4">
          <div className="col-lg-7">
            <form
              className="form-card"
              onSubmit={(e) => {
                e.preventDefault();
                alert(
                  "Your details are ready. Sign in to complete your reservation.",
                );
              }}
            >
              <h2 className="h5 fw-bold mb-4">Driver details</h2>
              <div className="row g-3">
                {[
                  ["First name", "e.g. Aanya", "text"],
                  ["Last name", "e.g. Mehta", "text"],
                  ["Email address", "you@example.com", "email"],
                  ["Phone number", "+91", "tel"],
                  ["Driving licence number", "Enter licence number", "text"],
                ].map((f, i) => (
                  <div className={i === 4 ? "col-12" : "col-md-6"} key={f[0]}>
                    <label className="form-label">{f[0]}</label>
                    <input
                      className="form-control"
                      type={f[2]}
                      placeholder={f[1]}
                      required
                    />
                  </div>
                ))}
              </div>
              <div className="form-check mt-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="terms"
                  required
                />
                <label className="form-check-label small" htmlFor="terms">
                  I agree to the rental terms and cancellation policy.
                </label>
              </div>
              <button className="btn btn-accent btn-lg w-100 mt-4">
                Continue to secure payment ↗
              </button>
              <p className="small text-muted text-center mt-3 mb-0">
                Your payment details are encrypted and secure.
              </p>
            </form>
          </div>
          <div className="col-lg-5">
            <div className="booking-card">
              <h2 className="h5 fw-bold">Your trip</h2>
              <div className="checkout-car mt-3">
                <img
                  src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=500&q=80"
                  alt="Mercedes-Benz C-Class"
                />
                <div>
                  <strong>Mercedes-Benz C-Class</strong>
                  <div className="small text-muted">
                    Luxury · Automatic · 5 seats
                  </div>
                </div>
              </div>
              <hr />
              <div className="d-flex justify-content-between small mb-3">
                <span>Pick-up</span>
                <strong>Mumbai · Choose date</strong>
              </div>
              <div className="d-flex justify-content-between small mb-3">
                <span>Return</span>
                <strong>Choose date</strong>
              </div>
              <div className="d-flex justify-content-between small mb-3">
                <span>Rental (1 day)</span>
                <span>₹6,400</span>
              </div>
              <div className="d-flex justify-content-between small mb-3">
                <span>Cover &amp; roadside help</span>
                <span className="text-success">Included</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold">
                <span>Estimated total</span>
                <span>₹6,400</span>
              </div>
              <div className="small text-muted mt-2">
                Taxes calculated at confirmation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
