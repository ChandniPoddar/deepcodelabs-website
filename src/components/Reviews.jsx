import React from "react";
import "./Reviews.css";

export default function Reviews() {
  return (
    <section className="reviews-page" id="reviews_section" >
      <div className="reviews-container">
        <h1 className="reviews-title">What Our Customers Say</h1>
        <p className="reviews-subtitle">
          Trusted by learners, developers, and teams worldwide.
        </p>

        <div className="reviews-grid">
          <div className="review-card">
            <p className="review-text">
              “Aonix VM technologies completely changed how I learn coding. The courses
              are clear, practical, and modern.”
            </p>
            <div className="review-user">
              <strong>Rohit Sharma</strong>
              <span>Frontend Developer</span>
            </div>
          </div>

          <div className="review-card">
            <p className="review-text">
              “The community and real-world projects helped me land my first
              tech job.”
            </p>
            <div className="review-user">
              <strong>Ananya Verma</strong>
              <span>UI/UX Designer</span>
            </div>
          </div>

          <div className="review-card">
            <p className="review-text">
              “Clean UI, expert mentors, and practical learning. Highly
              recommended!”
            </p>
            <div className="review-user">
              <strong>Arjun Patel</strong>
              <span>Full-Stack Engineer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
