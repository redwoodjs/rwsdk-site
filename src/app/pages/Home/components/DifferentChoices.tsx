const DifferentChoices = () => {
  return (
    <div
      className="grid md:grid-cols-2 relative border-1 border-primary m-[6px]
        [&_h3]:font-display [&_h3]:text-4xl [&_h3]:text-primary [&_h3]:mb-4 [&_h3]:pt-8
      "
    >
      <h2 className="rectangle-heading">We Made Difference Choices</h2>
      <div className="border-b-1 md:border-b-0 md:border-r-1 border-primary p-6 pt-12">
        <img src="/images/logo__cloudflare.svg" alt="Cloudflare" />
        <h3>Cloudflare Native</h3>
        <p>
          Instead of adapting a framework to work on Cloudflare, we built
          RedwoodSDK specifically for Cloudflare's edge infrastructure from day
          one.
        </p>
      </div>

      <div className="p-6 pt-12">
        <img src="/images/logo__w3c.svg" alt="W3C" />
        <h3>Ownership</h3>
        <p>
          We believe you should understand and control your stack. RedwoodSDK is
          built on web standards and browser APIs, not proprietary abstractions.
        </p>
      </div>
    </div>
  );
};

export { DifferentChoices };
