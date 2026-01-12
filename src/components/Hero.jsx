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
              <Icon icon="mdi:rocket-launch" /> The Future of Learning
            </span>

            <h1 className="hero-title">
              You are <br />
              <span className="hero-gradient-text">
                Lighting your own Path.
              </span>
            </h1>

            <p className="hero-description">
              DeepCodeLab gives you the tools to master new skills with
              expert-led courses, real-time collaboration, and a community
              that supports your growth.
            </p>

          <div className="hero-actions">
  <a
    href="https://api.whatsapp.com/send?phone=919815582690&text=Hi%20DeepCode%20Labs,%20I%20want%20to%20get%20started."
    target="_blank"
    rel="noopener noreferrer"
    className="btn-primary whatsapp-btn"
  >
    Get Started Now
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
                No credit card required
              </div>
              <div>
                <Icon
                  icon="mdi:check-circle"
                  width="20"
                  height="20"
                />
                14-day free trial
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
                    icon="mdi:school"
                    className="emoji"
                  />
                  <h3>Learn Anything</h3>
                  <p>250+ Courses Available</p>
                </div>
              </div>

              {/* Orbit cards */}
              <div className="orbit top">
                <Icon icon="mdi:laptop-code" />
                Coding
              </div>

              <div className="orbit bottom">
                <Icon icon="mdi:palette-outline" />
                Design
              </div>

              <div className="orbit left">
                <Icon icon="mdi:chart-bar" />
                Data
              </div>

              <div className="orbit right">
                <Icon icon="mdi:cellphone" />
                Mobile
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
            <div className="stat-card students">
              <div className="stat-icon violet">
                <Icon icon="mdi:account-group" />
              </div>
              <div>
                <p>Students</p>
                <strong>12k Enrolled</strong>
              </div>
            </div>

            <div className="stat-card rating">
              <div className="stat-icon cyan">
                <Icon icon="mdi:star-circle" />
              </div>
              <div>
                <p>Rating</p>
                <strong>4.9 Excellent</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
