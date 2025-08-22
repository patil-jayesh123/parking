import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Services = () => {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="d-flex align-items-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "60vh",
        }}
      >
        <div className="container">
          <h1 className="fw-bold display-4">Our Services</h1>
          <p className="lead">Smart Solutions for Stress-Free Parking</p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">What We Offer</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card p-4 shadow h-100">
                <div className="fs-1 mb-3">📍</div>
                <h5>Real-Time Parking Availability</h5>
                <p>
                  Instantly check available parking spots in your area with
                  real-time updates and accuracy.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-4 shadow h-100">
                <div className="fs-1 mb-3">📲</div>
                <h5>Easy Online Booking</h5>
                <p>
                  Reserve your parking space in advance with just a few taps on
                  your phone or computer.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-4 shadow h-100">
                <div className="fs-1 mb-3">🔒</div>
                <h5>Safe & Secure Parking</h5>
                <p>
                  Enjoy peace of mind with 24/7 surveillance and security
                  measures at our partner locations.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-4 shadow h-100">
                <div className="fs-1 mb-3">💳</div>
                <h5>Flexible Payments</h5>
                <p>
                  Pay easily via UPI, cards, wallets, or cash at your
                  convenience with no hidden charges.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-4 shadow h-100">
                <div className="fs-1 mb-3">⏱️</div>
                <h5>Hourly & Daily Packages</h5>
                <p>
                  Choose from hourly, daily, or monthly plans tailored to your
                  parking needs and budget.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-4 shadow h-100">
                <div className="fs-1 mb-3">🌍</div>
                <h5>Smart City Integration</h5>
                <p>
                  Contributing to greener cities by reducing traffic and fuel
                  wastage with efficient parking solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2>Ready to Experience Hassle-Free Parking?</h2>
          <p>Book your parking space today and save time & money.</p>
          <a href="#" className="btn btn-primary btn-lg">
            Book Now
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white text-center py-3">
        <p className="mb-0">© 2025 SmartParking. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Services;
