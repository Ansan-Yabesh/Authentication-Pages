import React from 'react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section text-center py-5">
        <div className="container">
          <h2 className="display-3 fw-bold neon-text typewriter">
            My First MERN Stack Project
          </h2>
          <p className="lead text-white-50 mt-3">
            Hello, <span className="text-warning">{user?.username}</span>!
          </p>
          <div className="floating-elements">
            <div className="floating-circle red"></div>
            <div className="floating-circle orange"></div>
            <div className="floating-circle green"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;