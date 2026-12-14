import { Link } from "react-router-dom";
export default function Login() {
  return (
    <section className="auth-section">
      <div className="auth-photo">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
          alt="A car waiting for the open road"
        />
        <div className="auth-caption">
          <span className="eyebrow text-white-50">OUT THERE IS CALLING</span>
          <h2 className="display-6 fw-bold mt-2">
            Make room for
            <br />
            the unexpected.
          </h2>
        </div>
      </div>
      <div className="auth-form">
        <div className="auth-form-inner">
          <Link to="/home" className="small text-muted text-decoration-none">
            ← Back to DriveEasy
          </Link>
          <span className="eyebrow d-block mt-5">WELCOME BACK</span>
          <h1 className="h2 fw-bold mt-2">Good to see you.</h1>
          <p className="text-muted">
            Sign in to see your trips and saved cars.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Sign-in is ready to connect to your account service.");
            }}
            className="mt-4"
          >
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control form-control-lg mb-3"
              placeholder="you@example.com"
              required
            />
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control form-control-lg"
              placeholder="Enter your password"
              required
            />
            <div className="d-flex justify-content-between mt-3 small">
              <label className="text-muted">
                <input type="checkbox" className="form-check-input me-2" />
                Remember me
              </label>
              <a href="#reset" className="text-dark">
                Forgot password?
              </a>
            </div>
            <button className="btn btn-accent btn-lg w-100 mt-4">
              Sign in ↗
            </button>
          </form>
          <div className="auth-divider my-4">
            <span>OR</span>
          </div>
          <button
            className="btn btn-outline-dark w-100 py-2"
            onClick={() => alert("Google sign-in can be connected here.")}
          >
            ◎ &nbsp; Continue with Google
          </button>
          <p className="text-muted text-center mt-4 small">
            New to DriveEasy?{" "}
            <Link to="/booking" className="text-dark fw-semibold">
              Start planning a trip
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
