import { Link } from "react-router-dom";
export default function Aboutus() {
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <div className="row align-items-end g-4">
            <div className="col-lg-7">
              <span className="eyebrow">A BETTER WAY TO GET OUT THERE</span>
              <h1 className="display-3 fw-bold mt-3">
                We believe the
                <br />
                <span className="text-accent">drive is part of it.</span>
              </h1>
            </div>
            <div className="col-lg-5">
              <p className="lead text-muted mb-2">
                The detour with a view. The playlist that hits just right. The
                freedom to see where the road goes.
              </p>
            </div>
          </div>
          <img
            className="about-photo mt-5"
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85"
            alt="Mountain road trip landscape"
          />
        </div>
      </section>
      <section className="section-space">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <span className="eyebrow">WHY WE’RE HERE</span>
              <h2 className="display-6 fw-bold mt-3">
                Getting there should feel good, too.
              </h2>
            </div>
            <div className="col-lg-6 offset-lg-1">
              <p className="text-muted lh-lg">
                DriveEasy started with a small idea: renting a car should feel
                like the beginning of an adventure, not another thing to
                organize. So we built a simpler way to find a great car, know
                what it costs, and set off with confidence.
              </p>
              <p className="text-muted lh-lg">
                Today, we bring a considered range of cars and people who care
                about the details together—so wherever you’re going, you can
                enjoy the getting there.
              </p>
              <Link to="/cars" className="btn btn-accent mt-2">
                Find your next car ↗
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="why-section section-space">
        <div className="container">
          <div className="text-center mb-5">
            <span className="eyebrow">THE DRIVE EASY DIFFERENCE</span>
            <h2 className="display-6 fw-bold mt-2">
              A few things we care about.
            </h2>
          </div>
          <div className="row g-4">
            {[
              [
                "01",
                "Good cars, chosen well.",
                "Every car is checked, cared for, and ready when you are.",
              ],
              [
                "02",
                "Clarity all the way.",
                "Upfront prices and helpful details, so there are no surprises.",
              ],
              [
                "03",
                "People on your side.",
                "A friendly team ready to help get your trip back on track.",
              ],
            ].map((x) => (
              <div className="col-md-4" key={x[0]}>
                <div className="benefit-card h-100">
                  <span className="benefit-icon">{x[0]}</span>
                  <h3 className="h5 fw-bold mt-4">{x[1]}</h3>
                  <p className="text-muted mb-0">{x[2]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
