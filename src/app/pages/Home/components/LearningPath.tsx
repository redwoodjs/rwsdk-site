const LearningPath = () => {
  return (
    <section className="three-column">
      <h2 className="rectangle-heading">Learning Path</h2>

      <div>
        <h2>Quick Start</h2>
        <h3>15 Minutes</h3>
        <p>
          Get your first RedwoodSDK app running locally. See how fast you can go
          from nothing to something working.
        </p>
        <a href="#" className="button outline">
          Get Started
        </a>
      </div>

      <div>
        <h2>Core Tutorial</h2>
        <h3>2-3 Hours</h3>
        <p>
          Build Applywise, a complete job application tracker. Learn database
          setup, authentication, forms, and deployment.
        </p>
        <a href="#" className="button outline">
          Begin Tutorial
        </a>
      </div>

      <div>
        <h2>Advanced Topics</h2>
        <h3>At Your Pace</h3>
        <p>
          Dive deeper into React Server Components, real-time features, AI
          integration, and advanced Cloudflare services.
        </p>
        <a href="#" className="button outline">
          Go Deeper
        </a>
      </div>
    </section>
  );
};

export { LearningPath };
