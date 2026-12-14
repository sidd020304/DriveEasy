import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4 pb-5">
          <div className="col-lg-4 col-md-6">
            <Link
              className="navbar-brand d-inline-flex align-items-center gap-2 fw-bold text-white"
              to="/home"
            >
              <span className="brand-mark">↗</span>
              <span>
                Drive<span className="text-accent">Easy</span>
              </span>
            </Link>
            <p className="footer-copy mt-3">
              Your journey, your way. Find your perfect car and enjoy every mile
              in between.
            </p>
            <div className="small text-white-50">
              Made for the road ahead. ✦
            </div>
          </div>
          <div className="col-6 col-lg-2 col-md-3">
            <h3 className="footer-title">Explore</h3>
            <Link to="/home">Home</Link>
            <Link to="/aboutus">About us</Link>
            <Link to="/cars">Our cars</Link>
          </div>
          <div className="col-6 col-lg-2 col-md-3">
            <h3 className="footer-title">Your trip</h3>
            <Link to="/booking">Make a booking</Link>
            <Link to="/checkout">Checkout</Link>
            <Link to="/login">Log in</Link>
          </div>
          <div className="col-lg-4 col-md-6">
            <h3 className="footer-title">Let’s talk</h3>
            <a href="gaonkarsiddhesh907@gmail.com">gaonkarsiddhesh907@gmail.com</a>
            <a href="tel:9022320127">+91 9022320127</a>
            <span className="footer-copy">
              Mumbai, India · Support every day
            </span>
          </div>
        </div>
        <div className="footer-bottom d-flex flex-wrap justify-content-between gap-2">
          <span>© 2026 DriveEasy. Made for the miles ahead.</span>
          <span>Terms · Privacy</span>
        </div>
      </div>
    </footer>
  );
}
