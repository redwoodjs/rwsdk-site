const BentoBoxes = () => {
  return (
    <div
      className="lg:grid lg:grid-cols-3 border-1 border-primary m-[6px]
      [&>div]:py-8 [&>div]:px-6
      [&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-primary [&_h2]:mb-3
    "
    >
      <div className="border-b-1 lg:border-b-0 lg:border-r-1 border-primary lg:row-span-3">
        <h2>Complete Platform, Not Just Hosting</h2>
        <dl>
          <dt>Database (D1)</dt>
          <dd>SQLite at the edge, globally replicated</dd>
          <dt>Storage (R2)</dt>
          <dd>SQLite at the edge, globally replicated</dd>
          <dt>AI (Workers AI)</dt>
          <dd>Run models at the edge without API calls</dd>
          <dt>Queues</dt>
          <dd>Background job processing at scale</dd>
          <dt>Cron Jobs</dt>
          <dd>Scheduled tasks that run globally</dd>
          <dt>Durable Objects</dt>
          <dd>Stateful computing at the edge</dd>
          <dt>KV Storage</dt>
          <dd>Ultra-fast key-value store</dd>
          <dt>Analytics</dt>
          <dd>Built-in performance and usage insights</dd>
        </dl>
      </div>

      <div className="border-b-1 lg:border-b-0 lg:border-r-1 border-primary">
        <h2>Global by Default</h2>
        <p>
          Your app runs in 300+ cities worldwide, not just a few regions. Every
          user gets sub-50ms response times, whether they're in Johannesburg or
          New York.
        </p>
      </div>

      <div className="border-primary border-b-1">
        <h2>True Serverless Computing</h2>
        <p>
          Cold starts under 1ms, not seconds. Scale to zero, scale to millions.
          Pay only for what you use with no minimum charges.
        </p>
      </div>

      <div className="col-span-2 border-primary border-b-1">
        <h2>Performance, Speed, and Accessibility First</h2>
        <p>
          We've kept these principles at the forefront because we know what it's
          like when they're missing. Every decision in RedwoodSDK optimizes for
          users everywhere—from fiber connections in Silicon Valley to mobile
          networks in rural areas.
        </p>
      </div>

      <div className="border-b-1 lg:border-b-0 lg:border-r-1 border-primary">
        <h2>Developer Experience that doesn't Suck</h2>
        <p>
          Local development with Miniflare perfectly mirrors production. No
          environment drift, no deployment surprises.
        </p>
      </div>

      <div>
        <h2>The Economics Make Sense</h2>
        <p>
          Generous free tiers, predictable pricing, no surprise bills. Build and
          deploy without worrying about costs.
        </p>
      </div>
    </div>
  );
};

export { BentoBoxes };
