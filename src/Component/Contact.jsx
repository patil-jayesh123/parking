import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Contact = () => {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="d-flex align-items-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "60vh",
        }}
      >
        <div className="container">
          <h1 className="fw-bold display-4">Contact Us</h1>
          <p className="lead">We’d love to hear from you</p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            {/* Contact Form */}
            <div className="col-md-7">
              <h2 className="fw-bold mb-4">Get in Touch</h2>
              <form>
                <div className="mb-3">
                  <label className="form-label">Your Name</label>
                  <input type="text" className="form-control" placeholder="Enter your name" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-control" placeholder="Enter your email" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea className="form-control" rows="5" placeholder="Type your message here"></textarea>
                </div>
                <button type="submit" className="btn btn-primary">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="col-md-5">
              <h2 className="fw-bold mb-4">Contact Information</h2>
              <ul className="list-unstyled">
                <li className="mb-3">
                  📍 <strong>Address:</strong> 123 Smart Street, Jalgaon, India
                </li>
                <li className="mb-3">
                  📞 <strong>Phone:</strong> +91 98765 43210
                </li>
                <li className="mb-3">
                  📧 <strong>Email:</strong> support@smartparking.com
                </li>
              </ul>

              <h5 className="fw-bold mt-4">Follow Us</h5>
              <div className="d-flex gap-3 fs-4">
                <a href="#" className="text-primary">
                  🌐
                </a>
                <a href="#" className="text-info">
                  🐦
                </a>
                <a href="#" className="text-danger">
                  ▶️
                </a>
                <a href="#" className="text-success">
                  💬
                </a>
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

export default Contact;
