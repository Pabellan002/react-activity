import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  useEffect(() => {
    // Load CSS from public folder
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/css/Home.css';
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to Lapasan National High School</h1>
            <p className="hero-subtitle">Empowering minds, shaping futures</p>
            <div className="hero-buttons">
              <Link to="/contacts" className="btn btn-primary">Apply Now</Link>
              <Link to="/about" className="btn btn-secondary">Learn More</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Lapasan National High School?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Quality Education</h3>
              <p>World-class curriculum designed to nurture critical thinking and creativity</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👨‍🏫</div>
              <h3>Expert Teachers</h3>
              <p>Highly qualified and experienced educators dedicated to student success</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏫</div>
              <h3>Modern Facilities</h3>
              <p>State-of-the-art classrooms, labs, and sports facilities</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Extra Activities</h3>
              <p>Wide range of sports, arts, and cultural programs</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="about-preview">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>About Our School</h2>
              <p>Lapasan National High School has been a beacon of quality education for over 25 years. We are committed to providing a nurturing environment where students can grow academically, socially, and emotionally.</p>
              <p>Our mission is to develop well-rounded individuals who are prepared to face the challenges of tomorrow with confidence and integrity.</p>
              <Link to="/about" className="btn btn-primary">Read More</Link>
            </div>
            <div className="about-image">
              <img src="/assets/20130926_092836.jpg" alt="School Building" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>2500+</h3>
              <p>Students</p>
            </div>
            <div className="stat-item">
              <h3>150+</h3>
              <p>Teachers</p>
            </div>
            <div className="stat-item">
              <h3>25+</h3>
              <p>Years of Excellence</p>
            </div>
            <div className="stat-item">
              <h3>98%</h3>
              <p>Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* News & Events Section */}
      <section className="news-events">
        <div className="container">
          <h2 className="section-title">Latest News & Events</h2>
          <div className="news-grid">
            <div className="news-card">
              <div className="news-image">
                <img src="/assets/OIP.webp" alt="Annual Sports Day" />
              </div>
              <div className="news-content">
                <span className="date">March 15, 2024</span>
                <h3>Annual Sports Day</h3>
                <p>Join us for our annual sports day celebration with exciting competitions and activities.</p>
                <Link to="/events" className="read-more">Read More →</Link>
              </div>
            </div>
            <div className="news-card">
              <div className="news-image">
                <img src="/assets/20130926_092836.jpg" alt="Science Fair" />
              </div>
              <div className="news-content">
                <span className="date">March 20, 2024</span>
                <h3>Science Fair 2024</h3>
                <p>Students showcase their innovative projects and scientific discoveries.</p>
                <Link to="/events" className="read-more">Read More →</Link>
              </div>
            </div>
            <div className="news-card">
              <div className="news-image">
                <img src="/assets/OIP.webp" alt="Cultural Festival" />
              </div>
              <div className="news-content">
                <span className="date">April 5, 2024</span>
                <h3>Cultural Festival</h3>
                <p>Celebrating diversity through music, dance, and art performances.</p>
                <Link to="/events" className="read-more">Read More →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
