import React from "react";
import { motion } from "framer-motion";
import "./About.css";

const About = () => {
  const achievements = [
    // {  label: "Years Experience" },
    // {  label: "Tons Waste Collected" },
    // {  label: "Cities Served" },
    // {  label: "Customer Satisfaction" },
  ];

  return (
    <section className="about-section">
      <div className="container">
        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Left Side - Text */}
          <motion.div
            className="about-text"
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>About Smart Bin X</h2>
            <p>
              Smart Bin X has been at the forefront of waste management
              innovation for over 15 years. We combine cutting-edge technology
              with environmental responsibility to deliver solutions that
              benefit both our clients and the planet.
            </p>
            <p>
              Our mission is to transform how communities handle waste through
              smart technology, sustainable practices, and exceptional service.
              We believe that efficient waste management is not just a service—
              it's a commitment to a cleaner, greener future.
            </p>
          </motion.div>

          {/* Right Side - Image + Cards */}
          <motion.div
            className="about-image"
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="image-container">
              <img src="/about-hero.png" alt="Smart Bin" />
              <div className="floating-card card-1">
                <h4>AI Powered</h4>
                <p>Automatic Waste Detection</p>
              </div>
              <div className="floating-card card-2">
                <h4>Eco-Friendly</h4>
                <p>Sustainable Waste Solutions</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          className="achievements-grid"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {achievements.map((achievement, index) => (
            <div className="achievement-item" key={index}>
              <h3>{achievement.number}</h3>
              <p>{achievement.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
