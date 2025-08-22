import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const About = () => {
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
          <h1 className="fw-bold display-4">About Us</h1>
          <p className="lead">SmartParking – Making Parking Hassle-Free</p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Image */}
            <div className="col-md-6 mb-4 mb-md-0">
              <img
                src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1000&q=80"
                alt="Parking"
                className="img-fluid rounded shadow"
              />
            </div>
            {/* Text */}
            <div className="col-md-6">
              <h2 className="fw-bold mb-3">Who We Are</h2>
              <p>
                At <strong>SmartParking</strong>, we aim to revolutionize urban
                parking by offering a secure, convenient, and affordable way to
                book parking spaces. With our platform, you can reserve a spot
                in advance, avoid the stress of searching, and ensure your
                vehicle’s safety.
              </p>
              <p>
                We believe in <strong>smart solutions</strong> for smart cities.
                That’s why we combine technology, safety, and ease-of-use to
                give you the best parking experience possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Our Mission & Vision</h2>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card p-4 shadow h-100">
                <h4 className="mb-3">🚀 Mission</h4>
                <p>
                  To simplify parking by making it accessible, affordable, and
                  reliable through smart technology and innovative solutions.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card p-4 shadow h-100">
                <h4 className="mb-3">🌍 Vision</h4>
                <p>
                  To create a world where parking is stress-free, safe, and
                  sustainable – contributing to smarter and greener cities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white text-center py-3">
        <p className="mb-0">© 2025 SmartParking. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default About;
