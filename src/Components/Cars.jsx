import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
const inventory = [
  [
    "Mercedes-Benz C-Class",
    "Luxury",
    5,
    "photo-1618843479313-40f8afb4b4d8",
    6400,
    "4.9",
  ],
  [
    "Range Rover Evoque",
    "SUV",
    5,
    "photo-1519641471654-76ce0107ad1b",
    8900,
    "4.8",
  ],
  ["BMW 3 Series", "Sedan", 5, "photo-1555215695-3004980ad54e", 5800, "4.9"],
  [
    "Mini Cooper",
    "Compact",
    4,
    "photo-1503376780353-7e6692767b70",
    3900,
    "4.7",
  ],
  ["Audi Q5", "SUV", 5, "photo-1606664515524-ed2f786a0bd6", 7200, "4.8"],
  [
    "Tesla Model 3",
    "Electric",
    5,
    "photo-1560958089-b8a1929cea89",
    6900,
    "4.9",
  ],
];
export default function Cars() {
  const [filter, setFilter] = useState("All cars");
  const filters = ["All cars", "SUV", "Sedan", "Luxury", "Compact", "Electric"];
  const shown = useMemo(
    () =>
      filter === "All cars"
        ? inventory
        : inventory.filter((c) => c[1] === filter),
    [filter],
  );
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">THE DRIVE STARTS HERE</span>
          <h1 className="display-4 fw-bold mt-3">Find your kind of car.</h1>
          <p className="lead text-muted mb-0">
            A thoughtfully picked fleet for everywhere you’re headed.
          </p>
        </div>
      </section>
      <section className="section-space pt-4">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div className="filter-pills">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={"filter-pill " + (filter === f ? "selected" : "")}
                >
                  {f}
                </button>
              ))}
            </div>
            <span className="small text-muted">
              Showing {shown.length} cars · all prices per day
            </span>
          </div>
          <div className="row g-4">
            {shown.map((c) => (
              <div className="col-md-6 col-lg-4" key={c[0]}>
                <article className="car-card h-100">
                  <div className="car-photo">
                    <img
                      src={
                        "https://images.unsplash.com/" +
                        c[3] +
                        "?auto=format&fit=crop&w=800&q=80"
                      }
                      alt={c[0]}
                    />
                    <span className="photo-tag">{c[1]}</span>
                    <button className="favorite" aria-label={"Save " + c[0]}>
                      ♡
                    </button>
                  </div>
                  <div className="p-4">
                    <div className="d-flex justify-content-between small text-muted mb-2">
                      <span>
                        ★ {c[5]} · {c[2]} seats
                      </span>
                      <span>Automatic</span>
                    </div>
                    <h2 className="h5 fw-bold mb-3">{c[0]}</h2>
                    <div className="d-flex justify-content-between align-items-center border-top pt-3">
                      <span>
                        <strong className="fs-5">
                          ₹{c[4].toLocaleString("en-IN")}
                        </strong>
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
