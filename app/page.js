'use client';

import React, { useState } from 'react';

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('about');
  const [images, setImages] = useState([
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400'
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showIndicator, setShowIndicator] = useState(false);

  const handleAddImage = () => {
    const url = prompt('Enter image URL:');
    if (url) {
      setImages([...images, url]);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      triggerIndicator();
    }
  };

  const handleNext = () => {
    if (currentIndex < images.length - 3) {
      setCurrentIndex(currentIndex + 1);
    } else {
      triggerIndicator();
    }
  };

  const triggerIndicator = () => {
    setShowIndicator(true);
    setTimeout(() => setShowIndicator(false), 1000);
  };

  const handleWidgetClick = (e) => {
    // Check if click is on empty space (widget background)
    if (e.target.classList.contains('widget') || 
        e.target.classList.contains('widget-left') ||
        e.target.classList.contains('widget-right') ||
        e.target.classList.contains('help-icon') ||
        e.target.classList.contains('grid-icon') ||
        e.target.classList.contains('grid-icon-wrapper') ||
        e.target.classList.contains('grid-dot') ||
        e.target.classList.contains('gallery-title') ||
        e.target.classList.contains('tabs-container')) {
      triggerIndicator();
    }
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const isAtStart = currentIndex === 0;
  const isAtEnd = currentIndex >= images.length - 3;

  const tabContent = {
    about: (
      <>
        <p className="content-text">
          Hello! I'm Arohi, Last yr Btech Student from VIT Pune. I love working on web development projects and creating interactive user experiences. In my free time, I enjoy hiking, photography, and exploring new technologies.
        </p>
        <p className="content-text">
          I was born and raised in Pune, India. I have a passion for learning and constantly strive to improve my skills. My goal is to become a full-stack developer and contribute to innovative projects that make a difference.
        </p>
      </>
    ),
    experiences: (
      <>
        <p className="content-text">
          <strong>Software development Intern</strong> - Tech-force (2021 - Present)
        </p>
        <p className="content-text">
          Working on enhancing CRM features using React and Node.js, resulting in a 20% increase in user engagement.
        </p>
        <p className="content-text">
          <strong>Intern</strong> - Tech Solutions Inc. (2018 - 2021)
        </p>
        <p className="content-text">
          Developed and maintained web applications using JavaScript, HTML, and CSS, improving load times by 15%.
        </p>
      </>
    ),
    recommended: (
      <>
        <p className="content-text">
          <strong>Strength:</strong> Hard-working, quick learner, team player, problem-solving skills
        </p>
        <p className="content-text">
          <strong>Hobbies:</strong> Hiking, Photography, Reading tech blogs, Exploring new technologies
        </p>
        <p className="content-text">
          <strong>Tools:</strong> C/CPP, Python, Java, HTML, CSS, JavaScript, React, Node.js, Git, SQL
        </p>
      </>
    )
  };

  return (
    <div className="portfolio-container">
      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .portfolio-container {
          display: flex;
          min-height: 100vh;
          width: 100%;
          background: #1E1F22;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .left-section {
          flex: 1;
          min-width: 50%;
          background: #1E1F22;
        }

        .right-section {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding: 60px 40px 60px 20px;
          align-items: flex-start;
        }

        .widget {
          background: #363C43;
          border-radius: 18.89px;
          width: 100%;
          max-width: 720px;
          box-shadow: 5.67px 5.67px 3.78px 0px rgba(0, 0, 0, 0.4);
          position: relative;
          display: flex;
        }

        .widget-left {
          width: 50px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          padding: 16px 0;
        }

        .grid-icon-wrapper {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-bottom: 10px;
        }

        .help-icon {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #4A4E54;
          color: #B0B0B0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
        }

        .grid-icon {
          width: 20px;
          height: 24px;
          display: grid;
          grid-template-columns: repeat(2, 6px);
          grid-template-rows: repeat(3, 6px);
          gap: 2px;
          cursor: pointer;
        }

        .grid-dot {
          width: 6px;
          height: 6px;
          background: #4A4E54;
          border-radius: 1.5px;
        }

        .widget-right {
          flex: 1;
          padding: 24px 20px;
        }

        .tabs-container {
          display: flex;
          gap: 4px;
          margin-bottom: 32px;
          background: #171717;
          padding: 6px;
          border-radius: 23px;
          box-shadow: 0px 4px 10px 2px rgba(0, 0, 0, 0.5) inset;
        }

        .tab {
          flex: 1;
          padding: 10px 24px;
          background: transparent;
          border: none;
          border-radius: 16px;
          color: #A3ADB2;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .tab.inactive-about {
          background: rgba(255, 255, 255, 0.02);
        }

        .tab.highlight-indicator {
          background: rgba(54, 176, 220, 0.3);
          box-shadow: 0 0 20px rgba(54, 176, 220, 0.5);
        }

        .tab:hover:not(.active) {
          color: #FFFFFF;
          background: rgba(255, 255, 255, 0.08);
        }

        .tab.active {
          background: #28292F;
          color: #FFFFFF;
          box-shadow: 13.49px 16.87px 40.47px -10.11px rgba(0, 0, 0, 0.7),
                      0px 5.06px 20.25px 0px rgba(0, 0, 0, 0.5),
                      inset 0px 0.84px 0.84px 0px rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          transform: translateY(-2px);
        }

        .tab.active.highlight-indicator {
          background: #28292F;
          box-shadow: 0 0 20px rgba(54, 176, 220, 0.5),
                      13.49px 16.87px 40.47px -10.11px rgba(0, 0, 0, 0.7),
                      0px 5.06px 20.25px 0px rgba(0, 0, 0, 0.5),
                      inset 0px 0.84px 0.84px 0px rgba(255, 255, 255, 0.1);
        }

        .tab-content {
          padding: 0 12px;
          animation: fadeIn 0.4s ease-in-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .content-text {
          color: #969696;
          font-size: 20px;
          line-height: 1.5;
          margin-bottom: 18px;
        }

        .content-text:last-child {
          margin-bottom: 0;
        }

        .content-text strong {
          color: #CCCCCC;
        }

        .divider {
          width: 612px;
          height: 4px;
          background: linear-gradient(90deg, rgba(40, 40, 40, 0.1) 0%, rgba(248, 248, 248, 0.1) 50.38%, rgba(40, 40, 40, 0.1) 100%);
          box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.33);
          margin: 8px 0;
        }

        .gallery-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
          position: relative;
        }

        .gallery-title {
          padding: 14px 28px;
          background: #171717;
          border: none;
          border-radius: 20px;
          color: #FFFFFF;
          font-size: 18px;
          font-weight: 600;
          cursor: default;
          box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.5), inset 0px 3.26px 3.26px rgba(255, 255, 255, 0.15);
        }

        .gallery-controls {
          display: flex;
          gap: 16px;
          margin-left: auto;
        }

        .add-image-btn {
          padding: 18px 28px;
          background: #2E3338;
          border: none;
          border-radius: 104px;
          color: #FFFFFF;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0px 10px 30px 0px rgba(0, 0, 0, 0.5),
                      0px 3.26px 13.04px 0px rgba(54, 176, 220, 0.3),
                      inset 0px 1.63px 8.15px 0px rgba(255, 255, 255, 0.08);
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .add-image-btn:hover {
          background: #343A40;
          box-shadow: 0px 10px 35px 0px rgba(0, 0, 0, 0.6),
                      0px 5px 15px rgba(54, 176, 220, 0.5),
                      inset 0px 2px 10px rgba(255, 255, 255, 0.12);
          transform: translateY(-1px);
        }

        .add-image-btn:active {
          transform: translateY(0);
        }

        .control-btn {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          background: linear-gradient(139.14deg, #303439 0%, #161718 100%);
          border: none;
          color: #6F787C;
          font-size: 18px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 4px 5px 30px 5px rgba(16, 18, 19, 1),
                      -5px -3px 30px -10px rgba(150, 190, 231, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .control-btn:hover {
          background: linear-gradient(139.14deg, #3A3F44 0%, #1E2022 100%);
          color: #FFFFFF;
          transform: scale(1.05);
          box-shadow: 6px 8px 35px 8px rgba(16, 18, 19, 1);
        }

        .control-btn:active {
          transform: scale(0.98);
        }

        .control-btn.highlight-indicator {
          background: linear-gradient(139.14deg, #36B0DC 0%, #2A8FB0 100%);
          color: #FFFFFF;
          box-shadow: 0 0 30px rgba(54, 176, 220, 0.8), 
                      4px 5px 30px 5px rgba(16, 18, 19, 1);
        }

        .gallery-images {
          display: flex;
          gap: 16px;
          overflow: hidden;
          padding: 4px;
        }

        .gallery-image {
          flex-shrink: 0;
          width: 190px;
          height: 179px;
          border-radius: 24px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          filter: grayscale(100%);
          transform: rotate(0deg);
        }

        .gallery-image:hover {
          transform: scale(1.05) rotate(-2deg);
          filter: grayscale(0%);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.6);
        }

        .gallery-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .gallery-image:hover img {
          transform: scale(1.1);
        }

        @media (max-width: 1200px) {
          .left-section {
            min-width: 40%;
          }
        }

        @media (max-width: 768px) {
          .left-section {
            display: none;
          }
          
          .right-section {
            padding: 30px 20px;
          }

          .divider {
            width: 100%;
            max-width: 612px;
          }
        }
      `}</style>

      <div className="left-section"></div>
      
      <div className="right-section">
        {/* About Widget */}
        <div className="widget" onClick={handleWidgetClick}>
          <div className="widget-left">
            <div className="help-icon">?</div>
            <div className="grid-icon-wrapper">
              <div className="grid-icon">
                <div className="grid-dot"></div>
                <div className="grid-dot"></div>
                <div className="grid-dot"></div>
                <div className="grid-dot"></div>
                <div className="grid-dot"></div>
                <div className="grid-dot"></div>
              </div>
            </div>
          </div>
          
          <div className="widget-right">
            <div className="tabs-container">
              <button
                className={`tab ${activeTab === 'about' ? 'active' : 'inactive-about'} ${showIndicator ? 'highlight-indicator' : ''}`}
                onClick={() => handleTabClick('about')}
              >
                About Me
              </button>
              <button
                className={`tab ${activeTab === 'experiences' ? 'active' : ''} ${showIndicator ? 'highlight-indicator' : ''}`}
                onClick={() => handleTabClick('experiences')}
              >
                Experiences
              </button>
              <button
                className={`tab ${activeTab === 'recommended' ? 'active' : ''} ${showIndicator ? 'highlight-indicator' : ''}`}
                onClick={() => handleTabClick('recommended')}
              >
                Recommended
              </button>
            </div>

            <div className="tab-content">
              {tabContent[activeTab]}
            </div>
          </div>
        </div>

        <div className="divider"></div>

        {/* Gallery Widget */}
        <div className="widget" onClick={handleWidgetClick}>
          <div className="widget-left">
            <div className="help-icon">?</div>
            <div className="grid-icon-wrapper">
              <div className="grid-icon">
                <div className="grid-dot"></div>
                <div className="grid-dot"></div>
                <div className="grid-dot"></div>
                <div className="grid-dot"></div>
                <div className="grid-dot"></div>
                <div className="grid-dot"></div>
              </div>
            </div>
          </div>
          
          <div className="widget-right">
            <div className="gallery-header">
              <button className="gallery-title">Gallery</button>
              
              <div className="gallery-controls">
                <button className="add-image-btn" onClick={handleAddImage}>
                  + ADD IMAGE
                </button>
                <button 
                  className={`control-btn ${showIndicator && isAtStart ? 'highlight-indicator' : ''}`}
                  onClick={handlePrev}
                >
                  ←
                </button>
                <button 
                  className={`control-btn ${showIndicator && isAtEnd ? 'highlight-indicator' : ''}`}
                  onClick={handleNext}
                >
                  →
                </button>
              </div>
            </div>

            <div className="gallery-images">
              {images.slice(currentIndex, currentIndex + 3).map((img, idx) => (
                <div key={currentIndex + idx} className="gallery-image">
                  <img src={img} alt={`Gallery ${idx + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="divider"></div>
      </div>
    </div>
  );
}