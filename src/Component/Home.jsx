import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="d-flex align-items-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
        }}
      >
        <div className="container">
          <h1 className="fw-bold display-4">Find Parking Easily</h1>
          <p className="lead">
            Book your safe and secure parking spot in just a few clicks.
          </p>
          <a href="#" className="btn btn-primary btn-lg mt-3">
            Book Now
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="mb-4">Why Choose Us?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card p-4 shadow">
                <div className="fs-1 mb-3">🚗</div>
                <h5>Easy Booking</h5>
                <p>
                  Reserve your parking spot instantly with our simple booking
                  system.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-4 shadow">
                <div className="fs-1 mb-3">🔒</div>
                <h5>Safe & Secure</h5>
                <p>
                  Your vehicle’s safety is our top priority with 24/7 monitoring.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-4 shadow">
                <div className="fs-1 mb-3">💳</div>
                <h5>Flexible Payments</h5>
                <p>
                  Pay easily through multiple online and offline payment options.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2>Ready to Park Smart?</h2>
          <p>Join thousands of users who trust SmartParking every day.</p>
          <a href="#" className="btn btn-success btn-lg">
            Get Started
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white text-center py-3">
        <p className="mb-0">smart parking</p>
      </footer>
    </div>
  );
};

export default Home;
