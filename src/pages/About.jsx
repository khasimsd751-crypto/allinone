import React from 'react';

export default function About() {
  return (
    <div className="page-container">
      <h1>About This Application</h1>
      
      <div className="page-content">
        <section>
          <h2>What is this project?</h2>
          <p>
            The Country, State & City Manager is a React-based web application built to demonstrate 
            modern frontend development practices. It showcases a hierarchical data management system 
            with full CRUD (Create, Read, Update, Delete) functionality.
          </p>
        </section>

        <section>
          <h2>Key Features</h2>
          <ul>
            <li><strong>Global Database:</strong> Pre-loaded with 50+ countries and their states/cities</li>
            <li><strong>CRUD Operations:</strong> Full support for adding, editing, and deleting data</li>
            <li><strong>Hierarchical Structure:</strong> Clear relationships between countries, states, and cities</li>
            <li><strong>Safe Deletions:</strong> Cascade deletion with confirmation dialogs</li>
            <li><strong>Responsive Design:</strong> Works on desktop and tablet devices</li>
          </ul>
        </section>

        <section>
          <h2>Technology Stack</h2>
          <p>
            This application is built with:
          </p>
          <ul>
            <li><strong>React 18:</strong> Modern UI library with hooks</li>
            <li><strong>Vite:</strong> Lightning-fast build tool</li>
            <li><strong>Vanilla CSS:</strong> No CSS frameworks, custom styling</li>
            <li><strong>JavaScript ES6+:</strong> Modern JavaScript features</li>
          </ul>
        </section>

        <section>
          <h2>Data Coverage</h2>
          <p>
            The application includes cities from major countries across all continents:
          </p>
          <div className="regions-list">
            <div className="region">
              <h4>Asia</h4>
              <p>India, Japan, China, South Korea, Thailand, Vietnam, Indonesia, Malaysia, Singapore, Philippines, Bangladesh, Pakistan, Sri Lanka, UAE, Saudi Arabia</p>
            </div>
            <div className="region">
              <h4>Europe</h4>
              <p>United Kingdom, Germany, France, Italy, Spain, Netherlands, Belgium, Switzerland, Sweden, Norway, Poland, Greece, Turkey</p>
            </div>
            <div className="region">
              <h4>Americas</h4>
              <p>United States, Canada, Brazil, Mexico, Argentina, Chile, Colombia, Peru</p>
            </div>
            <div className="region">
              <h4>Africa</h4>
              <p>Egypt, South Africa, Nigeria, Kenya</p>
            </div>
            <div className="region">
              <h4>Oceania</h4>
              <p>Australia, New Zealand</p>
            </div>
          </div>
        </section>

        <section>
          <h2>Project Goals</h2>
          <ul>
            <li>Demonstrate React functional components and hooks</li>
            <li>Showcase state management without external libraries</li>
            <li>Implement a clean, intuitive user interface</li>
            <li>Provide a foundation for learning web development</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
