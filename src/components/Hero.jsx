import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      {/* Background blobs */}
      <div className="blob blob-top-right"></div>
      <div className="blob blob-bottom-left"></div>

      <div className="hero-container">
        <div className="hero-content">
          {/* LEFT */}
          <div className="hero-text">
            <span className="hero-badge">
              <Icon icon="mdi:laptop-code" /> Custom Web & App Studio
            </span>

            <h1 className="hero-title">
              Websites and apps <br />
              <span className="hero-gradient-text">
                built to scale.
              </span>
            </h1>

            <p className="hero-description">
              Aonix VM technologies designs, builds, and launches fast, secure
              digital products for founders and growing businesses—so you can
              ship sooner and grow with confidence.
            </p>

          <div className="hero-actions">
  <a
    href="https://api.whatsapp.com/send?phone=919815582690&text=Hi%20Aonix%20VM%20technologies,%20I%20want%20to%20get%20started."
    target="_blank"
    rel="noopener noreferrer"
    className="btn-primary whatsapp-btn"
  >
    Schedule a Project Call
    <Icon icon="logos:whatsapp-icon" width="22" height="22" />
  </a>
</div>


            {/* FEATURES */}
            <div className="hero-features">
              <div>
                <Icon
                  icon="mdi:check-circle"
                  
                  width="20"
                  height="20"
                />
                Production-ready builds
              </div>
              <div>
                <Icon
                  icon="mdi:check-circle"
                  width="20"
                  height="20"
                />
                Web, mobile, and APIs
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="hero-visual">
            <div className="circle-wrapper">
              <div className="circle-outer"></div>

              <div className="circle-inner">
                <div className="circle-content">
                  <Icon
                    icon="mdi:cloud-outline"
                    className="emoji"
                  />
                  <h3>Product Delivery</h3>
                  <p>Launch-ready in weeks</p>
                </div>
              </div>

              {/* Orbit cards */}
              <div className="orbit top">
                <Icon icon="mdi:web" />
                Websites
              </div>

              <div className="orbit bottom">
                <Icon icon="mdi:view-dashboard-outline" />
                Dashboards
              </div>

              <div className="orbit left">
                <Icon icon="mdi:cart-outline" />
                E‑Commerce
              </div>

              <div className="orbit right">
                <Icon icon="mdi:server" />
                APIs
              </div>

              {/* Diagonal badges */}
              <div className="badge check">
                <Icon icon="mdi:check-bold" />
              </div>

              <div className="badge star">
                <Icon icon="mdi:star" />
              </div>
            </div>

            {/* Floating stats */}
            <div className="hero-stats">
              <div className="stat-card students">
                <div className="stat-icon violet">
                  <Icon icon="mdi:briefcase-outline" />
                </div>
                <div>
                  <p>Projects Delivered</p>
                  <strong>60+ shipped</strong>
                </div>
              </div>

              <div className="stat-card rating">
                <div className="stat-icon cyan">
                  <Icon icon="mdi:lightning-bolt-outline" />
                </div>
                <div>
                  <p>Response Time</p>
                  <strong>&lt; 24h updates</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
