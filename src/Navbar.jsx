import { Link, NavLink } from "react-router-dom";
const cls = ({ isActive }) => "nav-link px-lg-3 " + (isActive ? "active" : "");
export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top site-nav">
      <div className="container py-2">
        <Link
          className="navbar-brand d-flex align-items-center gap-2 fw-bold"
          to="/home"
        >
          <span className="brand-mark">↗</span>
          <span>
            Drive<span className="text-accent">Easy</span>
          </span>
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <div className="navbar-nav mx-auto align-items-lg-center">
            <NavLink to="/home" className={cls}>
              Home
            </NavLink>
            <NavLink to="/aboutus" className={cls}>
              About us
            </NavLink>
            <div className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle px-lg-3"
                href="#catalogue"
                data-bs-toggle="dropdown"
              >
                Car catalogue
              </a>
              <ul className="dropdown-menu border-0 shadow-sm">
                <li>
                  <Link className="dropdown-item py-2" to="/cars">
                    Browse all cars
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item py-2" to="/carsdetail">
                    Featured car
                  </Link>
                </li>
              </ul>
            </div>
            <NavLink to="/booking" className={cls}>
              Booking
            </NavLink>
          </div>
          <div className="d-flex gap-2 align-items-center mt-3 mt-lg-0">
            <Link
              to="/login"
              className="btn btn-link text-decoration-none text-dark fw-semibold"
            >
              Log in
            </Link>
            <Link to="/cars" className="btn btn-accent px-4">
              Find a car ↗
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
