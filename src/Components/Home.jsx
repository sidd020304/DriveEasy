import { Link } from "react-router-dom";
const cars = [
  [
    "Mercedes-Benz C-Class",
    "Luxury · Automatic",
    "₹6,400",
    "photo-1618843479313-40f8afb4b4d8",
    "Popular",
  ],
  [
    "Range Rover Evoque",
    "SUV · Automatic",
    "₹8,900",
    "photo-1519641471654-76ce0107ad1b",
    "Premium",
  ],
  [
    "BMW 3 Series",
    "Sedan · Automatic",
    "₹5,800",
    "photo-1555215695-3004980ad54e",
    "Great value",
  ],
];
const image = (id, w) =>
  "https://images.unsplash.com/" +
  id +
  "?auto=format&fit=crop&w=" +
  (w || 800) +
  "&q=85";
function Card({ car: c }) {
  return (
    <article className="car-card h-100">
      <div className="car-photo">
        <img src={image(c[3], 700)} alt={c[0]} />
        <span className="photo-tag">{c[4]}</span>
        <button className="favorite" aria-label={"Save " + c[0]}>
          ♡
        </button>
      </div>
      <div className="p-4">
        <div className="small text-muted mb-1">{c[1]}</div>
        <h3 className="h5 fw-bold mb-3">{c[0]}</h3>
        <div className="d-flex justify-content-between align-items-center border-top pt-3">
          <span>
            <strong className="fs-5">{c[2]}</strong>
            <small className="text-muted"> / day</small>
          </span>
          <Link
            to="/carsdetail"
            className="btn btn-outline-dark btn-sm rounded-pill px-3"
          >
            View car ↗
          </Link>
        </div>
      </div>
    </article>
  );
}
export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 py-5">
              <span className="eyebrow">
                <i className="eyebrow-dot" /> THE ROAD IS YOURS
              </span>
              <h1 className="display-3 fw-bold mt-4 mb-3">
                Go places.
                <br />
                <span className="text-accent">Feel everything.</span>
              </h1>
              <p className="lead text-muted mb-4">
                Find the right car for every kind of escape. Easy booking, clear
                prices, and the freedom to take the long way.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/cars" className="btn btn-accent btn-lg px-4">
                  Explore our cars ↗
                </Link>
                <Link
                  to="/aboutus"
                  className="btn btn-outline-dark btn-lg px-4"
                >
                  How it works
                </Link>
              </div>
              <div className="hero-proof mt-5 d-flex align-items-center gap-3">
                <div className="avatar-stack">
                  <span>R</span>
                  <span>A</span>
                  <span>M</span>
                </div>
                <div>
                  <div className="fw-bold small">Loved by 12,000+ drivers</div>
                  <div className="small text-muted">
                    ★★★★★{" "}
                    <span className="text-dark">4.9/5 average rating</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image-wrap">
                <img
                  className="hero-image"
                  src={image("photo-1503376780353-7e6692767b70", 1400)}
                  alt="A sports car on the open road"
                />
                <div className="hero-float">
                  <span className="float-icon">✦</span>
                  <span>
                    <strong>Pick your pace</strong>
                    <small>Every trip, made yours</small>
                  </span>
                  <span className="float-arrow">↗</span>
                </div>
                <div className="hero-image-note">
                  01 <i /> THE OPEN ROAD
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="search-band">
        <div className="container">
          <form
            className="search-panel row g-3 align-items-end"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = "/cars";
            }}
          >
            <div className="col-lg-4 col-md-6">
              <label className="form-label">Pick-up location</label>
              <input
                className="form-control"
                placeholder="City, airport or address"
              />
            </div>
            <div className="col-lg-3 col-md-6">
              <label className="form-label">Pick-up date</label>
              <input className="form-control" type="date" />
            </div>
            <div className="col-lg-3 col-md-6">
              <label className="form-label">Return date</label>
              <input className="form-control" type="date" />
            </div>
            <div className="col-lg-2 col-md-6">
              <button className="btn btn-accent w-100 py-3">
                Search cars ↗
              </button>
            </div>
          </form>
        </div>
      </section>
      <section className="section-space">
        <div className="container">
          <div className="section-heading d-flex justify-content-between align-items-end mb-4">
            <div>
              <span className="eyebrow">YOUR NEXT FAVOURITE</span>
              <h2 className="display-6 fw-bold mt-2">
                A car for every kind of day.
              </h2>
            </div>
            <Link
              to="/cars"
              className="text-dark fw-semibold text-decoration-none"
            >
              See all cars ↗
            </Link>
          </div>
          <div className="row g-4">
            {cars.map((c) => (
              <div className="col-md-6 col-lg-4" key={c[0]}>
                <Card car={c} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="why-section section-space">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <span className="eyebrow">THE EASIER WAY TO GO</span>
              <h2 className="display-6 fw-bold mt-3">
                More journey.
                <br />
                Less figuring it out.
              </h2>
              <p className="text-muted mt-3">
                We made renting a car feel as good as the drive itself.
                Thoughtful details, from your first click to the last mile.
              </p>
              <Link
                to="/aboutus"
                className="btn btn-outline-dark rounded-pill px-4 mt-2"
              >
                Why DriveEasy ↗
              </Link>
            </div>
            <div className="col-lg-7">
              <div className="row g-3">
                {[
                  [
                    "✦",
                    "No surprise pricing",
                    "The price you see is the price you pay. It’s that simple.",
                  ],
                  [
                    "⌁",
                    "Keys in a few taps",
                    "Book online in minutes, then get straight to the good part.",
                  ],
                  [
                    "↗",
                    "Cars worth driving",
                    "A hand-picked fleet, checked and ready for your next plan.",
                  ],
                  [
                    "♡",
                    "Here when you need us",
                    "Real people and a little help, whenever the road needs it.",
                  ],
                ].map((x) => (
                  <div className="col-sm-6" key={x[1]}>
                    <div className="benefit-card">
                      <span className="benefit-icon">{x[0]}</span>
                      <h3 className="h5 fw-bold mt-4">{x[1]}</h3>
                      <p className="text-muted mb-0">{x[2]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div>
              <span className="eyebrow text-white-50">
                A LITTLE MORE FREEDOM
              </span>
              <h2 className="display-6 fw-bold mt-2 mb-2">
                Your next story starts here.
              </h2>
              <p className="mb-0 text-white-50">
                Pick a car. Pick a direction. We’ll take care of the rest.
              </p>
            </div>
            <Link to="/cars" className="btn btn-light btn-lg rounded-pill px-4">
              Find your car ↗
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
